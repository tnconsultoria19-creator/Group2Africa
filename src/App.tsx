/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { jsPDF } from 'jspdf';
import {
  IMAGES,
  PACKAGE_OPTIONS,
  DESTINATIONS,
  FEATURED_EXPERIENCES,
  POPULAR_TOUR_CARDS,
  INSPIRATION_CATEGORIES,
  PackageTier,
  UnifiedModalItem,
  DestinationItem,
  FeaturedExperienceCard,
  TourCategoryCard,
  InspirationCategoryItem,
} from './data/g2aData';
import { PEXELS_PHOTOGRAPHER_CREDITS } from './data/imageAssets';
import {
  COMPANY_CONTACT,
  GROUP2AFRICA_CONFIG,
  PRICING_DISCLAIMER,
  calculateIndicativeEstimate,
  formatEstimateRange,
  formatZar,
  getActivitiesByIds,
  getActivityPricingStatusLabel,
  type ActivityConfig,
  type IndicativeActivityLineItem,
  type PackageId,
} from './config/pricingConfig';
import type { User } from 'firebase/auth';
import { initAuth, googleSignIn, logout } from './services/gmailService';
import {
  GmailWorkspaceModal,
  type GmailInitialDraft,
} from './components/GmailWorkspaceModal';

const ENQUIRY_DESTINATION_OPTIONS = [
  'Cape Town',
  'Cape Peninsula',
  'Cape Winelands',
  'South African Safari',
  'Garden Route',
  'Other South African Destination',
  'Other African Destination',
];

const ENQUIRY_EXPERIENCE_OPTIONS = [
  'City & Sightseeing',
  'Cape Peninsula',
  'Wine & Culinary',
  'Wildlife & Safari',
  'Adventure',
  'Family Holiday',
  'Business & Events',
  'Wedding & Honeymoon',
  'Cultural Experiences',
  'Other',
];

const SITE_BASE_URL = import.meta.env.BASE_URL;

const FLIGHT_ASSISTANCE_OPTIONS = [
  'Yes, I would like assistance.',
  'No, I will arrange my own flights.',
  'I am not sure yet.',
];

// Map search bar Travel Interest options to Enquiry form experience multi-select values
const SEARCH_INTEREST_TO_ENQUIRY_MAP: Record<string, string> = {
  'City & Culture': 'City & Sightseeing',
  'Cape Peninsula': 'Cape Peninsula',
  'Wine & Culinary': 'Wine & Culinary',
  'Wildlife & Safari': 'Wildlife & Safari',
  'Family Holiday': 'Family Holiday',
  'Adventure': 'Adventure',
  'Multi-Day Tour': 'Wildlife & Safari',
  'Other': 'Other',
};

// Canonical cart label so "Cape Town" appears as "City Tour", alongside "Cape Winelands", "Cape Peninsula", etc.
const getCartJourneyLabel = (item: {
  id: string;
  categoryId?: string;
  title?: string;
  name?: string;
}): string => {
  const displayTitle = item.title || item.name || '';
  if (
    item.id === 'dest-cape-town' ||
    item.id === 'tour-cape-town-city' ||
    displayTitle === 'Cape Town'
  ) {
    return 'City Tour';
  }
  if (item.id === 'dest-cape-winelands' || item.id === 'tour-cape-winelands') {
    return 'Winelands';
  }
  if (item.id === 'dest-cape-peninsula' || item.id === 'tour-cape-peninsula') {
    return 'Peninsula';
  }
  if (item.id === 'dest-wildlife-safari' || item.id === 'tour-wildlife-safari') {
    return 'Safari';
  }
  if (item.id === 'dest-rest-of-africa' || item.id === 'tour-rest-of-africa') {
    return 'Rest of Africa';
  }
  return displayTitle;
};

interface ConfirmedPackageSelection {
  itemId: string;
  title: string;
  categoryLabel: string;
  destination: string;
  experienceCategory: string;
  attractions: string[];
  activityIds: string[];
  availableActivityIds: string[];
  adults: number;
  children: number;
  estimateLow: number;
  estimateHigh: number;
  serviceLow: number;
  serviceHigh: number;
  venueLow: number;
  venueHigh: number;
  hasTbcActivities: boolean;
  activityLines: IndicativeActivityLineItem[];
  packageTier: PackageTier;
}

interface CartJourneyEntry {
  itemId: string;
  cartLabel: string;
  title: string;
  categoryLabel: string;
  destination: string;
  experienceCategory: string;
  availableActivityIds: string[];
  activityIds: string[];
  packageTier: PackageTier;
}

export default function App() {
  // Navigation & mobile drawer state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroIntroVisible, setHeroIntroVisible] = useState(true);
  const [activePackageTier, setActivePackageTier] = useState<PackageTier | null>(null);
  const [activeDestinationDetails, setActiveDestinationDetails] = useState<DestinationItem | null>(null);
  const [preferredPackageTier, setPreferredPackageTier] = useState<PackageTier | null>(null);

  // Popular Tours Animated Gallery Modal State
  const [galleryTour, setGalleryTour] = useState<TourCategoryCard | null>(null);
  const [gallerySlideIndex, setGallerySlideIndex] = useState(0);

  // Search bar state
  const [searchTravellingFrom, setSearchTravellingFrom] = useState('');
  const [searchArrivalDate, setSearchArrivalDate] = useState('');
  const [searchDepartureDate, setSearchDepartureDate] = useState('');
  const [searchTravelInterest, setSearchTravelInterest] = useState('');

  // Sequential Three-Stage Selection Modal State
  const [activeModalItem, setActiveModalItem] = useState<UnifiedModalItem | null>(null);
  const [selectionStage, setSelectionStage] = useState<'package' | 'attractions'>('package');
  const [selectedActivityIds, setSelectedActivityIds] = useState<string[]>([]);
  const [activeActivityId, setActiveActivityId] = useState<string | null>(null);
  const [modalSelectedPackage, setModalSelectedPackage] = useState<PackageTier | null>(null);
  const [modalValidationMessage, setModalValidationMessage] = useState<string | null>(null);
  const [modalAdults, setModalAdults] = useState(2);
  const [modalChildren, setModalChildren] = useState(0);

  // Multi-Destination / Multi-Tour Itinerary Cart (persists each journey with its own Bronze/Silver/Gold tier & attractions)
  const [cartEntriesById, setCartEntriesById] = useState<Record<string, CartJourneyEntry>>({});

  // Per-item memory so returning via "Change Attractions or Package" or switching tabs preserves state
  const [savedSelectionsById, setSavedSelectionsById] = useState<
    Record<
      string,
      {
        activityIds: string[];
        packageTier: PackageTier | null;
        adults: number;
        children: number;
      }
    >
  >({});

  // Confirmed selection carried into Stage 3 (Trip Enquiry Modal)
  const [confirmedSelection, setConfirmedSelection] =
    useState<ConfirmedPackageSelection | null>(null);

  // Main Trip Enquiry Modal State (Stage 3)
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [fullName, setFullName] = useState('');
  const [emailAddress, setEmailAddress] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [travellingFrom, setTravellingFrom] = useState('');
  const [selectedDestination, setSelectedDestination] = useState('Cape Town');
  const [customDestinationText, setCustomDestinationText] = useState('');
  const [arrivalDate, setArrivalDate] = useState('');
  const [departureDate, setDepartureDate] = useState('');
  const [adultsCount, setAdultsCount] = useState('2');
  const [childrenCount, setChildrenCount] = useState('0');
  const [selectedExperiences, setSelectedExperiences] = useState<string[]>([]);
  const [flightAssistance, setFlightAssistance] = useState('I am not sure yet.');
  const [additionalInfo, setAdditionalInfo] = useState('');

  // Form validation & enquiry submission state
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [enquirySubmitted, setEnquirySubmitted] = useState(false);
  const [isSubmittingEnquiry, setIsSubmittingEnquiry] = useState(false);
  const [enquiryDeliveryResult, setEnquiryDeliveryResult] = useState<{
    emailSent: boolean;
    reference?: string;
    message: string;
  } | null>(null);

  // Gmail & Google Auth state (access token stored strictly in memory via gmailService)
  const [gmailUser, setGmailUser] = useState<User | null>(null);
  const [gmailToken, setGmailToken] = useState<string | null>(null);
  const [needsGmailAuth, setNeedsGmailAuth] = useState(true);
  const [isGmailLoggingIn, setIsGmailLoggingIn] = useState(false);
  const [gmailAuthError, setGmailAuthError] = useState<string | null>(null);
  const [gmailModalOpen, setGmailModalOpen] = useState(false);
  const [gmailInitialDraft, setGmailInitialDraft] = useState<GmailInitialDraft | null>(null);

  const activePackage = PACKAGE_OPTIONS.find((pkg) => pkg.tier === activePackageTier) ?? null;

  // Canonical activity lookup via explicit activityIds (zero regex guessing)
  const availableActivities: ActivityConfig[] = activeModalItem
    ? getActivitiesByIds(activeModalItem.activityIds)
    : [];

  const activeActivity: ActivityConfig | undefined =
    availableActivities.find((activity) => activity.id === activeActivityId) ??
    availableActivities[0];

  // Single source of truth estimate calculator from src/config/pricingConfig.ts
  const liveEstimate =
    activeModalItem && modalSelectedPackage
      ? calculateIndicativeEstimate(
          availableActivities,
          selectedActivityIds,
          modalSelectedPackage.toLowerCase() as PackageId,
          modalAdults,
          modalChildren
        )
      : null;

  // Computed Multi-Destination Cart Items with live per-section & combined estimates
  const cartEntriesList: CartJourneyEntry[] = Object.values(cartEntriesById);
  const computedCartSummaries = cartEntriesList.map((entry) => {
    const entryAvailable = getActivitiesByIds(entry.availableActivityIds);
    const estimate = calculateIndicativeEstimate(
      entryAvailable,
      entry.activityIds,
      entry.packageTier.toLowerCase() as PackageId,
      modalAdults,
      modalChildren
    );
    const chosenNames = entryAvailable
      .filter((act) => entry.activityIds.includes(act.id))
      .map((act) => act.name);
    return {
      entry,
      estimate,
      chosenNames,
    };
  });

  const combinedCartTotals = computedCartSummaries.reduce(
    (acc, item) => ({
      overallLow: acc.overallLow + item.estimate.overallRange.low,
      overallHigh: acc.overallHigh + item.estimate.overallRange.high,
      serviceLow: acc.serviceLow + item.estimate.serviceRange.low,
      serviceHigh: acc.serviceHigh + item.estimate.serviceRange.high,
      venueLow: acc.venueLow + item.estimate.venueRange.low,
      venueHigh: acc.venueHigh + item.estimate.venueRange.high,
      totalAttractions: acc.totalAttractions + item.entry.activityIds.length,
      hasTbc: acc.hasTbc || item.estimate.hasTbcActivities,
    }),
    {
      overallLow: 0,
      overallHigh: 0,
      serviceLow: 0,
      serviceHigh: 0,
      venueLow: 0,
      venueHigh: 0,
      totalAttractions: 0,
      hasTbc: false,
    }
  );

  // Initialize Firebase Auth state listener for Gmail integration
  useEffect(() => {
    const unsubscribe = initAuth(
      (user, token) => {
        setGmailUser(user);
        setGmailToken(token);
        setNeedsGmailAuth(false);
        setGmailAuthError(null);
      },
      () => {
        setGmailToken(null);
        setNeedsGmailAuth(true);
      }
    );
    return () => unsubscribe();
  }, []);

  const handleGmailSignIn = async () => {
    setIsGmailLoggingIn(true);
    setGmailAuthError(null);
    try {
      const result = await googleSignIn();
      if (result) {
        setGmailUser(result.user);
        setGmailToken(result.accessToken);
        setNeedsGmailAuth(false);
        if (!fullName.trim() && result.user.displayName) {
          setFullName(result.user.displayName);
        }
        if (!emailAddress.trim() && result.user.email) {
          setEmailAddress(result.user.email);
        }
      }
    } catch (err) {
      setGmailAuthError(
        err instanceof Error
          ? err.message
          : 'Google Sign-In was cancelled or could not be completed.'
      );
    } finally {
      setIsGmailLoggingIn(false);
    }
  };

  const handleGmailSignOut = async () => {
    await logout();
    setGmailUser(null);
    setGmailToken(null);
    setNeedsGmailAuth(true);
  };

  const handleGmailTokenExpired = () => {
    setGmailToken(null);
    setNeedsGmailAuth(true);
    setGmailAuthError('Your Gmail session expired. Please sign in with Google again.');
  };

  const openGmailInbox = () => {
    setGmailInitialDraft(null);
    setGmailModalOpen(true);
  };

  const openEnquiryInGmail = () => {
    const itinerarySummary =
      computedCartSummaries.length > 0
        ? computedCartSummaries
            .map(
              ({ entry, chosenNames, estimate }) =>
                `- ${entry.cartLabel} [${entry.packageTier} Package]: ${
                  chosenNames.length > 0 ? chosenNames.join(', ') : 'Base transport & hospitality'
                } (${formatEstimateRange(estimate.overallRange)})`
            )
            .join('\n')
        : 'No specific itinerary items added to cart yet.';

    const bodyLines = [
      'Hello Group2Africa Tours & Safaris Team,',
      '',
      'Please prepare a personalised quotation for the following trip enquiry:',
      '',
      `Traveller: ${fullName} (${emailAddress} | ${contactNumber})`,
      `Travelling From: ${travellingFrom}`,
      `Primary Destination: ${selectedDestination}${
        customDestinationText ? ` (${customDestinationText})` : ''
      }`,
      `Travel Dates: ${arrivalDate} to ${departureDate}`,
      `Travellers: ${adultsCount} Adult(s), ${childrenCount} Child(ren)`,
      `Selected Experiences: ${selectedExperiences.join(', ')}`,
      `International Flight Assistance: ${flightAssistance}`,
      '',
      'Selected Itinerary:',
      itinerarySummary,
      ...(computedCartSummaries.length > 0
        ? [
            `Combined Indicative Estimate: ${formatZar(combinedCartTotals.overallLow)} - ${formatZar(
              combinedCartTotals.overallHigh
            )}${combinedCartTotals.hasTbc ? ' + Regional extensions TBC' : ''} (Provisional placeholder range)`,
          ]
        : []),
      ...(additionalInfo.trim() ? ['', `Additional Notes:\n${additionalInfo.trim()}`] : []),
      '',
      'Kind regards,',
      fullName || gmailUser?.displayName || 'Group2Africa Traveller',
    ];

    setGmailInitialDraft({
      to: COMPANY_CONTACT.email,
      subject: `Group2Africa Trip Enquiry — ${selectedDestination}${fullName ? ` (${fullName})` : ''}`,
      body: bodyLines.join('\n'),
      defaultTab: 'compose',
    });
    setEnquiryModalOpen(false);
    setGmailModalOpen(true);
  };

  // Keyboard navigation: Escape closes top modal; ArrowLeft/ArrowRight navigates open photo gallery
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (gmailModalOpen) return;
      if (e.key === 'Escape') {
        if (enquiryModalOpen) {
          setEnquiryModalOpen(false);
        } else if (galleryTour) {
          setGalleryTour(null);
        } else if (activeDestinationDetails) {
          setActiveDestinationDetails(null);
        } else if (activeModalItem) {
          setActiveModalItem(null);
          setModalValidationMessage(null);
        } else if (activePackageTier) {
          setActivePackageTier(null);
        }
      } else if (galleryTour && !enquiryModalOpen) {
        const total = galleryTour.activityIds.length || galleryTour.images.length || 1;
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          setGallerySlideIndex((prev) => (prev + 1) % total);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          setGallerySlideIndex((prev) => (prev - 1 + total) % total);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    gmailModalOpen,
    enquiryModalOpen,
    galleryTour,
    activeDestinationDetails,
    activeModalItem,
    activePackageTier,
  ]);

  // Keep the introductory hero pop-up visible for 2.5 seconds, then dismiss it.
  useEffect(() => {
    const timer = window.setTimeout(() => setHeroIntroVisible(false), 2500);
    return () => window.clearTimeout(timer);
  }, []);

  // The introductory hero message dismisses as soon as the visitor scrolls.
  useEffect(() => {
    const dismissHeroIntro = () => {
      if (window.scrollY > 24) setHeroIntroVisible(false);
    };
    window.addEventListener('scroll', dismissHeroIntro, { passive: true });
    dismissHeroIntro();
    return () => window.removeEventListener('scroll', dismissHeroIntro);
  }, []);

  // Upsert a journey entry into the persistent Multi-Destination Itinerary Cart
  const upsertCartEntry = (
    item: UnifiedModalItem,
    packageTier: PackageTier,
    activityIds: string[]
  ) => {
    const cartLabel = getCartJourneyLabel(item);
    setCartEntriesById((prev) => ({
      ...prev,
      [item.id]: {
        itemId: item.id,
        cartLabel,
        title: item.title,
        categoryLabel: item.categoryLabel,
        destination: item.enquiryDestinationValue,
        experienceCategory: item.enquiryExperienceValue,
        availableActivityIds: item.activityIds,
        activityIds,
        packageTier,
      },
    }));
  };

  // Open Stage 1 (Select Your Package — expanded Bronze, Silver, Gold explainer) first by default
  const openUnifiedDetailsModal = (
    item: UnifiedModalItem,
    initialStage: 'package' | 'attractions' = 'package'
  ) => {
    const existingCart = cartEntriesById[item.id];
    const existingSaved = savedSelectionsById[item.id];
    const mappedActivities = getActivitiesByIds(item.activityIds);
    const resolvedPackageTier =
      existingCart?.packageTier ?? existingSaved?.packageTier ?? preferredPackageTier ?? null;
    const resolvedActivityIds = existingCart?.activityIds ?? existingSaved?.activityIds ?? [];
    setSelectedActivityIds(resolvedActivityIds);
    setModalSelectedPackage(resolvedPackageTier);
    setActiveActivityId(mappedActivities[0]?.id ?? null);
    setSelectionStage(
      initialStage === 'attractions' && resolvedPackageTier ? 'attractions' : 'package'
    );
    setModalValidationMessage(null);
    setActiveModalItem(item);
  };

  // Helpers to convert each card type into UnifiedModalItem with explicit canonical activityIds
  const handleOpenDestination = (
    dest: DestinationItem,
    initialStage: 'package' | 'attractions' = 'package'
  ) => {
    openUnifiedDetailsModal(
      {
        id: dest.id,
        title: dest.name,
        categoryLabel: 'Discover Our Destinations',
        description: dest.modalDescription,
        image: dest.image,
        alt: dest.alt,
        categoryId: dest.categoryId,
        activityIds: dest.activityIds,
        attractions: dest.attractions,
        enquiryDestinationValue: dest.enquiryDestinationValue,
        enquiryExperienceValue: dest.enquiryExperienceValue,
      },
      initialStage
    );
  };

  const handleOpenTour = (
    tour: TourCategoryCard,
    initialStage: 'package' | 'attractions' = 'package'
  ) => {
    openUnifiedDetailsModal(
      {
        id: tour.id,
        title: tour.title,
        categoryLabel: 'Popular Tour & Package Selection',
        description: tour.modalDescription,
        image: tour.modalHeroImage,
        alt: tour.modalHeroAlt,
        categoryId: tour.categoryId,
        activityIds: tour.activityIds,
        attractions: tour.attractions,
        enquiryDestinationValue: tour.enquiryDestinationValue,
        enquiryExperienceValue: tour.enquiryExperienceValue,
      },
      initialStage
    );
  };

  const handleOpenExperience = (
    exp: FeaturedExperienceCard,
    initialStage: 'package' | 'attractions' = 'package'
  ) => {
    openUnifiedDetailsModal(
      {
        id: exp.id,
        title: exp.title,
        categoryLabel: exp.categoryLabel,
        description: exp.modalDescription,
        image: exp.image,
        alt: exp.alt,
        categoryId: exp.categoryId,
        activityIds: exp.activityIds,
        attractions: exp.attractions,
        enquiryDestinationValue: exp.enquiryDestinationValue,
        enquiryExperienceValue: exp.enquiryExperienceValue,
      },
      initialStage
    );
  };

  const handleOpenInspiration = (
    insp: InspirationCategoryItem,
    initialStage: 'package' | 'attractions' = 'package'
  ) => {
    openUnifiedDetailsModal(
      {
        id: insp.id,
        title: insp.title,
        categoryLabel: 'Trip Inspiration',
        description: insp.modalDescription,
        image: insp.image,
        alt: insp.alt,
        categoryId: insp.categoryId,
        activityIds: insp.activityIds,
        attractions: insp.attractions,
        enquiryDestinationValue: insp.enquiryDestinationValue,
        enquiryExperienceValue: insp.enquiryExperienceValue,
      },
      initialStage
    );
  };

  const handleSelectModalPackage = (tier: PackageTier) => {
    setModalSelectedPackage(tier);
    setPreferredPackageTier(tier);
    setModalValidationMessage(null);
    if (activeModalItem) {
      setSavedSelectionsById((map) => ({
        ...map,
        [activeModalItem.id]: {
          activityIds: selectedActivityIds,
          packageTier: tier,
          adults: modalAdults,
          children: modalChildren,
        },
      }));
      upsertCartEntry(activeModalItem, tier, selectedActivityIds);
    }
  };

  const handleContinueToAttractions = () => {
    if (!activeModalItem || !modalSelectedPackage) {
      setModalValidationMessage('Please select a package before continuing.');
      return;
    }
    upsertCartEntry(activeModalItem, modalSelectedPackage, selectedActivityIds);
    setSelectionStage('attractions');
    setActiveActivityId((current) =>
      current && availableActivities.some((activity) => activity.id === current)
        ? current
        : availableActivities[0]?.id ?? null
    );
    setModalValidationMessage(null);
  };

  // Switch seamlessly to another destination (City Tour, Cape Winelands, Cape Peninsula, Wildlife & Safari, Rest of Africa) inside the modal
  const handleSwitchActiveDestinationInModal = (dest: DestinationItem) => {
    if (activeModalItem && modalSelectedPackage) {
      upsertCartEntry(activeModalItem, modalSelectedPackage, selectedActivityIds);
    }
    handleOpenDestination(dest, 'package');
  };

  const handleAdultsChange = (nextAdults: number) => {
    const clamped = Math.max(1, Math.min(50, Math.floor(nextAdults || 1)));
    setModalAdults(clamped);
    setAdultsCount(String(clamped));
    if (activeModalItem) {
      setSavedSelectionsById((map) => ({
        ...map,
        [activeModalItem.id]: {
          activityIds: selectedActivityIds,
          packageTier: modalSelectedPackage,
          adults: clamped,
          children: modalChildren,
        },
      }));
    }
  };

  const handleChildrenChange = (nextChildren: number) => {
    const clamped = Math.max(0, Math.min(30, Math.floor(nextChildren || 0)));
    setModalChildren(clamped);
    setChildrenCount(String(clamped));
    if (activeModalItem) {
      setSavedSelectionsById((map) => ({
        ...map,
        [activeModalItem.id]: {
          activityIds: selectedActivityIds,
          packageTier: modalSelectedPackage,
          adults: modalAdults,
          children: clamped,
        },
      }));
    }
  };

  const toggleSelectedActivity = (activity: ActivityConfig) => {
    setSelectedActivityIds((current) => {
      const updated = current.includes(activity.id)
        ? current.filter((id) => id !== activity.id)
        : [...current, activity.id];
      if (activeModalItem) {
        setSavedSelectionsById((map) => ({
          ...map,
          [activeModalItem.id]: {
            activityIds: updated,
            packageTier: modalSelectedPackage,
            adults: modalAdults,
            children: modalChildren,
          },
        }));
        if (modalSelectedPackage) {
          upsertCartEntry(activeModalItem, modalSelectedPackage, updated);
        }
      }
      return updated;
    });
  };

  // Remove an entire journey entry from the Multi-Destination Cart
  const handleRemoveCartJourney = (itemId: string) => {
    setCartEntriesById((prev) => {
      const next = { ...prev };
      delete next[itemId];
      return next;
    });
  };

  // Update package tier for any specific journey inside the Multi-Destination Cart
  const handleChangeCartJourneyPackage = (itemId: string, nextTier: PackageTier) => {
    setCartEntriesById((prev) => {
      const existing = prev[itemId];
      if (!existing) return prev;
      return {
        ...prev,
        [itemId]: {
          ...existing,
          packageTier: nextTier,
        },
      };
    });
    if (activeModalItem?.id === itemId) {
      setModalSelectedPackage(nextTier);
    }
  };

  // Remove a single attraction from a specific journey in the Multi-Destination Cart
  const handleRemoveCartAttraction = (itemId: string, activityIdToRemove: string) => {
    setCartEntriesById((prev) => {
      const existing = prev[itemId];
      if (!existing) return prev;
      const nextIds = existing.activityIds.filter((id) => id !== activityIdToRemove);
      return {
        ...prev,
        [itemId]: {
          ...existing,
          activityIds: nextIds,
        },
      };
    });
    if (activeModalItem?.id === itemId) {
      setSelectedActivityIds((curr) => curr.filter((id) => id !== activityIdToRemove));
    }
  };

  // Open the Main Trip Enquiry Modal (Stage 3)
  const openTripEnquiry = (options?: {
    fromSearchBar?: boolean;
    fromPackageModal?: ConfirmedPackageSelection;
  }) => {
    setEnquirySubmitted(false);
    setEnquiryDeliveryResult(null);
    setFormErrors({});

    // Carry over search bar inputs if populated
    if (searchTravellingFrom.trim()) {
      setTravellingFrom(searchTravellingFrom.trim());
    }
    if (searchArrivalDate) {
      setArrivalDate(searchArrivalDate);
    }
    if (searchDepartureDate) {
      setDepartureDate(searchDepartureDate);
    }

    if (options?.fromSearchBar && searchTravelInterest) {
      const mapped = SEARCH_INTEREST_TO_ENQUIRY_MAP[searchTravelInterest] || 'Other';
      setSelectedExperiences([mapped]);
    }

    if (options?.fromPackageModal) {
      const sel = options.fromPackageModal;
      setConfirmedSelection(sel);
      setAdultsCount(String(sel.adults));
      setChildrenCount(String(sel.children));
      setModalAdults(sel.adults);
      setModalChildren(sel.children);

      // Update destination without stale defaults
      if (ENQUIRY_DESTINATION_OPTIONS.includes(sel.destination)) {
        setSelectedDestination(sel.destination);
        if (
          sel.destination === 'Other African Destination' ||
          sel.destination === 'Other South African Destination'
        ) {
          setCustomDestinationText(sel.title);
        } else {
          setCustomDestinationText('');
        }
      } else {
        setSelectedDestination('Other South African Destination');
        setCustomDestinationText(sel.destination);
      }
    }

    // Merge all experience categories from the cart, including the journey
    // that may have just been added in the same click that opens Stage 3.
    const cartExperiences = Array.from(
      new Set(
        [
          ...Object.values(cartEntriesById).map((entry) => entry.experienceCategory),
          ...(options?.fromPackageModal ? [options.fromPackageModal.experienceCategory] : []),
        ].filter((exp) => ENQUIRY_EXPERIENCE_OPTIONS.includes(exp))
      )
    );
    if (cartExperiences.length > 0) {
      setSelectedExperiences((prev) => Array.from(new Set([...prev, ...cartExperiences])));
    } else if (
      options?.fromPackageModal &&
      ENQUIRY_EXPERIENCE_OPTIONS.includes(options.fromPackageModal.experienceCategory)
    ) {
      setSelectedExperiences([options.fromPackageModal.experienceCategory]);
    }

    setActiveModalItem(null);
    setModalValidationMessage(null);
    setEnquiryModalOpen(true);
  };

  const handleContinueWithPackage = () => {
    if (!activeModalItem || !modalSelectedPackage || !liveEstimate) return;
    upsertCartEntry(activeModalItem, modalSelectedPackage, selectedActivityIds);
    const chosenActivities = availableActivities.filter((activity) =>
      selectedActivityIds.includes(activity.id)
    );
    const selection: ConfirmedPackageSelection = {
      itemId: activeModalItem.id,
      title: getCartJourneyLabel(activeModalItem),
      categoryLabel: activeModalItem.categoryLabel,
      destination: activeModalItem.enquiryDestinationValue,
      experienceCategory: activeModalItem.enquiryExperienceValue,
      attractions: chosenActivities.map((activity) => activity.name),
      activityIds: chosenActivities.map((activity) => activity.id),
      availableActivityIds: activeModalItem.activityIds,
      adults: modalAdults,
      children: modalChildren,
      estimateLow: liveEstimate.overallRange.low,
      estimateHigh: liveEstimate.overallRange.high,
      serviceLow: liveEstimate.serviceRange.low,
      serviceHigh: liveEstimate.serviceRange.high,
      venueLow: liveEstimate.venueRange.low,
      venueHigh: liveEstimate.venueRange.high,
      hasTbcActivities: liveEstimate.hasTbcActivities,
      activityLines: liveEstimate.activityLines,
      packageTier: modalSelectedPackage,
    };
    openTripEnquiry({ fromPackageModal: selection });
  };

  // Return from Stage 3 (Enquiry Modal) back to Stage 2 (Attractions & Package Modal) for any journey in the cart
  const handleEditPackageSelection = (targetItemId?: string) => {
    const idToOpen =
      targetItemId ?? confirmedSelection?.itemId ?? cartEntriesList[0]?.itemId;
    if (!idToOpen) return;
    setEnquiryModalOpen(false);

    const destMatch = DESTINATIONS.find((d) => d.id === idToOpen);
    if (destMatch) {
      handleOpenDestination(destMatch, 'attractions');
      return;
    }
    const tourMatch = POPULAR_TOUR_CARDS.find((t) => t.id === idToOpen);
    if (tourMatch) {
      handleOpenTour(tourMatch, 'attractions');
      return;
    }
    const expMatch = FEATURED_EXPERIENCES.find((e) => e.id === idToOpen);
    if (expMatch) {
      handleOpenExperience(expMatch, 'attractions');
      return;
    }
    const inspMatch = INSPIRATION_CATEGORIES.find((i) => i.id === idToOpen);
    if (inspMatch) {
      handleOpenInspiration(inspMatch, 'attractions');
    }
  };

  // Recalculate the selected journey estimate without stale React state closures.
  // The combined cart totals are derived from modalAdults and modalChildren on every render.
  const refreshConfirmedSelectionEstimate = (adults: number, children: number) => {
    setConfirmedSelection((current) => {
      if (!current) return current;
      const mappedAvailable = getActivitiesByIds(current.availableActivityIds);
      const estimate = calculateIndicativeEstimate(
        mappedAvailable,
        current.activityIds,
        current.packageTier.toLowerCase() as PackageId,
        adults,
        children
      );
      return {
        ...current,
        adults,
        children,
        estimateLow: estimate.overallRange.low,
        estimateHigh: estimate.overallRange.high,
        serviceLow: estimate.serviceRange.low,
        serviceHigh: estimate.serviceRange.high,
        venueLow: estimate.venueRange.low,
        venueHigh: estimate.venueRange.high,
        hasTbcActivities: estimate.hasTbcActivities,
        activityLines: estimate.activityLines,
      };
    });
  };

  // Synchronize Stage 3 (Enquiry Modal) Adults & Children inputs with all itinerary estimates.
  const handleEnquiryAdultsInput = (rawVal: string) => {
    setAdultsCount(rawVal);
    const parsed = Number.parseInt(rawVal, 10);
    if (!Number.isNaN(parsed) && parsed >= 1) {
      const clamped = Math.min(50, parsed);
      setModalAdults(clamped);
      refreshConfirmedSelectionEstimate(clamped, modalChildren);
    }
  };

  const handleEnquiryChildrenInput = (rawVal: string) => {
    setChildrenCount(rawVal);
    const parsed = Number.parseInt(rawVal, 10);
    if (!Number.isNaN(parsed) && parsed >= 0) {
      const clamped = Math.min(30, parsed);
      setModalChildren(clamped);
      refreshConfirmedSelectionEstimate(modalAdults, clamped);
    }
  };

  // Search form submit handler
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    openTripEnquiry({ fromSearchBar: true });
  };

  // Toggle multi-select checkbox in Enquiry form
  const toggleExperienceSelection = (option: string) => {
    setSelectedExperiences((prev) =>
      prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option]
    );
  };

  // Validate and submit Enquiry form directly to /api/enquiries (server Gmail SMTP)
  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};

    if (!fullName.trim()) {
      errors.fullName = 'Please enter your full name.';
    }
    if (!emailAddress.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailAddress.trim())) {
      errors.emailAddress = 'Please enter a valid email address.';
    }
    if (!contactNumber.trim()) {
      errors.contactNumber = 'Please enter your contact number with country code.';
    }
    if (!travellingFrom.trim()) {
      errors.travellingFrom = 'Please specify the city or country you are travelling from.';
    }
    if (!selectedDestination.trim()) {
      errors.selectedDestination = 'Please select your preferred destination.';
    }
    if (!arrivalDate) {
      errors.arrivalDate = 'Please select your expected arrival date.';
    }
    if (!departureDate) {
      errors.departureDate = 'Please select your expected departure date.';
    }
    if (arrivalDate && departureDate && departureDate < arrivalDate) {
      errors.departureDate = 'Departure date must be on or after the arrival date.';
    }
    const adultsNum = parseInt(adultsCount, 10);
    if (isNaN(adultsNum) || adultsNum < 1) {
      errors.adultsCount = 'At least 1 adult traveller is required.';
    }
    if (selectedExperiences.length === 0) {
      errors.selectedExperiences = 'Please select at least one experience of interest.';
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    setIsSubmittingEnquiry(true);

    const childrenNum = Math.max(0, parseInt(childrenCount, 10) || 0);
    const cartSummary = computedCartSummaries.map(({ entry, chosenNames, estimate }) => ({
      title: entry.cartLabel,
      packageTier: entry.packageTier,
      attractions: chosenNames,
      estimateLabel: formatEstimateRange(estimate.overallRange),
    }));
    const combinedEstimateLabel =
      computedCartSummaries.length > 0
        ? `${formatZar(combinedCartTotals.overallLow)} – ${formatZar(combinedCartTotals.overallHigh)}${
            combinedCartTotals.hasTbc ? ' + Regional extensions TBC' : ''
          }`
        : undefined;

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          emailAddress: emailAddress.trim(),
          contactNumber: contactNumber.trim(),
          travellingFrom: travellingFrom.trim(),
          selectedDestination: selectedDestination.trim(),
          customDestinationText: customDestinationText.trim(),
          arrivalDate,
          departureDate,
          adultsCount: adultsNum,
          childrenCount: childrenNum,
          selectedExperiences,
          flightAssistance,
          additionalInfo: additionalInfo.trim(),
          cartSummary,
          combinedEstimateLabel,
        }),
      });

      const data = await response.json();
      setEnquiryDeliveryResult({
        emailSent: Boolean(data?.emailSent),
        reference: data?.reference,
        message:
          data?.message ||
          'Your enquiry has been logged. Direct email delivery is not configured on the server yet.',
      });
    } catch {
      setEnquiryDeliveryResult({
        emailSent: false,
        message:
          'Unable to reach the server email service right now. You can send directly using Gmail below.',
      });
    } finally {
      setIsSubmittingEnquiry(false);
      setEnquirySubmitted(true);
    }
  };

  // Export the current trip request as a customer-friendly PDF, without submitting it.
  const downloadTripRequestPdf = () => {
    const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const margin = 16;
    const contentWidth = 178;
    let y = 18;

    const addLine = (value: string, size = 10, bold = false, gap = 5) => {
      pdf.setFont('helvetica', bold ? 'bold' : 'normal');
      pdf.setFontSize(size);
      const wrapped = pdf.splitTextToSize(value || ' ', contentWidth);
      const lineHeight = size * 0.48;
      if (y + wrapped.length * lineHeight > 280) {
        pdf.addPage();
        y = 18;
      }
      pdf.text(wrapped, margin, y);
      y += wrapped.length * lineHeight + gap;
    };

    pdf.setTextColor(24, 59, 115);
    addLine('G2A TOURS & SAFARIS', 18, true, 2);
    pdf.setTextColor(80, 88, 99);
    addLine('A Division of G2A GROUP | Cape Town, South Africa', 9, false, 5);
    pdf.setDrawColor(203, 68, 9);
    pdf.line(margin, y, 194, y);
    y += 8;

    pdf.setTextColor(30, 36, 51);
    addLine('TRIP REQUEST SUMMARY', 14, true, 6);
    addLine(`Prepared: ${new Date().toLocaleDateString('en-ZA')}`, 9, false, 3);

    addLine('TRAVELLER DETAILS', 11, true, 3);
    addLine(`Name: ${fullName || 'Not provided'}`);
    addLine(`Email: ${emailAddress || 'Not provided'}`);
    addLine(`Contact: ${contactNumber || 'Not provided'}`);
    addLine(`Travelling from: ${travellingFrom || 'Not provided'}`);
    addLine(`Preferred destination: ${selectedDestination || 'Not provided'}`);
    addLine(`Arrival: ${arrivalDate || 'Not provided'} | Departure: ${departureDate || 'Not provided'}`);
    addLine(`Travellers: ${adultsCount || '2'} adult(s), ${childrenCount || '0'} child(ren)`);
    addLine(`Flight assistance: ${flightAssistance}`);

    addLine('SELECTED ITINERARY', 11, true, 3);
    if (computedCartSummaries.length === 0) {
      addLine('No package or destination has been added to the itinerary yet.', 9, false, 4);
    } else {
      computedCartSummaries.forEach(({ entry, estimate }) => {
        addLine(`${entry.cartLabel} — ${entry.packageTier} Package`, 10, true, 2);
        const chosen = getActivitiesByIds(entry.availableActivityIds)
          .filter((activity) => entry.activityIds.includes(activity.id))
          .map((activity) => activity.name);
        addLine(`Selected activities: ${chosen.length ? chosen.join('; ') : 'No activities selected yet'}`, 9, false, 2);
        addLine(`Indicative estimate: ${formatEstimateRange(estimate.overallRange)}`, 9, false, 4);
      });
      addLine(`Combined indicative estimate: ${formatZar(combinedCartTotals.overallLow)} – ${formatZar(combinedCartTotals.overallHigh)}`, 10, true, 3);
    }

    addLine('EXPERIENCE PREFERENCES', 11, true, 3);
    addLine(selectedExperiences.length ? selectedExperiences.join(', ') : 'Not provided');
    addLine('Additional notes', 10, true, 2);
    addLine(additionalInfo || 'No additional notes provided');
    addLine('Pricing note', 10, true, 2);
    addLine(PRICING_DISCLAIMER, 8, false, 2);
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(8);
    pdf.setTextColor(110, 116, 126);
    pdf.text('This document is a copy of the information entered on the website. It is not a confirmed booking or final quotation.', margin, 286);

    const safeName = (fullName || 'Guest').trim().replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '');
    pdf.save(`G2A-Trip-Request-${safeName || 'Guest'}.pdf`);
  };

    const homepagePopularTours = POPULAR_TOUR_CARDS.filter((tour) => tour.showOnHomepage);

  return (
    <>
      {/* =========================================================
           PORTION 1: HEADER + HERO + OVERLAPPING SEARCH BAR
           ========================================================= */}
      <div className="relative">
        <section
          id="home"
          className="relative min-h-[600px] md:min-h-[640px] flex flex-col justify-between overflow-hidden"
        >
          {/* Keep the video on desktop and mobile. No poster is set, so the Table Mountain still image cannot flash before playback. */}
          <video
            className="absolute inset-0 h-full w-full object-cover object-center"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          >
            <source src="https://www.pexels.com/download/video/5214219/" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-dark-surface/75 via-dark-surface/45 to-dark-surface/65"></div>

          {/* Top Navigation Bar */}
          <header className="relative z-20 w-full max-w-6xl mx-auto px-gutter-md md:px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md">
            {/* Brand Logo */}
            <a
              href="#home"
              className="inline-flex h-[76px] w-[205px] items-center justify-start overflow-hidden shrink-0 transition-opacity hover:opacity-95 sm:h-[82px] sm:w-[220px] md:h-[90px] md:w-[238px]"
              aria-label="G2A Tours & Safaris home"
            >
              <img
                src={IMAGES.brandLogo}
                alt="Group2Africa Tours & Safaris"
                className="h-full w-full object-contain object-left"
              />
            </a>

            {/* Desktop Navigation Links */}
            <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-gutter-lg">
              <a
                href="#home"
                className="font-label text-label-lg text-surface-card hover:text-brand-orange transition-colors duration-state-change whitespace-nowrap"
              >
                <span data-design-text-token="label-lg">Home</span>
              </a>
              <a
                href={`${SITE_BASE_URL}about.html`}
                className="font-label text-label-lg text-surface-card/95 hover:text-brand-orange transition-colors duration-state-change whitespace-nowrap"
              >
                <span data-design-text-token="label-lg">About Us</span>
              </a>
              <a
                href="#promotions"
                className="font-label text-label-lg text-surface-card/95 hover:text-brand-orange transition-colors duration-state-change whitespace-nowrap"
              >
                <span data-design-text-token="label-lg">Experiences</span>
              </a>
              <a
                href="#popular-destinations"
                className="font-label text-label-lg text-surface-card/95 hover:text-brand-orange transition-colors duration-state-change whitespace-nowrap"
              >
                <span data-design-text-token="label-lg">Destinations</span>
              </a>
              <a
                href="#popular-tours"
                className="font-label text-label-lg text-surface-card/95 hover:text-brand-orange transition-colors duration-state-change whitespace-nowrap"
              >
                <span data-design-text-token="label-lg">Popular Tours</span>
              </a>
              <a
                href="#footer-contact"
                onClick={(e) => {
                  e.preventDefault();
                  openTripEnquiry();
                }}
                className="font-label text-label-lg text-surface-card/95 hover:text-brand-orange transition-colors duration-state-change whitespace-nowrap"
              >
                <span data-design-text-token="label-lg">Contact</span>
              </a>
            </nav>

            {/* Primary actions remain independent of the dismissible introduction. */}

            {/* Mobile Menu Toggle */}
            <button
              id="mobile-menu-btn"
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm bg-dark-surface/70 text-surface-card hover:bg-brand-orange transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </header>

          {/* Mobile Navigation Drawer */}
          <div
            id="mobile-menu"
            className={`${
              mobileMenuOpen ? '' : 'hidden '
            }lg:hidden relative z-30 mx-gutter-md mb-gutter-md p-gutter-md rounded bg-surface-card shadow-lg border border-light-outline-variant/40`}
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-gutter-sm">
              <a
                href="#home"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 font-label text-label-lg text-text-heading hover:text-brand-orange"
              >
                <span data-design-text-token="label-lg">Home</span>
              </a>
              <a
                href={`${SITE_BASE_URL}about.html`}
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 font-label text-label-lg text-text-heading hover:text-brand-orange"
              >
                <span data-design-text-token="label-lg">About Us</span>
              </a>
              <a
                href="#promotions"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 font-label text-label-lg text-text-heading hover:text-brand-orange"
              >
                <span data-design-text-token="label-lg">Experiences</span>
              </a>
              <a
                href="#popular-destinations"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 font-label text-label-lg text-text-heading hover:text-brand-orange"
              >
                <span data-design-text-token="label-lg">Destinations</span>
              </a>
              <a
                href="#popular-tours"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 font-label text-label-lg text-text-heading hover:text-brand-orange"
              >
                <span data-design-text-token="label-lg">Popular Tours</span>
              </a>
              <a
                href="#footer-contact"
                onClick={(e) => {
                  e.preventDefault();
                  setMobileMenuOpen(false);
                  openTripEnquiry();
                }}
                className="py-1.5 font-label text-label-lg text-text-heading hover:text-brand-orange"
              >
                <span data-design-text-token="label-lg">Contact</span>
              </a>
              <div className="pt-gutter-sm border-t border-light-outline-variant/40 flex flex-wrap gap-gutter-sm">
                <a
                  href="#popular-tours"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 text-center px-gutter-md py-2 rounded-sm bg-brand-navy text-light-on-primary font-label text-label-sm whitespace-nowrap"
                >
                  <span data-design-text-token="label-sm">Explore Tours</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openTripEnquiry();
                  }}
                  className="flex-1 px-gutter-md py-2 rounded-sm bg-brand-orange text-light-on-primary font-label text-label-sm whitespace-nowrap"
                >
                  <span data-design-text-token="label-sm">Plan Your Trip</span>
                </button>
              </div>
            </nav>
          </div>

          {/* Introductory brand panel over the hero image — positioned inside flex body below header so X button never overlaps navigation */}
          <div className="relative z-10 flex-1 flex items-center justify-center px-gutter-md pb-20 pt-gutter-md">
            {heroIntroVisible && (
              <div className="relative w-full max-w-2xl rounded-sm border border-surface-card/20 bg-dark-surface/60 px-7 py-10 sm:px-12 sm:py-12 text-center shadow-xl backdrop-blur-sm">
                <button
                  type="button"
                  aria-label="Close introduction"
                  onClick={() => setHeroIntroVisible(false)}
                  className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full text-surface-card/90 hover:bg-surface-card/15 hover:text-surface-card transition-colors"
                >
                  <span className="material-symbols-outlined" aria-hidden="true">
                    close
                  </span>
                </button>
                <p className="font-label text-label-sm text-dark-secondary mb-3">
                  G2A Tours &amp; Safaris
                </p>
                <h1 className="font-display text-display-lg-mobile md:text-display-lg text-surface-card text-balance">
                  Discover Africa. Experience the Extraordinary.
                </h1>
              </div>
            )}
          </div>
          {/* Hero actions stay independent of the dismissible intro card and scroll with the hero. */}
          <div className="pointer-events-none absolute inset-0 z-20 flex items-end justify-center px-4 pb-20 lg:items-center lg:justify-end lg:px-[7%] lg:pb-0">
            <div className="pointer-events-auto flex items-center gap-2.5 sm:gap-3 lg:translate-y-4">
              <a
                href="#popular-tours"
                className="inline-flex min-w-[136px] items-center justify-center rounded-sm bg-brand-navy px-4 py-3 font-label text-label-sm text-white shadow-lg ring-1 ring-white/25 transition-all hover:-translate-y-0.5 hover:bg-light-primary sm:min-w-[150px]"
              >
                Explore Tours
              </a>
              <button
                type="button"
                onClick={() => openTripEnquiry()}
                className="inline-flex min-w-[136px] items-center justify-center rounded-sm bg-brand-orange px-4 py-3 font-label text-label-sm text-white shadow-lg ring-1 ring-white/25 transition-all hover:-translate-y-0.5 hover:bg-light-secondary sm:min-w-[150px]"
              >
                Plan Your Trip
              </button>
            </div>
          </div>
        </section>

        {/* Overlapping Search & Trip Planning Bar */}
        <div className="relative z-30 max-w-5xl mx-auto px-gutter-md -mt-12">
          <form
            id="tour-search-form"
            onSubmit={handleSearchSubmit}
            className="bg-surface-card rounded shadow-lg border border-light-outline-variant/30 p-gutter-md md:p-gutter-lg grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-md items-center"
          >
            {/* 1. Travelling From */}
            <label className="flex items-start gap-gutter-sm lg:border-r lg:border-light-outline-variant/40 lg:pr-gutter-md cursor-pointer">
              <span
                className="material-symbols-outlined text-text-muted text-xl mt-0.5"
                aria-hidden="true"
              >
                flight_takeoff
              </span>
              <div className="flex flex-col min-w-0 flex-1">
                <span
                  className="font-label text-label-sm text-text-heading"
                  data-design-text-token="label-sm"
                >
                  Travelling From
                </span>
                <input
                  id="search-location"
                  type="text"
                  value={searchTravellingFrom}
                  onChange={(e) => setSearchTravellingFrom(e.target.value)}
                  placeholder="Where are you travelling from?"
                  className="w-full p-0 border-0 bg-transparent font-body text-body-sm text-text-heading placeholder:text-text-muted focus:ring-0"
                />
              </div>
            </label>

            {/* 2. Arrival Date */}
            <label className="flex items-start gap-gutter-sm lg:border-r lg:border-light-outline-variant/40 lg:pr-gutter-md cursor-pointer">
              <span
                className="material-symbols-outlined text-text-muted text-xl mt-0.5"
                aria-hidden="true"
              >
                calendar_month
              </span>
              <div className="flex flex-col min-w-0 flex-1">
                <span
                  className="font-label text-label-sm text-text-heading"
                  data-design-text-token="label-sm"
                >
                  Arrival Date
                </span>
                <input
                  id="search-checkin"
                  type="date"
                  value={searchArrivalDate}
                  onChange={(e) => setSearchArrivalDate(e.target.value)}
                  className="w-full p-0 border-0 bg-transparent font-body text-body-sm text-text-muted focus:ring-0"
                />
              </div>
            </label>

            {/* 3. Departure Date */}
            <label className="flex items-start gap-gutter-sm lg:border-r lg:border-light-outline-variant/40 lg:pr-gutter-md cursor-pointer">
              <span
                className="material-symbols-outlined text-text-muted text-xl mt-0.5"
                aria-hidden="true"
              >
                event
              </span>
              <div className="flex flex-col min-w-0 flex-1">
                <span
                  className="font-label text-label-sm text-text-heading"
                  data-design-text-token="label-sm"
                >
                  Departure Date
                </span>
                <input
                  id="search-checkout"
                  type="date"
                  value={searchDepartureDate}
                  onChange={(e) => setSearchDepartureDate(e.target.value)}
                  className="w-full p-0 border-0 bg-transparent font-body text-body-sm text-text-muted focus:ring-0"
                />
              </div>
            </label>

            {/* 4. Travel Interest */}
            <label className="flex items-start gap-gutter-sm cursor-pointer">
              <span
                className="material-symbols-outlined text-text-muted text-xl mt-0.5"
                aria-hidden="true"
              >
                compass_calibration
              </span>
              <div className="flex flex-col min-w-0 flex-1">
                <span
                  className="font-label text-label-sm text-text-heading"
                  data-design-text-token="label-sm"
                >
                  Travel Interest
                </span>
                <select
                  id="search-activity"
                  value={searchTravelInterest}
                  onChange={(e) => setSearchTravelInterest(e.target.value)}
                  className="w-full p-0 border-0 bg-transparent font-body text-body-sm text-text-muted focus:ring-0"
                >
                  <option value="">Select Interest</option>
                  <option value="City & Culture">City &amp; Culture</option>
                  <option value="Cape Peninsula">Cape Peninsula</option>
                  <option value="Wine & Culinary">Wine &amp; Culinary</option>
                  <option value="Wildlife & Safari">Wildlife &amp; Safari</option>
                  <option value="Family Holiday">Family Holiday</option>
                  <option value="Adventure">Adventure</option>
                  <option value="Multi-Day Tour">Multi-Day Tour</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </label>

            {/* 5. Plan My Trip Button */}
            <button
              type="submit"
              data-component-id="button-search-cta"
              data-component-type="button"
              data-component-variant="primary"
              className="w-full py-3 px-gutter-lg rounded-sm bg-brand-blue text-light-on-primary font-label text-label-lg hover:bg-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap"
            >
              <span data-design-text-token="label-lg">Plan My Trip</span>
            </button>
          </form>
        </div>
      </div>

      {/* =========================================================
           SECTION 2: POPULAR DESTINATIONS (#popular-destinations)
           Five equal-width tall portrait cards in a single desktop row.
           No gradients over the image—just a clean button outline around
           the destination name and arrow inside the bottom of each card.
           ========================================================= */}
      <section
        id="popular-destinations"
        className="py-section px-gutter-md md:px-gutter-lg max-w-6xl mx-auto"
      >
        <div className="text-center max-w-xl mx-auto mb-gutter-xl">
          <p className="font-label text-label-sm text-white/90 drop-shadow-sm mb-gutter-xs">
            Discover South Africa
          </p>
          <h2
            className="font-headline text-[22px] leading-[28px] sm:text-headline-lg text-white drop-shadow-sm mb-gutter-sm"
            data-design-text-token="headline-lg"
          >
            Explore Our Destinations
          </h2>
          <p
            className="font-body text-[13px] leading-[20px] sm:text-body-md text-white/95 drop-shadow-sm text-pretty"
            data-design-text-token="body-md"
          >
            From Cape Town&apos;s iconic landscapes to unforgettable safari experiences, discover
            destinations worth experiencing.
          </p>
        </div>

        <div className="card-cluster-halo">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-gutter-md justify-items-center">
          {DESTINATIONS.map((dest) => {
            const inCart = Boolean(cartEntriesById[dest.id]);
            return (
              <button
                key={dest.id}
                type="button"
                onClick={() => setActiveDestinationDetails(dest)}
                className="group relative block w-full max-w-[220px] overflow-hidden rounded-sm bg-light-surface-container text-left shadow-sm transition-shadow hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={dest.image}
                    alt={dest.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    style={{ objectPosition: dest.imagePosition }}
                    className="h-full w-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
                  />
                  {inCart && (
                    <span className="absolute top-2.5 right-2.5 rounded-sm bg-brand-orange px-2 py-0.5 font-label text-[11px] text-white shadow-xs">
                      {cartEntriesById[dest.id].packageTier}
                    </span>
                  )}
                  <div className="absolute inset-x-0 bottom-3.5 flex justify-center px-3">
                    <span className="inline-flex items-center justify-center gap-1 rounded-sm border border-white px-2.5 py-1 font-headline text-[12px] sm:text-[14px] font-medium leading-snug text-white transition-colors group-hover:border-brand-orange group-hover:bg-brand-orange">
                      <span>{dest.name}</span>
                      <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                        arrow_forward
                      </span>
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
      </section>

      {/* =========================================================
           SECTION 3: OUR PACKAGES (#promotions)
           Compact, non-expanded three-column Bronze, Silver, and Gold
           selector cards without prices. Clicking any card expands its
           full inclusions and exclusions modal.
           ========================================================= */}
      <section id="promotions" className="pb-section px-gutter-md md:px-gutter-lg max-w-5xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-gutter-lg">
          <p className="font-label text-label-sm text-white/90 drop-shadow-sm mb-gutter-xs">
            Our Packages
          </p>
          <h2 className="font-headline text-headline-lg text-white drop-shadow-sm mb-gutter-sm">
            Experiences Worth Discovering
          </h2>
          <p className="font-body text-body-md text-white/95 drop-shadow-sm text-pretty">
            Choose the level of comfort and inclusions that suits your journey. Click any tier to
            expand its full package details.
          </p>
        </div>

        <div className="card-cluster-halo mx-auto max-w-4xl">
        <div className="mx-auto flex max-w-4xl snap-x snap-mandatory items-stretch gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:overflow-visible">
          {PACKAGE_OPTIONS.map((pkg) => {
            const tierKey = pkg.tier.toLowerCase() as PackageId;
            const pkgConfig = GROUP2AFRICA_CONFIG.packages[tierKey];
            const isGold = pkg.tier === 'Gold';
            const isSilver = pkg.tier === 'Silver';
            const isPreferred = preferredPackageTier === pkg.tier;

            const accentBarClass = isGold
              ? 'bg-[#B48A3E]'
              : isSilver
                ? 'bg-[#64748B]'
                : 'bg-[#9C6F44]';

            const tierAccentTextClass = isGold
              ? 'text-[#8C6825]'
              : isSilver
                ? 'text-[#475569]'
                : 'text-[#7C5430]';

            return (
              <button
                key={pkg.tier}
                type="button"
                aria-label={`Expand ${pkg.tier} package details`}
                onClick={() => {
                  setPreferredPackageTier(pkg.tier);
                  setActivePackageTier(pkg.tier);
                }}
                className={`group flex h-full w-[272px] max-w-[84vw] shrink-0 snap-center cursor-pointer flex-col overflow-hidden rounded-sm border bg-surface-card text-left transition-all duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange md:w-full md:max-w-none ${
                  isPreferred
                    ? 'border-brand-orange shadow-md'
                    : isGold
                      ? 'border-[#B48A3E]/55 shadow-sm hover:shadow-md'
                      : 'border-light-outline-variant/45 shadow-sm hover:border-light-outline-variant hover:shadow-md'
                }`}
              >
                <div className="relative h-24 w-full overflow-hidden sm:h-28">
                  <img
                    src={pkg.image}
                    alt={pkg.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    style={{ objectPosition: pkg.imagePosition }}
                    className="h-full w-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-surface/65 via-dark-surface/10 to-transparent" />
                  <div className={`absolute inset-x-0 bottom-0 h-1.5 ${accentBarClass}`} />
                </div>
                <div className="flex flex-1 flex-col justify-between p-4 sm:p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <p className={`font-label text-label-sm ${tierAccentTextClass}`}>
                        {pkgConfig.tierLabel}
                      </p>
                      {isPreferred && (
                        <span className="font-label text-[11px] text-brand-orange">Selected</span>
                      )}
                    </div>
                    <h3 className="mt-1 font-headline text-2xl font-medium tracking-tight text-text-heading group-hover:text-brand-orange transition-colors">
                      {pkg.tier}
                    </h3>
                    <p className="mt-2 font-body text-body-sm leading-relaxed text-text-muted">
                      {pkgConfig.shortSummary}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-light-outline-variant/30 pt-3.5">
                    <span className="font-label text-label-sm text-text-heading group-hover:text-brand-orange transition-colors">
                      Click to expand details
                    </span>
                    <span
                      className="material-symbols-outlined text-lg text-text-muted group-hover:translate-x-0.5 group-hover:text-brand-orange transition-all"
                      aria-hidden="true"
                    >
                      open_in_full
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
        </div>
      </section>

      {/* =========================================================
           SECTION 4: MOST POPULAR TOURS (#popular-tours)
           Three equal-width signature Cape tours with 4-photo collage.
           Clicking opens an interactive photo gallery modal with smooth
           slide transitions before continuing to package selection.
           ========================================================= */}
      <section
        id="popular-tours"
        className="py-section px-gutter-md md:px-gutter-lg"
      >
        <div className="max-w-6xl mx-auto">
          <div className="mb-gutter-xl">
            <p className="font-label text-label-sm text-white/90 drop-shadow-sm mb-gutter-xs">
              Explore Our Tours
            </p>
            <h2 className="font-headline text-headline-lg text-white drop-shadow-sm mb-gutter-xs">
              Discover Our Most Popular Tours
            </h2>
            <p className="font-body text-body-md text-white/95 drop-shadow-sm max-w-lg text-pretty">
              Explore Cape Town, the Cape Peninsula and the Cape Winelands through three signature
              journeys. Click any tour to view its gallery.
            </p>
          </div>
          <div className="card-cluster-halo">
          <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-3">
            {homepagePopularTours.map((tour) => (
              <article
                key={tour.id}
                onClick={() => {
                  setGalleryTour(tour);
                  setGallerySlideIndex(0);
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setGalleryTour(tour);
                    setGallerySlideIndex(0);
                  }
                }}
                className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-sm border border-light-outline-variant/30 bg-surface-card shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="p-gutter-sm">
                  <div className="grid h-48 grid-cols-3 gap-1.5 overflow-hidden sm:h-52">
                    <div className="col-span-2 min-h-0 overflow-hidden rounded-sm">
                      <img
                        src={tour.images[0].src}
                        alt={tour.images[0].alt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        style={{ objectPosition: tour.images[0].objectPosition }}
                        className="h-full w-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
                      />
                    </div>
                    <div className="grid min-h-0 grid-rows-3 gap-1.5">
                      {tour.images.slice(1, 4).map((img) => (
                        <div key={img.src} className="min-h-0 overflow-hidden rounded-sm">
                          <img
                            src={img.src}
                            alt={img.alt}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            style={{ objectPosition: img.objectPosition }}
                            className="h-full w-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex flex-1 flex-col px-gutter-md pb-gutter-md pt-gutter-xs">
                  <p className="mb-1 inline-flex items-center gap-1 font-label text-label-sm text-brand-orange">
                    <span className="material-symbols-outlined text-base" aria-hidden="true">
                      location_on
                    </span>
                    {tour.locationLabel}
                  </p>
                  <h3 className="font-headline text-headline-md text-text-heading group-hover:text-brand-orange transition-colors">
                    {tour.title}
                  </h3>
                  <p className="mt-2 flex-1 font-body text-body-sm leading-relaxed text-text-muted">
                    {tour.description}
                  </p>
                  <div className="mt-gutter-md flex items-center justify-end border-t border-light-outline-variant/30 pt-gutter-sm">
                    <span className="inline-flex items-center gap-2 rounded-sm bg-brand-orange px-gutter-md py-2 font-label text-label-sm text-white">
                      Explore Gallery
                      <span className="material-symbols-outlined text-base" aria-hidden="true">
                        photo_library
                      </span>
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
          </div>
        </div>
      </section>

      {/* =========================================================
           SECTION 5: WHY TRAVEL WITH G2A? (#stats)
           Plain white surface without background photography.
           ========================================================= */}
      <section
        id="stats"
        className="bg-white py-section px-gutter-md md:px-gutter-lg border-y border-light-outline-variant/30"
      >
        <div className="max-w-5xl mx-auto">
          <h2
            className="font-headline text-headline-lg text-text-heading text-center mb-gutter-xl"
            data-design-text-token="headline-lg"
          >
            Why Travel With G2A?
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-xl text-center">
            {/* Block 1: Tailor-Made Experiences */}
            <div className="flex flex-col items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-4xl text-brand-orange"
                aria-hidden="true"
              >
                route
              </span>
              <h3
                className="font-headline text-headline-md text-text-heading"
                data-design-text-token="headline-md"
              >
                Tailor-Made Experiences
              </h3>
              <p
                className="font-body text-body-md text-text-muted max-w-xs"
                data-design-text-token="body-md"
              >
                Journeys shaped around your interests, schedule and travel preferences.
              </p>
            </div>

            {/* Block 2: Private Travel Arrangements */}
            <div className="flex flex-col items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-4xl text-brand-orange"
                aria-hidden="true"
              >
                directions_car
              </span>
              <h3
                className="font-headline text-headline-md text-text-heading"
                data-design-text-token="headline-md"
              >
                Private Travel Arrangements
              </h3>
              <p
                className="font-body text-body-md text-text-muted max-w-xs"
                data-design-text-token="body-md"
              >
                Transport and touring options for individuals, families and groups.
              </p>
            </div>

            {/* Block 3: Destination Management */}
            <div className="flex flex-col items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-4xl text-brand-orange"
                aria-hidden="true"
              >
                explore
              </span>
              <h3
                className="font-headline text-headline-md text-text-heading"
                data-design-text-token="headline-md"
              >
                Destination Management
              </h3>
              <p
                className="font-body text-body-md text-text-muted max-w-xs"
                data-design-text-token="body-md"
              >
                Travel planning and destination support for international visitors and agencies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
           SECTION 6: TRIP INSPIRATION — THREE COMPACT CATEGORIES (#inspiration)
           Streamlined to Family Holidays, Business & Events, and
           Weddings & Honeymoons with white section text over background.
           ========================================================= */}
      <section
        id="inspiration"
        className="py-12 md:py-14 px-gutter-md md:px-gutter-lg max-w-6xl mx-auto"
      >
        <div className="text-center max-w-lg mx-auto mb-gutter-lg">
          <p className="font-label text-label-sm text-white/90 drop-shadow-sm mb-1">
            Find Your Experience
          </p>
          <h2
            className="font-headline text-headline-md text-white drop-shadow-sm mb-2"
            data-design-text-token="headline-md"
          >
            What Would You Like to Experience?
          </h2>
          <p
            className="font-body text-body-sm text-white/95 drop-shadow-sm text-pretty"
            data-design-text-token="body-sm"
          >
            Whether you are travelling with family, planning a corporate visit, or celebrating a
            special milestone, we can help shape your journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
          {INSPIRATION_CATEGORIES.map((insp) => (
            <button
              key={insp.id}
              type="button"
              onClick={() => handleOpenInspiration(insp)}
              data-component-id="card-elevated"
              data-component-type="card"
              data-component-variant="elevated"
              className="group flex w-full items-center gap-4 text-left p-3.5 bg-surface-card rounded-sm shadow-sm border border-light-outline-variant/35 hover:shadow-md hover:border-brand-orange/45 transition-all duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
            >
              <div className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-sm overflow-hidden bg-light-surface-container">
                <img
                  src={insp.image}
                  alt={insp.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  style={{ objectPosition: insp.imagePosition }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
                />
              </div>
              <div className="min-w-0 flex-1 py-0.5">
                <h3
                  className="font-headline text-headline-sm text-text-heading group-hover:text-brand-orange transition-colors"
                  data-design-text-token="headline-sm"
                >
                  {insp.title}
                </h3>
                <p
                  className="font-body text-body-sm text-text-muted mt-1 line-clamp-3"
                  data-design-text-token="body-sm"
                >
                  {insp.shortDesc}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* =========================================================
           SECTION 7: CUSTOMER REVIEWS (#reviews)
           Native, minimalist guest reviews section matching site aesthetic.
           ========================================================= */}
      <section
        id="reviews"
        className="py-12 md:py-14 px-gutter-md md:px-gutter-lg"
      >
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-col gap-6 rounded-sm border border-light-outline-variant/35 bg-surface-card p-6 sm:p-8 md:flex-row md:items-center md:justify-between shadow-sm">
            <div className="max-w-xl">
              <p className="font-label text-label-sm text-brand-orange">Guest Feedback</p>
              <h2 className="mt-1 font-headline text-headline-md text-text-heading">
                Customer Reviews
              </h2>
              <p className="mt-2 font-body text-body-sm leading-relaxed text-text-muted">
                Verified traveller reviews will appear here once published. If you have recently
                travelled with G2A Tours &amp; Safaris, we welcome your feedback to help future
                guests plan with confidence.
              </p>
            </div>
            <div className="flex flex-col items-start gap-2.5 border-t border-light-outline-variant/30 pt-4 md:items-end md:border-t-0 md:border-l md:pl-8 md:pt-0 shrink-0">
              <p className="font-body text-body-sm text-text-muted">
                G2A Tours &amp; Safaris · Cape Town
              </p>
              <a
                href={COMPANY_CONTACT.googleReviewsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-light-outline-variant/65 px-4 py-2 font-label text-label-sm text-text-heading transition-colors hover:border-brand-orange hover:text-brand-orange"
              >
                <span>Share or View Reviews</span>
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  arrow_outward
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
           SECTION 8: FOOTER — CORPORATE IDENTITY (#footer-contact)
           Full-width photographic background with dark overlay for legibility.
           ========================================================= */}
      <footer
        id="footer-contact"
        className="relative isolate overflow-hidden bg-dark-surface text-surface-card border-t border-surface-card/10"
      >
        <img
          src={IMAGES.localHeroCapeTown}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-dark-surface/90" aria-hidden="true"></div>
        <div className="relative z-10 max-w-6xl mx-auto px-gutter-md md:px-gutter-lg py-section">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter-xl">
            {/* Brand Column */}
            <div className="lg:col-span-4 flex flex-col gap-gutter-sm">
              <a
                href="#home"
                className="inline-flex h-[76px] w-[205px] items-center justify-start overflow-hidden sm:h-[82px] sm:w-[220px] md:h-[90px] md:w-[238px]"
                aria-label="G2A Tours & Safaris home"
              >
                <img
                  src={IMAGES.brandLogo}
                  alt="Group2Africa Tours & Safaris — Discover Africa. Experience the Extraordinary."
                  className="h-full w-full object-contain object-left"
                />
              </a>
              <p className="font-label text-label-sm text-surface-card/80">
                A Division of G2A GROUP
              </p>

              <p className="font-headline text-headline-sm text-dark-secondary mt-gutter-xs">
                Discover Africa. Experience the Extraordinary.
              </p>
              <p className="font-body text-body-sm text-surface-card/85">
                Your gateway to unforgettable African experiences. Headquartered in Cape Town, South
                Africa, serving travellers across Brazil, Angola, Portugal, Europe, the Americas and
                worldwide.
              </p>
            </div>

            {/* Explore Column */}
            <div className="lg:col-span-2">
              <h4 className="font-headline text-headline-sm text-surface-card mb-gutter-sm">
                Explore
              </h4>
              <ul className="space-y-2 font-body text-body-sm text-surface-card/85">
                <li>
                  <a href="#home" className="hover:text-dark-secondary transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#popular-destinations"
                    className="hover:text-dark-secondary transition-colors"
                  >
                    Destinations
                  </a>
                </li>
                <li>
                  <a href="#promotions" className="hover:text-dark-secondary transition-colors">
                    Experiences
                  </a>
                </li>
                <li>
                  <a href="#popular-tours" className="hover:text-dark-secondary transition-colors">
                    Popular Tours
                  </a>
                </li>
                <li>
                  <a href="#inspiration" className="hover:text-dark-secondary transition-colors">
                    Trip Inspiration
                  </a>
                </li>
              </ul>
            </div>

            {/* Our Services Column */}
            <div className="lg:col-span-3">
              <h4 className="font-headline text-headline-sm text-surface-card mb-gutter-sm">
                Our Services
              </h4>
              <ul className="space-y-2 font-body text-body-sm text-surface-card/85">
                <li>
                  <button
                    type="button"
                    onClick={() => handleOpenExperience(FEATURED_EXPERIENCES[0])}
                    className="text-left hover:text-dark-secondary transition-colors"
                  >
                    Private &amp; Group Tours
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleOpenExperience(FEATURED_EXPERIENCES[2])}
                    className="text-left hover:text-dark-secondary transition-colors"
                  >
                    Wildlife Safaris
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleOpenExperience(FEATURED_EXPERIENCES[1])}
                    className="text-left hover:text-dark-secondary transition-colors"
                  >
                    Wine &amp; Culinary Experiences
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleOpenTour(POPULAR_TOUR_CARDS[0])}
                    className="text-left hover:text-dark-secondary transition-colors"
                  >
                    Private Transportation
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleOpenTour(POPULAR_TOUR_CARDS[4])}
                    className="text-left hover:text-dark-secondary transition-colors"
                  >
                    Holiday Packages
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => openTripEnquiry()}
                    className="text-left hover:text-dark-secondary transition-colors"
                  >
                    Destination Management
                  </button>
                </li>
              </ul>
            </div>

            {/* About G2A & Contact Column */}
            <div className="lg:col-span-3 grid grid-cols-2 gap-gutter-md">
              <div>
                <h4 className="font-headline text-headline-sm text-surface-card mb-gutter-sm">
                  About G2A
                </h4>
                <ul className="space-y-2 font-body text-body-sm text-surface-card/85">
                  <li>
                    <a href={`${SITE_BASE_URL}about.html`} className="hover:text-dark-secondary transition-colors">
                      About Us
                    </a>
                  </li>
                  <li>
                    <a
                      href={`${SITE_BASE_URL}about.html#mission`}
                      className="hover:text-dark-secondary transition-colors"
                    >
                      Our Mission
                    </a>
                  </li>
                  <li>
                    <a
                      href={`${SITE_BASE_URL}about.html#vision`}
                      className="hover:text-dark-secondary transition-colors"
                    >
                      Our Vision
                    </a>
                  </li>
                  <li>
                    <a
                      href={`${SITE_BASE_URL}about.html#values`}
                      className="hover:text-dark-secondary transition-colors"
                    >
                      Our Values
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-headline text-headline-sm text-surface-card mb-gutter-sm">
                  Contact
                </h4>
                <ul className="space-y-2 font-body text-body-sm text-surface-card/85">
                  <li>
                    <button
                      type="button"
                      onClick={() => openTripEnquiry()}
                      className="text-left hover:text-dark-secondary transition-colors"
                    >
                      Plan Your Trip
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => openTripEnquiry()}
                      className="text-left hover:text-dark-secondary transition-colors"
                    >
                      Submit an Enquiry
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={openGmailInbox}
                      className="text-left hover:text-dark-secondary transition-colors"
                    >
                      Gmail Communications
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-gutter-xl pt-gutter-md border-t border-surface-card/15 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-gutter-sm font-body text-body-sm text-surface-card/75">
            <p>© G2A Tours &amp; Safaris. A Division of G2A GROUP. All rights reserved.</p>
            <p>Cape Town, South Africa</p>
          </div>
          <p className="mt-4 text-center font-body text-[11px] leading-relaxed text-surface-card/70">
            Curated photography provided via{' '}
            <a
              href="https://www.pexels.com"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-2 text-surface-card/90 hover:text-white"
            >
              Pexels
            </a>
            . Photographer credits:{' '}
            {PEXELS_PHOTOGRAPHER_CREDITS.map((credit, idx) => (
              <React.Fragment key={credit.url}>
                <a
                  href={credit.url}
                  target="_blank"
                  rel="noreferrer"
                  className="underline underline-offset-2 hover:text-white"
                >
                  {credit.name}
                </a>
                {idx < PEXELS_PHOTOGRAPHER_CREDITS.length - 1 ? ', ' : '.'}
              </React.Fragment>
            ))}
          </p>
        </div>
      </footer>

      {/* =========================================================
           DESTINATION OVERVIEW MODAL
           Destination cards open this compact overview before package
           selection, matching the package-details interaction pattern.
           ========================================================= */}
      {activeDestinationDetails && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="destination-overview-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveDestinationDetails(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-dark-surface/70 p-2 sm:p-gutter-md"
        >
          <div className="relative my-2 grid max-h-[90dvh] w-full max-w-3xl grid-cols-1 overflow-hidden rounded-sm bg-surface-card shadow-xl md:grid-cols-2">
            <button
              type="button"
              aria-label="Close destination overview"
              onClick={() => setActiveDestinationDetails(null)}
              className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-dark-surface/65 text-white hover:bg-dark-surface"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                close
              </span>
            </button>
            <div className="relative h-44 overflow-hidden sm:h-52 md:h-full md:min-h-[420px]">
              <img
                src={activeDestinationDetails.image}
                alt={activeDestinationDetails.alt}
                referrerPolicy="no-referrer"
                style={{ objectPosition: activeDestinationDetails.imagePosition }}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-surface/75 via-dark-surface/10 to-transparent" />
              <div className="absolute bottom-0 left-0 p-gutter-md text-white sm:p-gutter-lg">
                <p className="font-label text-label-sm text-dark-secondary">
                  Discover Our Destinations
                </p>
                <h2 className="mt-1 font-headline text-headline-lg" id="destination-overview-title">
                  {activeDestinationDetails.name}
                </h2>
              </div>
            </div>
            <div className="flex min-h-0 max-h-[calc(90dvh-9rem)] flex-col overflow-y-auto p-gutter-md sm:p-gutter-lg md:max-h-[90dvh]">
              <p className="font-label text-label-sm text-brand-orange">
                Your next African journey
              </p>
              <p className="mt-2 font-headline text-headline-md text-text-heading">
                {activeDestinationDetails.shortDesc}
              </p>
              <p className="mt-3 font-body text-body-sm leading-relaxed text-text-muted">
                {activeDestinationDetails.modalDescription}
              </p>
              <div className="mt-4 border-t border-light-outline-variant/35 pt-3">
                <h3 className="font-headline text-headline-sm text-text-heading">
                  Popular highlights
                </h3>
                <ul className="mt-2 space-y-2">
                  {activeDestinationDetails.attractions.slice(0, 5).map((attraction) => (
                    <li
                      key={attraction}
                      className="flex items-start gap-2 font-body text-body-sm text-text-heading"
                    >
                      <span className="material-symbols-outlined mt-0.5 text-base text-brand-orange" aria-hidden="true">
                        location_on
                      </span>
                      <span>{attraction}</span>
                    </li>
                  ))}
                </ul>
                {activeDestinationDetails.attractions.length > 5 && (
                  <p className="mt-2 font-label text-label-sm text-text-muted">
                    Plus {activeDestinationDetails.attractions.length - 5} more experiences available to explore
                  </p>
                )}
              </div>
              <div className="mt-auto flex flex-col-reverse gap-2 border-t border-light-outline-variant/35 pt-4 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={() => setActiveDestinationDetails(null)}
                  className="rounded-sm border border-light-outline-variant px-gutter-md py-2.5 font-label text-label-sm text-text-heading hover:bg-light-surface-container"
                >
                  Back to destinations
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const destination = activeDestinationDetails;
                    if (!destination) return;
                    setActiveDestinationDetails(null);
                    handleOpenDestination(destination, 'package');
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-brand-orange px-gutter-md py-2.5 font-label text-label-sm text-white hover:bg-light-secondary"
                >
                  Choose a Package
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================
           STAGE 1 MODAL: SELECT YOUR PACKAGE (#package-choice-modal)
           Opens after a destination overview or tour selection,
           showing compact Bronze, Silver, and Gold cards with expandable
           inclusions and exclusions, plus the Journey Switcher and Cart.
           ========================================================= */}
      {activeModalItem && selectionStage === 'package' && (
        <div
          id="package-choice-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="package-choice-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveModalItem(null);
          }}
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-dark-surface/70 p-2 sm:items-center sm:p-gutter-md"
        >
          <div className="relative my-2 max-h-[94dvh] w-full max-w-4xl overflow-y-auto overscroll-contain rounded-sm bg-surface-card p-3 shadow-xl sm:p-gutter-xl">
            <button
              type="button"
              aria-label="Close package selection"
              onClick={() => setActiveModalItem(null)}
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-text-muted hover:bg-light-surface-container"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                close
              </span>
            </button>
            <div className="mb-gutter-md pr-10">
              <p className="font-label text-label-sm text-brand-orange">
                G2A Tours &amp; Safaris · Step 1 of 2
              </p>
              <h2
                id="package-choice-title"
                className="mt-1 font-headline text-headline-md text-text-heading sm:text-headline-lg"
              >
                Select Your Package for {getCartJourneyLabel(activeModalItem)}
              </h2>
              <p className="mt-2 max-w-2xl font-body text-body-sm text-text-muted">
                Choose Bronze, Silver, or Gold for this journey. You can also combine other
                destinations and choose a different package tier for each one.
              </p>

              {/* Multi-Destination Switcher Bar */}
              <div className="mt-4 flex flex-wrap items-center gap-1.5 border-y border-light-outline-variant/30 py-2.5">
                <span className="mr-1 font-label text-label-sm text-text-muted">
                  Switch or add journey:
                </span>
                {DESTINATIONS.map((dest) => {
                  const label = getCartJourneyLabel(dest);
                  const isCurrent =
                    activeModalItem.id === dest.id || activeModalItem.categoryId === dest.categoryId;
                  const savedTier = cartEntriesById[dest.id]?.packageTier;
                  return (
                    <button
                      key={dest.id}
                      type="button"
                      onClick={() => handleSwitchActiveDestinationInModal(dest)}
                      className={`inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1 font-label text-label-sm transition-colors ${
                        isCurrent
                          ? 'border-brand-orange bg-brand-orange text-white'
                          : savedTier
                            ? 'border-brand-blue/50 bg-brand-blue/5 text-text-heading hover:border-brand-orange'
                            : 'border-light-outline-variant/60 bg-surface-card text-text-muted hover:border-brand-orange hover:text-text-heading'
                      }`}
                    >
                      <span>{label}</span>
                      {savedTier && (
                        <span
                          className={`rounded-xs px-1 text-[10px] ${
                            isCurrent ? 'bg-white/20 text-white' : 'bg-brand-orange/15 text-brand-orange'
                          }`}
                        >
                          {savedTier}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
            <div
              className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 sm:grid sm:grid-cols-3 sm:overflow-visible"
              role="radiogroup"
              aria-label="Choose Bronze, Silver or Gold"
            >
              {PACKAGE_OPTIONS.map((pkg) => {
                const selected = modalSelectedPackage === pkg.tier;
                return (
                  <div
                    key={pkg.tier}
                    role="radio"
                    aria-checked={selected}
                    tabIndex={0}
                    onClick={() => handleSelectModalPackage(pkg.tier)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleSelectModalPackage(pkg.tier);
                      }
                    }}
                    className={`flex w-[246px] shrink-0 snap-center min-w-0 cursor-pointer flex-col rounded-sm border p-2.5 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange sm:w-full sm:p-gutter-md ${
                      selected
                        ? 'border-2 border-brand-orange bg-brand-orange/5 shadow-sm'
                        : 'border-light-outline-variant/60 bg-surface-card hover:border-brand-blue/50'
                    }`}
                  >
                    <div className="relative mb-2 h-20 w-full overflow-hidden rounded-sm bg-light-surface-container sm:h-24">
                      <img
                        src={pkg.image}
                        alt={pkg.alt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        style={{ objectPosition: pkg.imagePosition }}
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-dark-surface/55 to-transparent" />
                    </div>
                    <span className="flex w-full items-center justify-between gap-1">
                      <span className="font-headline text-sm text-text-heading sm:text-headline-md">
                        {pkg.tier}
                      </span>
                      <span
                        className={`material-symbols-outlined text-base sm:text-xl ${
                          selected ? 'text-brand-orange' : 'text-text-muted'
                        }`}
                        aria-hidden="true"
                      >
                        {selected ? 'radio_button_checked' : 'radio_button_unchecked'}
                      </span>
                    </span>
                    <span className="mt-1 font-label text-[10px] leading-tight text-brand-orange sm:text-label-sm">
                      {pkg.subtitle}
                    </span>
                    <span className="mt-2 line-clamp-4 font-body text-[11px] leading-snug text-text-muted sm:text-body-sm">
                      {pkg.description}
                    </span>
                    <details className="mt-2 border-t border-light-outline-variant/35 pt-2">
                      <summary className="cursor-pointer font-label text-[10px] text-brand-blue sm:text-label-sm">
                        Inclusions &amp; exclusions
                      </summary>
                      <span className="mt-2 block font-label text-label-sm text-text-heading">
                        Included
                      </span>
                      <ul className="mt-1 space-y-1.5">
                        {pkg.includes.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-1.5 font-body text-[11px] leading-snug text-text-heading sm:text-body-sm"
                          >
                            <span className="material-symbols-outlined mt-0.5 text-sm text-brand-orange" aria-hidden="true">
                              check_circle
                            </span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                      {pkg.excludes && pkg.excludes.length > 0 && (
                        <>
                          <span className="mt-3 block border-t border-light-outline-variant/35 pt-2 font-label text-label-sm text-text-heading">
                            Not Included
                          </span>
                          <ul className="mt-1 space-y-1.5">
                            {pkg.excludes.map((feature) => (
                              <li
                                key={feature}
                                className="flex items-start gap-1.5 font-body text-[11px] leading-snug text-text-muted sm:text-body-sm"
                              >
                                <span className="material-symbols-outlined mt-0.5 text-sm text-text-muted" aria-hidden="true">
                                  remove_circle_outline
                                </span>
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </>
                      )}
                    </details>
                  </div>
                );
              })}
            </div>

            {/* Persistent Itinerary Cart Pricing Bar inside Stage 1 */}
            {computedCartSummaries.length > 0 && (
              <div className="mt-gutter-md flex flex-wrap items-center justify-between gap-3 rounded-sm border border-brand-orange/35 bg-light-surface-container-low px-4 py-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-label text-label-sm text-text-heading">
                    Itinerary Cart ({computedCartSummaries.length}):
                  </span>
                  {computedCartSummaries.map(({ entry }) => (
                    <span
                      key={entry.itemId}
                      className="inline-flex items-center gap-1 rounded-sm border border-light-outline-variant/60 bg-surface-card px-2 py-0.5 font-label text-[12px] text-text-heading"
                    >
                      <span>{entry.cartLabel}</span>
                      <span className="text-brand-orange">· {entry.packageTier}</span>
                      <span className="text-text-muted">({entry.activityIds.length})</span>
                    </span>
                  ))}
                </div>
                <span className="font-label text-label-sm text-brand-orange tabular-nums">
                  Cart Estimate: {formatZar(combinedCartTotals.overallLow)} –{' '}
                  {formatZar(combinedCartTotals.overallHigh)}
                </span>
              </div>
            )}

            {modalValidationMessage && (
              <p className="mt-gutter-sm font-body text-body-sm text-light-error">
                {modalValidationMessage}
              </p>
            )}
            <div className="mt-gutter-lg flex flex-col-reverse justify-end gap-gutter-sm sm:flex-row">
              <button
                type="button"
                onClick={() => setActiveModalItem(null)}
                className="rounded-sm border border-light-outline-variant px-gutter-lg py-3 font-label text-label-sm text-text-heading hover:bg-light-surface-container"
              >
                Close
              </button>
              <button
                type="button"
                disabled={!modalSelectedPackage}
                onClick={handleContinueToAttractions}
                className={`rounded-sm px-gutter-lg py-3 font-label text-label-sm transition-colors ${
                  modalSelectedPackage
                    ? 'bg-brand-orange text-white hover:bg-light-secondary'
                    : 'cursor-not-allowed bg-light-surface-container-high text-text-muted'
                }`}
              >
                Continue to {getCartJourneyLabel(activeModalItem)} Attractions
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================
           STAGE 2 MODAL: CHOOSE YOUR ATTRACTIONS & LIVE CART ESTIMATE
           Opens after selecting a package in Stage 1. Includes a
           destination switcher bar so visitors can jump from City Tour
           to Wildlife & Safari, Cape Winelands, or Cape Peninsula and
           pick Bronze, Silver, or Gold for each one.
           ========================================================= */}
      {activeModalItem &&
        selectionStage === 'attractions' &&
        modalSelectedPackage &&
        liveEstimate && (
          <div
            id="attraction-builder-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="attraction-builder-title"
            onClick={(e) => {
              if (e.target === e.currentTarget) setActiveModalItem(null);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-dark-surface/70 p-gutter-md"
          >
            <div className="relative my-4 flex max-h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-sm bg-surface-card shadow-xl">
              <div className="border-b border-light-outline-variant/35 px-gutter-lg py-gutter-md sm:px-gutter-xl">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="font-label text-label-sm text-brand-orange">
                      Step 2 of 2 · {getCartJourneyLabel(activeModalItem)} · {modalSelectedPackage}{' '}
                      Package
                    </p>
                    <h2
                      id="attraction-builder-title"
                      className="mt-1 font-headline text-headline-lg text-text-heading"
                    >
                      Choose Your Attractions — {getCartJourneyLabel(activeModalItem)}
                    </h2>
                    <p className="mt-1 font-body text-body-sm text-text-muted">
                      Click an attraction to add it to your cart, or switch to another destination
                      below to add more tours with their own Bronze, Silver, or Gold package.
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    {/* Live Package Switcher for current journey inside Stage 2 */}
                    <div
                      className="inline-flex items-center rounded-sm border border-light-outline-variant/60 bg-light-surface-container-low p-0.5"
                      role="group"
                      aria-label="Switch package tier for this journey"
                    >
                      {PACKAGE_OPTIONS.map((pkg) => {
                        const activeTier = modalSelectedPackage === pkg.tier;
                        return (
                          <button
                            key={pkg.tier}
                            type="button"
                            onClick={() => handleSelectModalPackage(pkg.tier)}
                            className={`rounded-sm px-2.5 py-1 font-label text-label-sm transition-colors ${
                              activeTier
                                ? 'bg-brand-orange text-white shadow-xs'
                                : 'text-text-muted hover:text-text-heading'
                            }`}
                          >
                            {pkg.tier}
                          </button>
                        );
                      })}
                    </div>
                    <button
                      type="button"
                      aria-label="Close attraction selection"
                      onClick={() => setActiveModalItem(null)}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-text-muted hover:bg-light-surface-container"
                    >
                      <span className="material-symbols-outlined" aria-hidden="true">
                        close
                      </span>
                    </button>
                  </div>
                </div>

                {/* Quick Destination Switcher Bar inside Stage 2 (City Tour, Cape Winelands, Cape Peninsula, Wildlife & Safari, Rest of Africa) */}
                <div className="mt-3 flex flex-wrap items-center gap-1.5 pt-2.5 border-t border-light-outline-variant/25">
                  <span className="mr-1 font-label text-label-sm text-text-muted">
                    Add or switch destination:
                  </span>
                  {DESTINATIONS.map((dest) => {
                    const label = getCartJourneyLabel(dest);
                    const isCurrent =
                      activeModalItem.id === dest.id ||
                      activeModalItem.categoryId === dest.categoryId;
                    const entryInCart = cartEntriesById[dest.id];
                    return (
                      <button
                        key={dest.id}
                        type="button"
                        onClick={() => handleSwitchActiveDestinationInModal(dest)}
                        className={`inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1 font-label text-label-sm transition-colors ${
                          isCurrent
                            ? 'border-brand-orange bg-brand-orange text-white'
                            : entryInCart
                              ? 'border-brand-blue/50 bg-brand-blue/5 text-text-heading hover:border-brand-orange'
                              : 'border-light-outline-variant/60 bg-surface-card text-text-muted hover:border-brand-orange hover:text-text-heading'
                        }`}
                      >
                        <span>{label}</span>
                        {entryInCart && (
                          <span
                            className={`rounded-xs px-1 text-[10px] ${
                              isCurrent
                                ? 'bg-white/20 text-white'
                                : 'bg-brand-orange/15 text-brand-orange'
                            }`}
                          >
                            {entryInCart.packageTier} · {entryInCart.activityIds.length}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid min-h-0 flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-[0.95fr_1.05fr]">
                {/* Left Column: Traveller Counts + Available Attractions List */}
                <div className="border-b border-light-outline-variant/35 p-gutter-md lg:overflow-y-auto lg:border-b-0 lg:border-r sm:p-gutter-lg">
                  <div className="mb-gutter-md grid grid-cols-2 gap-gutter-sm">
                    <label className="font-label text-label-sm text-text-heading">
                      Adults
                      <input
                        type="number"
                        min="1"
                        max="50"
                        value={modalAdults}
                        onChange={(e) => handleAdultsChange(Number(e.target.value))}
                        className="mt-1 w-full rounded-sm border border-light-outline-variant px-3 py-2 font-body text-body-sm"
                      />
                    </label>
                    <label className="font-label text-label-sm text-text-heading">
                      Children
                      <input
                        type="number"
                        min="0"
                        max="30"
                        value={modalChildren}
                        onChange={(e) => handleChildrenChange(Number(e.target.value))}
                        className="mt-1 w-full rounded-sm border border-light-outline-variant px-3 py-2 font-body text-body-sm"
                      />
                    </label>
                  </div>
                  <div className="mb-gutter-sm flex items-center justify-between gap-2">
                    <h3 className="font-headline text-headline-sm text-text-heading">
                      {getCartJourneyLabel(activeModalItem)} Places &amp; Activities
                    </h3>
                    <span className="font-label text-label-sm text-brand-orange">
                      {selectedActivityIds.length} selected
                    </span>
                  </div>
                  <div className="space-y-2">
                    {availableActivities.map((activity) => {
                      const selected = selectedActivityIds.includes(activity.id);
                      const active = activeActivity?.id === activity.id;
                      const statusLabel = getActivityPricingStatusLabel(
                        activity,
                        modalSelectedPackage.toLowerCase() as PackageId
                      );
                      return (
                        <button
                          key={activity.id}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => {
                            setActiveActivityId(activity.id);
                            toggleSelectedActivity(activity);
                          }}
                          className={`flex w-full items-center gap-3 rounded-sm border p-2.5 text-left transition-colors ${
                            selected
                              ? 'border-2 border-brand-orange bg-brand-orange/5'
                              : active
                                ? 'border-brand-blue bg-light-surface-container-low/60'
                                : 'border-light-outline-variant/40 hover:border-brand-blue/50'
                          }`}
                        >
                          <img
                            src={activity.image}
                            alt={activity.alt}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            style={{ objectPosition: activity.imagePosition ?? '50% 50%' }}
                            className="h-16 w-20 shrink-0 rounded-sm object-cover"
                          />
                          <span className="min-w-0 flex-1">
                            <span className="block font-label text-label-lg text-text-heading">
                              {activity.name}
                            </span>
                            <span className="mt-0.5 block font-body text-body-sm text-text-muted">
                              {activity.duration ?? 'Duration arranged to suit your itinerary'} ·{' '}
                              {statusLabel}
                            </span>
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 rounded-sm px-2 py-1 font-label text-label-sm ${
                              selected
                                ? 'bg-brand-orange text-white'
                                : 'border border-light-outline-variant/60 text-text-muted'
                            }`}
                          >
                            <span
                              className="material-symbols-outlined text-base"
                              aria-hidden="true"
                            >
                              {selected ? 'check_circle' : 'add_circle_outline'}
                            </span>
                            <span>{selected ? 'Selected' : 'Add'}</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  {activeModalItem.categoryId === 'rest-of-africa' && (
                    <p className="mt-gutter-md rounded-sm bg-light-surface-container-low p-gutter-sm font-body text-body-sm text-text-muted">
                      For wider African extensions such as Victoria Falls, Namibia, Botswana or East
                      Africa, add your preferred countries and travel length in the enquiry notes
                      and we will prepare a tailored multi-destination quotation.
                    </p>
                  )}
                </div>

                {/* Right Column: Prominent Active Attraction Preview + Live Persistent Itinerary Cart */}
                <div className="flex min-h-0 flex-col p-gutter-md sm:p-gutter-lg lg:overflow-y-auto">
                  {activeActivity ? (
                    <>
                      {(() => {
                        const selected = selectedActivityIds.includes(activeActivity.id);
                        const statusLabel = getActivityPricingStatusLabel(
                          activeActivity,
                          modalSelectedPackage.toLowerCase() as PackageId
                        );
                        return (
                          <div>
                            <div className="relative mx-auto aspect-[16/9] w-full max-w-[340px] max-h-[210px] shrink-0 overflow-hidden rounded-md bg-light-surface-container shadow-md sm:max-w-[360px] sm:max-h-[220px]">
                              <img
                                src={activeActivity.image}
                                alt={activeActivity.alt}
                                referrerPolicy="no-referrer"
                                style={{ objectPosition: activeActivity.imagePosition ?? '50% 50%' }}
                                className="h-full w-full object-cover"
                              />
                            </div>
                            {activeActivity.photographer && (
                              <p className="mt-1.5 text-right font-body text-[11px] text-text-muted">
                                Photo by{' '}
                                <a
                                  href={activeActivity.photographerUrl ?? 'https://www.pexels.com'}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="underline underline-offset-2 hover:text-brand-orange"
                                >
                                  {activeActivity.photographer}
                                </a>{' '}
                                on{' '}
                                <a
                                  href={activeActivity.pexelsUrl ?? 'https://www.pexels.com'}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="underline underline-offset-2 hover:text-brand-orange"
                                >
                                  Pexels
                                </a>
                              </p>
                            )}
                            <div className="mt-gutter-md">
                              <div className="flex flex-wrap items-start justify-between gap-2">
                                <h3 className="font-headline text-headline-md text-text-heading">
                                  {activeActivity.name}
                                </h3>
                                <span className="rounded-sm bg-light-surface-container px-3 py-1 font-label text-label-sm text-text-heading">
                                  {statusLabel}
                                </span>
                              </div>
                              <p className="mt-2 font-body text-body-md leading-relaxed text-text-muted">
                                {activeActivity.description}
                              </p>
                              {activeActivity.duration && (
                                <p className="mt-2 font-label text-label-sm text-text-heading">
                                  Suggested time: {activeActivity.duration}
                                </p>
                              )}
                              {activeActivity.availabilityNote && (
                                <p className="mt-1 font-body text-body-sm text-text-muted">
                                  {activeActivity.availabilityNote}
                                </p>
                              )}
                              {activeActivity.ageRestriction && (
                                <p className="mt-1 font-body text-body-sm text-text-muted">
                                  {activeActivity.ageRestriction}
                                </p>
                              )}
                            </div>
                            <button
                              type="button"
                              onClick={() => toggleSelectedActivity(activeActivity)}
                              className={`mt-gutter-md inline-flex w-full items-center justify-center gap-2 rounded-sm px-gutter-lg py-2.5 font-label text-label-sm transition-colors ${
                                selected
                                  ? 'border border-light-outline-variant text-text-heading hover:bg-light-surface-container'
                                  : 'bg-brand-blue text-white hover:bg-light-primary'
                              }`}
                            >
                              <span
                                className="material-symbols-outlined text-base"
                                aria-hidden="true"
                              >
                                {selected ? 'remove_circle_outline' : 'add_circle_outline'}
                              </span>
                              {selected ? 'Remove from Itinerary Cart' : 'Add to Itinerary Cart'}
                            </button>
                          </div>
                        );
                      })()}
                    </>
                  ) : (
                    <div className="flex flex-1 items-center justify-center p-gutter-xl text-center font-body text-body-sm text-text-muted">
                      Select a place to view its details.
                    </div>
                  )}

                  {/* Persistent Multi-Destination Itinerary Cart & Live Pricing Box */}
                  <div className="mt-gutter-lg rounded-sm border border-brand-orange/45 bg-light-surface-container-low/75 p-gutter-md">
                    <div className="flex items-center justify-between gap-2 border-b border-light-outline-variant/35 pb-2.5">
                      <div className="flex items-center gap-1.5">
                        <span
                          className="material-symbols-outlined text-lg text-brand-orange"
                          aria-hidden="true"
                        >
                          shopping_bag
                        </span>
                        <h3 className="font-headline text-headline-sm text-text-heading">
                          Your Itinerary Cart ({computedCartSummaries.length}{' '}
                          {computedCartSummaries.length === 1 ? 'journey' : 'journeys'})
                        </h3>
                      </div>
                      <span className="font-label text-label-sm text-brand-orange">
                        {modalAdults} Adult{modalAdults === 1 ? '' : 's'}
                        {modalChildren > 0
                          ? `, ${modalChildren} Child${modalChildren === 1 ? '' : 'ren'}`
                          : ''}
                      </span>
                    </div>

                    {/* All Journeys in Cart (e.g., City Tour, Cape Winelands, Cape Peninsula, Wildlife & Safari) */}
                    <div className="mt-3 space-y-3 font-body text-body-sm">
                      {computedCartSummaries.map(({ entry, estimate }) => (
                        <div
                          key={entry.itemId}
                          className="rounded-sm border border-light-outline-variant/50 bg-surface-card p-3"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <span className="font-headline text-headline-sm text-text-heading">
                                {entry.cartLabel}
                              </span>
                              <span className="ml-2 font-label text-label-sm text-brand-orange">
                                {entry.packageTier} Package
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              {/* Per-journey Bronze/Silver/Gold switcher directly in the cart */}
                              <div
                                className="inline-flex rounded-xs border border-light-outline-variant/50 p-0.5"
                                role="group"
                                aria-label={`Switch package for ${entry.cartLabel}`}
                              >
                                {PACKAGE_OPTIONS.map((p) => (
                                  <button
                                    key={p.tier}
                                    type="button"
                                    onClick={() =>
                                      handleChangeCartJourneyPackage(entry.itemId, p.tier)
                                    }
                                    className={`rounded-xs px-1.5 py-0.5 font-label text-[11px] ${
                                      entry.packageTier === p.tier
                                        ? 'bg-brand-orange text-white'
                                        : 'text-text-muted hover:text-text-heading'
                                    }`}
                                  >
                                    {p.tier}
                                  </button>
                                ))}
                              </div>
                              {computedCartSummaries.length > 1 && (
                                <button
                                  type="button"
                                  aria-label={`Remove ${entry.cartLabel} from cart`}
                                  onClick={() => handleRemoveCartJourney(entry.itemId)}
                                  className="text-text-muted hover:text-light-error"
                                >
                                  <span
                                    className="material-symbols-outlined text-base"
                                    aria-hidden="true"
                                  >
                                    delete
                                  </span>
                                </button>
                              )}
                            </div>
                          </div>

                          {estimate.activityLines.length > 0 ? (
                            <ul className="mt-2 space-y-1 border-t border-light-outline-variant/25 pt-2">
                              {estimate.activityLines.map((line) => (
                                <li
                                  key={line.activity.id}
                                  className="flex items-center justify-between gap-2 text-[12px]"
                                >
                                  <span className="truncate text-text-heading">
                                    • {line.activity.name}
                                  </span>
                                  <span className="shrink-0 tabular-nums text-text-muted">
                                    {line.displayAmount}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="mt-1.5 text-[12px] text-text-muted">
                              Base {entry.packageTier} transport &amp; hospitality selected (click
                              attractions on the left to add stops).
                            </p>
                          )}

                          <div className="mt-2 flex items-center justify-between border-t border-light-outline-variant/25 pt-2 font-label text-[12px]">
                            <span className="text-text-muted">{entry.cartLabel} subtotal</span>
                            <span className="tabular-nums text-text-heading">
                              {formatEstimateRange(estimate.overallRange)}
                            </span>
                          </div>
                        </div>
                      ))}

                      {/* Combined Cart Totals */}
                      <div className="space-y-1.5 border-t border-light-outline-variant/40 pt-3">
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-text-muted">
                            Combined G2A package &amp; transport estimate
                          </span>
                          <span className="font-label text-text-heading tabular-nums">
                            {formatZar(combinedCartTotals.serviceLow)} –{' '}
                            {formatZar(combinedCartTotals.serviceHigh)}
                          </span>
                        </div>
                        {combinedCartTotals.venueHigh > 0 && (
                          <div className="flex items-center justify-between gap-3">
                            <span className="text-text-muted">
                              Venue-payable attraction tickets
                            </span>
                            <span className="font-label text-text-heading tabular-nums">
                              {formatZar(combinedCartTotals.venueLow)} –{' '}
                              {formatZar(combinedCartTotals.venueHigh)}
                            </span>
                          </div>
                        )}
                        <div className="flex items-start justify-between gap-3 border-t border-light-outline-variant/35 pt-2.5">
                          <span className="font-headline text-headline-sm text-text-heading">
                            Total Cart Indicative Estimate
                          </span>
                          <span className="text-right font-headline text-headline-sm text-brand-orange tabular-nums">
                            {formatZar(combinedCartTotals.overallLow)} –{' '}
                            {formatZar(combinedCartTotals.overallHigh)}
                            {combinedCartTotals.hasTbc ? ' + Regional extensions TBC' : ''}
                          </span>
                        </div>
                      </div>
                    </div>
                    <p className="mt-3 font-body text-[11px] leading-relaxed text-text-muted">
                      {PRICING_DISCLAIMER}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col-reverse gap-gutter-sm border-t border-light-outline-variant/35 px-gutter-md py-gutter-md sm:flex-row sm:items-center sm:justify-between sm:px-gutter-lg">
                <button
                  type="button"
                  onClick={() => {
                    setSelectionStage('package');
                    setModalValidationMessage(null);
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-light-outline-variant px-gutter-lg py-3 font-label text-label-sm text-text-heading hover:bg-light-surface-container"
                >
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    arrow_back
                  </span>
                  Back to Packages
                </button>
                <div className="flex flex-col-reverse gap-gutter-sm sm:flex-row">
                  <button
                    type="button"
                    onClick={() => setActiveModalItem(null)}
                    className="rounded-sm border border-light-outline-variant px-gutter-lg py-3 font-label text-label-sm text-text-heading hover:bg-light-surface-container"
                  >
                    Save Cart &amp; Add Another Destination
                  </button>
                  <button
                    type="button"
                    onClick={handleContinueWithPackage}
                    className="rounded-sm bg-brand-orange px-gutter-lg py-3 font-label text-label-sm text-white hover:bg-light-secondary"
                  >
                    Proceed to Enquiry Cart ({computedCartSummaries.length})
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      {/* =========================================================
           MODAL: PACKAGE DETAILS INFORMATION POP-UP
           Split layout: large photo on left, inclusions & exclusions
           with icons on right, close action & begin destination selection.
           ========================================================= */}
      {activePackage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="package-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActivePackageTier(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-dark-surface/70 p-2 sm:p-gutter-md"
        >
          <div className="relative my-2 grid max-h-[90dvh] w-full max-w-3xl grid-cols-1 overflow-hidden rounded-sm bg-surface-card shadow-xl md:grid-cols-2">
            <button
              type="button"
              aria-label="Close package details"
              onClick={() => setActivePackageTier(null)}
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-dark-surface/65 text-surface-card hover:bg-dark-surface"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                close
              </span>
            </button>
            <div className="relative h-44 overflow-hidden sm:h-52 md:h-full md:min-h-[400px]">
              <img
                src={activePackage.image}
                alt={activePackage.alt}
                referrerPolicy="no-referrer"
                style={{ objectPosition: activePackage.imagePosition }}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-surface/75 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-gutter-lg text-surface-card">
                <p className="font-label text-label-sm text-dark-secondary">
                  G2A Tours &amp; Safaris
                </p>
                <h3 className="mt-1 font-headline text-headline-lg" id="package-modal-title">
                  {activePackage.tier} Package
                </h3>
              </div>
            </div>
            <div className="flex min-h-0 max-h-[calc(90dvh-9rem)] flex-col overflow-y-auto p-gutter-md sm:p-gutter-xl md:max-h-[90dvh]">
              {/* Direct Tier Switcher inside Expanded Package Modal */}
              <div className="mb-gutter-md flex items-center justify-between gap-2 border-b border-light-outline-variant/30 pb-3">
                <span className="font-label text-label-sm text-text-muted">Switch tier:</span>
                <div
                  className="inline-flex items-center rounded-sm border border-light-outline-variant/60 bg-light-surface-container-low p-0.5"
                  role="group"
                  aria-label="Compare Bronze, Silver and Gold packages"
                >
                  {PACKAGE_OPTIONS.map((pkg) => {
                    const isCurrent = activePackage.tier === pkg.tier;
                    return (
                      <button
                        key={pkg.tier}
                        type="button"
                        onClick={() => {
                          setPreferredPackageTier(pkg.tier);
                          setActivePackageTier(pkg.tier);
                        }}
                        className={`rounded-sm px-3 py-1 font-label text-label-sm transition-colors ${
                          isCurrent
                            ? 'bg-brand-orange text-white'
                            : 'text-text-muted hover:text-text-heading'
                        }`}
                      >
                        {pkg.tier}
                      </button>
                    );
                  })}
                </div>
              </div>
              <p className="font-body text-body-md text-text-muted">{activePackage.description}</p>
              <div className="mt-gutter-lg">
                <h4 className="font-headline text-headline-sm text-text-heading mb-gutter-sm">
                  Included
                </h4>
                <ul className="space-y-3">
                  {activePackage.includes.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 font-body text-body-sm text-text-heading"
                    >
                      <span
                        className="material-symbols-outlined text-brand-orange text-lg"
                        aria-hidden="true"
                      >
                        check_circle
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              {activePackage.excludes && activePackage.excludes.length > 0 && (
                <div className="mt-gutter-lg border-t border-light-outline-variant/30 pt-gutter-md">
                  <h4 className="font-headline text-headline-sm text-text-heading mb-gutter-sm">
                    Not Included
                  </h4>
                  <ul className="space-y-3">
                    {activePackage.excludes.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 font-body text-body-sm text-text-muted"
                      >
                        <span
                          className="material-symbols-outlined text-text-muted text-lg"
                          aria-hidden="true"
                        >
                          remove_circle_outline
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="mt-auto pt-gutter-lg flex flex-wrap items-center justify-between gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => setActivePackageTier(null)}
                  className="font-label text-label-sm text-text-muted hover:text-text-heading transition-colors"
                >
                  Close details
                </button>
                <a
                  href="#popular-destinations"
                  onClick={() => {
                    setPreferredPackageTier(activePackage.tier);
                    setActivePackageTier(null);
                  }}
                  className="inline-flex items-center gap-2 rounded-sm bg-brand-orange px-gutter-md py-2.5 font-label text-label-sm text-white hover:bg-light-secondary transition-colors"
                >
                  <span>Continue with {activePackage.tier}</span>
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    arrow_forward
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================
           STAGE 3 MODAL: MAIN TRIP ENQUIRY MODAL (#action-modal)
           Carries forward destination/tour, package tier, selected
           attractions, traveller counts, and indicative estimate.
           ========================================================= */}
      {enquiryModalOpen && (
        <div
          id="action-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setEnquiryModalOpen(false);
          }}
          className="fixed inset-0 z-50 bg-dark-surface/65 flex items-center justify-center p-gutter-md overflow-y-auto"
        >
          <div className="bg-surface-card rounded shadow-xl max-w-3xl w-full p-gutter-lg relative my-8 max-h-[92vh] overflow-y-auto">
            <button
              id="modal-close"
              type="button"
              aria-label="Close trip enquiry modal"
              onClick={() => setEnquiryModalOpen(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-sm text-text-muted hover:text-text-heading flex items-center justify-center"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                close
              </span>
            </button>

            <div className="mb-gutter-md pr-8">
              <p className="font-label text-label-sm text-brand-orange">
                G2A Tours &amp; Safaris
              </p>
              <h3
                id="enquiry-modal-title"
                className="font-headline text-headline-md text-text-heading mb-gutter-xs"
              >
                Plan Your African Journey
              </h3>
              <p className="font-body text-body-sm text-text-muted">
                Share a few details about your trip and let us help you plan an experience around
                your preferences.
              </p>
            </div>

            {/* Multi-Destination Itinerary Cart & Live Estimate Summary Box in Stage 3 */}
            {computedCartSummaries.length > 0 && !enquirySubmitted && (
              <div className="mb-gutter-md p-gutter-md rounded-sm bg-light-surface-container-low border border-brand-orange/45 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <span className="font-label text-label-sm text-brand-orange">
                      Your Multi-Destination Itinerary Cart ({computedCartSummaries.length}{' '}
                      {computedCartSummaries.length === 1 ? 'Journey' : 'Journeys'})
                    </span>
                    <h4 className="font-headline text-headline-sm text-text-heading">
                      {computedCartSummaries
                        .map(({ entry }) => `${entry.cartLabel} (${entry.packageTier})`)
                        .join(' + ')}{' '}
                      — {modalAdults} Adult{modalAdults === 1 ? '' : 's'}
                      {modalChildren > 0
                        ? `, ${modalChildren} Child${modalChildren === 1 ? '' : 'ren'}`
                        : ''}
                    </h4>
                    <p className="mt-1 font-label text-label-sm text-brand-orange tabular-nums">
                      Combined indicative trip estimate: {formatZar(combinedCartTotals.overallLow)}{' '}
                      – {formatZar(combinedCartTotals.overallHigh)}
                      {combinedCartTotals.hasTbc ? ' + Regional extensions TBC' : ''}
                    </p>
                    {combinedCartTotals.venueHigh > 0 && (
                      <p className="font-body text-body-sm text-text-muted tabular-nums">
                        Includes G2A package &amp; transport estimate (
                        {formatZar(combinedCartTotals.serviceLow)} –{' '}
                        {formatZar(combinedCartTotals.serviceHigh)}) and venue-payable attraction
                        fees ({formatZar(combinedCartTotals.venueLow)} –{' '}
                        {formatZar(combinedCartTotals.venueHigh)}).
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleEditPackageSelection()}
                    className="inline-flex items-center gap-1 font-label text-label-sm text-brand-blue hover:text-light-primary transition-colors"
                  >
                    <span className="material-symbols-outlined text-base" aria-hidden="true">
                      edit
                    </span>
                    <span>Edit or Add More Journeys</span>
                  </button>
                </div>

                {/* Per-Journey Breakdown inside Stage 3 Cart */}
                <div className="space-y-2.5 border-t border-light-outline-variant/40 pt-3">
                  {computedCartSummaries.map(({ entry, estimate }) => (
                    <div
                      key={entry.itemId}
                      className="rounded-sm border border-light-outline-variant/50 bg-surface-card p-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span className="font-headline text-headline-sm text-text-heading">
                            {entry.cartLabel}
                          </span>
                          <span className="ml-2 font-label text-label-sm text-brand-orange tabular-nums">
                            {formatEstimateRange(estimate.overallRange)}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div
                            className="inline-flex items-center rounded-sm border border-light-outline-variant/60 bg-light-surface-container-low p-0.5"
                            role="group"
                            aria-label={`Switch package tier for ${entry.cartLabel}`}
                          >
                            {PACKAGE_OPTIONS.map((pkg) => {
                              const isActiveTier = entry.packageTier === pkg.tier;
                              return (
                                <button
                                  key={pkg.tier}
                                  type="button"
                                  onClick={() =>
                                    handleChangeCartJourneyPackage(entry.itemId, pkg.tier)
                                  }
                                  className={`rounded-sm px-2 py-0.5 font-label text-[12px] transition-colors ${
                                    isActiveTier
                                      ? 'bg-brand-orange text-white'
                                      : 'text-text-muted hover:text-text-heading'
                                  }`}
                                >
                                  {pkg.tier}
                                </button>
                              );
                            })}
                          </div>
                          <button
                            type="button"
                            onClick={() => handleEditPackageSelection(entry.itemId)}
                            className="font-label text-[12px] text-brand-blue hover:underline"
                          >
                            Edit stops
                          </button>
                          {computedCartSummaries.length > 1 && (
                            <button
                              type="button"
                              aria-label={`Remove ${entry.cartLabel}`}
                              onClick={() => handleRemoveCartJourney(entry.itemId)}
                              className="text-text-muted hover:text-light-error"
                            >
                              ×
                            </button>
                          )}
                        </div>
                      </div>

                      {estimate.activityLines.length > 0 ? (
                        <div className="mt-2 flex flex-wrap items-center gap-1.5">
                          {estimate.activityLines.map((line) => (
                            <span
                              key={line.activity.id}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-light-surface-container-low border border-light-outline-variant/60 font-body text-body-sm text-text-heading"
                            >
                              <span>{line.activity.name}</span>
                              <span className="text-[11px] text-text-muted tabular-nums">
                                ({line.displayAmount})
                              </span>
                              <button
                                type="button"
                                aria-label={`Remove ${line.activity.name}`}
                                onClick={() =>
                                  handleRemoveCartAttraction(entry.itemId, line.activity.id)
                                }
                                className="text-text-muted hover:text-light-error"
                              >
                                ×
                              </button>
                            </span>
                          ))}
                        </div>
                      ) : (
                        <p className="mt-1 font-body text-[12px] text-text-muted">
                          {entry.packageTier} base transport &amp; hospitality selected.
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {enquirySubmitted ? (
              <div
                className={`p-gutter-lg rounded-sm border space-y-gutter-md ${
                  enquiryDeliveryResult?.emailSent
                    ? 'border-emerald-400/60 bg-emerald-50/70'
                    : 'border-brand-blue/40 bg-light-surface-container-low/50'
                }`}
              >
                <div className="flex items-start gap-gutter-sm">
                  <span
                    className={`material-symbols-outlined text-2xl mt-0.5 ${
                      enquiryDeliveryResult?.emailSent ? 'text-emerald-700' : 'text-brand-orange'
                    }`}
                    aria-hidden="true"
                  >
                    {enquiryDeliveryResult?.emailSent ? 'check_circle' : 'mark_email_read'}
                  </span>
                  <div>
                    <h4 className="font-headline text-headline-sm text-text-heading">
                      {enquiryDeliveryResult?.emailSent
                        ? 'Enquiry Sent Directly to Group2Africa'
                        : 'Enquiry Validated & Logged'}
                      {enquiryDeliveryResult?.reference
                        ? ` (${enquiryDeliveryResult.reference})`
                        : ''}
                    </h4>
                    <p className="font-body text-body-sm text-text-muted mt-1">
                      {enquiryDeliveryResult?.message ??
                        'Your enquiry summary is ready below.'}
                    </p>
                  </div>
                </div>

                <div className="p-gutter-md rounded-sm bg-surface-card border border-light-outline-variant/40 font-body text-body-sm text-text-heading space-y-1">
                  <p>
                    <strong>Traveller:</strong> {fullName} ({emailAddress} · {contactNumber})
                  </p>
                  <p>
                    <strong>Travelling From:</strong> {travellingFrom}
                  </p>
                  <p>
                    <strong>Primary Destination:</strong> {selectedDestination}
                    {customDestinationText ? ` (${customDestinationText})` : ''}
                  </p>
                  {computedCartSummaries.length > 0 && (
                    <>
                      <p>
                        <strong>Selected Itinerary Cart:</strong>{' '}
                        {computedCartSummaries
                          .map(
                            ({ entry, chosenNames }) =>
                              `${entry.cartLabel} [${entry.packageTier} Package${
                                chosenNames.length > 0 ? `: ${chosenNames.join(', ')}` : ''
                              }]`
                          )
                          .join(' | ')}
                      </p>
                      <p>
                        <strong>Combined Indicative Estimate:</strong>{' '}
                        {formatZar(combinedCartTotals.overallLow)} –{' '}
                        {formatZar(combinedCartTotals.overallHigh)}
                        {combinedCartTotals.hasTbc ? ' + Regional extensions TBC' : ''}
                      </p>
                    </>
                  )}
                  <p>
                    <strong>Travel Dates:</strong> {arrivalDate} to {departureDate}
                  </p>
                  <p>
                    <strong>Travellers:</strong> {adultsCount} Adult(s), {childrenCount} Child(ren)
                  </p>
                  <p>
                    <strong>Selected Experiences:</strong> {selectedExperiences.join(', ')}
                  </p>
                  <p>
                    <strong>International Flight Assistance:</strong> {flightAssistance}
                  </p>
                  {additionalInfo.trim() && (
                    <p>
                      <strong>Additional Notes:</strong> {additionalInfo}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-end gap-gutter-sm">
                  <button
                    type="button"
                    onClick={downloadTripRequestPdf}
                    className="inline-flex items-center gap-2 rounded-sm border border-light-outline-variant px-gutter-md py-2 font-label text-label-sm text-text-heading hover:bg-light-surface-container"
                  >
                    <span className="material-symbols-outlined text-base" aria-hidden="true">download</span>
                    Download PDF
                  </button>
                  <button
                    type="button"
                    onClick={() => setEnquirySubmitted(false)}
                    className="px-gutter-md py-2 rounded-sm border border-light-outline-variant text-text-heading font-label text-label-sm hover:bg-light-surface-container"
                  >
                    Edit Enquiry Details
                  </button>
                  {!enquiryDeliveryResult?.emailSent && (
                    <button
                      type="button"
                      onClick={openEnquiryInGmail}
                      className="inline-flex items-center gap-1.5 px-gutter-lg py-2 rounded-sm bg-brand-navy text-light-on-primary font-label text-label-sm hover:bg-brand-blue transition-colors"
                    >
                      <span className="material-symbols-outlined text-base" aria-hidden="true">
                        mail
                      </span>
                      Send via Gmail
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setEnquiryModalOpen(false)}
                    className="px-gutter-lg py-2 rounded-sm bg-brand-orange text-light-on-primary font-label text-label-sm hover:bg-light-secondary"
                  >
                    Return to Website
                  </button>
                </div>
              </div>
            ) : (
              <form
                id="modal-form"
                noValidate
                onSubmit={handleEnquirySubmit}
                className="space-y-gutter-md"
              >
                {/* Row 1: Full Name, Email Address, Contact Number */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
                  <div>
                    <label
                      htmlFor="enq-fullname"
                      className="block font-label text-label-sm text-text-heading mb-1"
                    >
                      1. Full Name *
                    </label>
                    <input
                      id="enq-fullname"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full rounded-sm border border-light-outline-variant px-gutter-sm py-2 font-body text-body-sm text-text-heading"
                    />
                    {formErrors.fullName && (
                      <p className="text-light-error font-body text-body-sm mt-0.5">
                        {formErrors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enq-email"
                      className="block font-label text-label-sm text-text-heading mb-1"
                    >
                      2. Email Address *
                    </label>
                    <input
                      id="enq-email"
                      type="email"
                      required
                      value={emailAddress}
                      onChange={(e) => setEmailAddress(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full rounded-sm border border-light-outline-variant px-gutter-sm py-2 font-body text-body-sm text-text-heading"
                    />
                    {formErrors.emailAddress && (
                      <p className="text-light-error font-body text-body-sm mt-0.5">
                        {formErrors.emailAddress}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enq-phone"
                      className="block font-label text-label-sm text-text-heading mb-1"
                    >
                      3. Contact Number (with Country Code) *
                    </label>
                    <input
                      id="enq-phone"
                      type="tel"
                      required
                      value={contactNumber}
                      onChange={(e) => setContactNumber(e.target.value)}
                      placeholder="+27 / +55 / +351 / +244 ..."
                      className="w-full rounded-sm border border-light-outline-variant px-gutter-sm py-2 font-body text-body-sm text-text-heading"
                    />
                    {formErrors.contactNumber && (
                      <p className="text-light-error font-body text-body-sm mt-0.5">
                        {formErrors.contactNumber}
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 2: Travelling From & Destination */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                  <div>
                    <label
                      htmlFor="enq-from"
                      className="block font-label text-label-sm text-text-heading mb-1"
                    >
                      4. Travelling From *
                    </label>
                    <input
                      id="enq-from"
                      type="text"
                      required
                      value={travellingFrom}
                      onChange={(e) => setTravellingFrom(e.target.value)}
                      placeholder="Departure city or country (e.g. São Paulo, Luanda, Lisbon)"
                      className="w-full rounded-sm border border-light-outline-variant px-gutter-sm py-2 font-body text-body-sm text-text-heading"
                    />
                    {formErrors.travellingFrom && (
                      <p className="text-light-error font-body text-body-sm mt-0.5">
                        {formErrors.travellingFrom}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enq-destination"
                      className="block font-label text-label-sm text-text-heading mb-1"
                    >
                      5. Destination *
                    </label>
                    <select
                      id="enq-destination"
                      value={selectedDestination}
                      onChange={(e) => setSelectedDestination(e.target.value)}
                      className="w-full rounded-sm border border-light-outline-variant px-gutter-sm py-2 font-body text-body-sm text-text-heading"
                    >
                      {ENQUIRY_DESTINATION_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {(selectedDestination === 'Other South African Destination' ||
                      selectedDestination === 'Other African Destination') && (
                      <input
                        type="text"
                        value={customDestinationText}
                        onChange={(e) => setCustomDestinationText(e.target.value)}
                        placeholder="Specify your preferred destination"
                        className="mt-1.5 w-full rounded-sm border border-light-outline-variant px-gutter-sm py-1.5 font-body text-body-sm text-text-heading"
                      />
                    )}
                    {formErrors.selectedDestination && (
                      <p className="text-light-error font-body text-body-sm mt-0.5">
                        {formErrors.selectedDestination}
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 3: Arrival Date, Departure Date, Number of Travellers (Adults & Children) */}
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-gutter-sm">
                  <div>
                    <label
                      htmlFor="enq-arrival"
                      className="block font-label text-label-sm text-text-heading mb-1"
                    >
                      6. Arrival Date *
                    </label>
                    <input
                      id="enq-arrival"
                      type="date"
                      required
                      value={arrivalDate}
                      onChange={(e) => setArrivalDate(e.target.value)}
                      className="w-full rounded-sm border border-light-outline-variant px-gutter-sm py-2 font-body text-body-sm text-text-heading"
                    />
                    {formErrors.arrivalDate && (
                      <p className="text-light-error font-body text-body-sm mt-0.5">
                        {formErrors.arrivalDate}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enq-departure"
                      className="block font-label text-label-sm text-text-heading mb-1"
                    >
                      7. Departure Date *
                    </label>
                    <input
                      id="enq-departure"
                      type="date"
                      required
                      value={departureDate}
                      onChange={(e) => setDepartureDate(e.target.value)}
                      className="w-full rounded-sm border border-light-outline-variant px-gutter-sm py-2 font-body text-body-sm text-text-heading"
                    />
                    {formErrors.departureDate && (
                      <p className="text-light-error font-body text-body-sm mt-0.5">
                        {formErrors.departureDate}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enq-adults"
                      className="block font-label text-label-sm text-text-heading mb-1"
                    >
                      8a. Adults *
                    </label>
                    <input
                      id="enq-adults"
                      type="number"
                      min="1"
                      max="50"
                      required
                      value={adultsCount}
                      onChange={(e) => handleEnquiryAdultsInput(e.target.value)}
                      className="w-full rounded-sm border border-light-outline-variant px-gutter-sm py-2 font-body text-body-sm text-text-heading"
                    />
                    {formErrors.adultsCount && (
                      <p className="text-light-error font-body text-body-sm mt-0.5">
                        {formErrors.adultsCount}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enq-children"
                      className="block font-label text-label-sm text-text-heading mb-1"
                    >
                      8b. Children
                    </label>
                    <input
                      id="enq-children"
                      type="number"
                      min="0"
                      max="30"
                      value={childrenCount}
                      onChange={(e) => handleEnquiryChildrenInput(e.target.value)}
                      className="w-full rounded-sm border border-light-outline-variant px-gutter-sm py-2 font-body text-body-sm text-text-heading"
                    />
                  </div>
                </div>

                {/* Row 4: 9. What Would You Like to Experience? (Multi-Select) */}
                <div>
                  <span className="block font-label text-label-sm text-text-heading mb-1.5">
                    9. What Would You Like to Experience? (Select all that apply) *
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 p-gutter-sm rounded-sm border border-light-outline-variant/60 bg-light-surface-container-low/30">
                    {ENQUIRY_EXPERIENCE_OPTIONS.map((option) => {
                      const checked = selectedExperiences.includes(option);
                      return (
                        <label
                          key={option}
                          className="flex items-center gap-2 font-body text-body-sm text-text-heading cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleExperienceSelection(option)}
                            className="rounded-sm border-light-outline text-brand-orange focus:ring-brand-orange"
                          />
                          <span>{option}</span>
                        </label>
                      );
                    })}
                  </div>
                  {formErrors.selectedExperiences && (
                    <p className="text-light-error font-body text-body-sm mt-0.5">
                      {formErrors.selectedExperiences}
                    </p>
                  )}
                </div>

                {/* Row 5: 10. Flight Assistance */}
                <div>
                  <span className="block font-label text-label-sm text-text-heading mb-1">
                    10. Flight Assistance — Would you like assistance arranging international
                    flights?
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {FLIGHT_ASSISTANCE_OPTIONS.map((opt) => (
                      <label
                        key={opt}
                        className={`flex items-center gap-2 p-2 rounded-sm border cursor-pointer font-body text-body-sm ${
                          flightAssistance === opt
                            ? 'border-brand-orange bg-brand-orange/5 text-text-heading'
                            : 'border-light-outline-variant text-text-muted'
                        }`}
                      >
                        <input
                          type="radio"
                          name="flightAssistance"
                          value={opt}
                          checked={flightAssistance === opt}
                          onChange={() => setFlightAssistance(opt)}
                          className="text-brand-orange focus:ring-brand-orange"
                        />
                        <span>{opt}</span>
                      </label>
                    ))}
                  </div>
                  <p className="font-body text-[11px] text-text-muted mt-1">
                    Note: This records your enquiry preference for our travel consultants. This
                    website does not search live airline fares or issue flight tickets directly.
                  </p>
                </div>

                {/* Row 6: 11. Additional Information */}
                <div>
                  <label
                    htmlFor="enq-notes"
                    className="block font-label text-label-sm text-text-heading mb-1"
                  >
                    11. Additional Information
                  </label>
                  <textarea
                    id="enq-notes"
                    rows={3}
                    value={additionalInfo}
                    onChange={(e) => setAdditionalInfo(e.target.value)}
                    placeholder="Share any specific attractions, preferred African countries, accommodation preferences, celebration details, language preferences or special requests..."
                    className="w-full rounded-sm border border-light-outline-variant px-gutter-sm py-2 font-body text-body-sm text-text-heading"
                  />
                </div>

                {/* Submit Button */}
                <div className="pt-gutter-xs flex flex-wrap items-center justify-end gap-gutter-sm">
                  <button
                    type="button"
                    onClick={downloadTripRequestPdf}
                    className="inline-flex items-center gap-2 rounded-sm border border-light-outline-variant px-gutter-md py-2.5 font-label text-label-sm text-text-heading hover:bg-light-surface-container"
                  >
                    <span className="material-symbols-outlined text-base" aria-hidden="true">download</span>
                    Download PDF
                  </button>
                  <button
                    type="button"
                    onClick={() => setEnquiryModalOpen(false)}
                    className="px-gutter-md py-2.5 rounded-sm border border-light-outline-variant text-text-heading font-label text-label-sm hover:bg-light-surface-container"
                  >
                    Continue Browsing
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmittingEnquiry}
                    className="px-gutter-xl py-2.5 rounded-sm bg-brand-orange text-light-on-primary font-label text-label-lg hover:bg-light-secondary transition-colors duration-state-change shadow-sm disabled:opacity-60"
                  >
                    <span data-design-text-token="label-lg">
                      {isSubmittingEnquiry ? 'Sending Enquiry...' : 'Submit Enquiry'}
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* =========================================================
           POPULAR TOURS PHOTO GALLERY MODAL (#tour-gallery-modal)
           Refined editorial photography viewer with balanced 4:3 frame,
           tailored focal-point positioning, square thumbnail grid, and
           clean caption/attribution strip beneath each photograph.
           ========================================================= */}
      {galleryTour && (
        <div
          id="tour-gallery-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="tour-gallery-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setGalleryTour(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-dark-surface/85 p-3 sm:p-gutter-md backdrop-blur-xs"
        >
          <div className="relative my-3 max-h-[94dvh] w-full max-w-[780px] overflow-y-auto overscroll-contain rounded-sm bg-surface-card shadow-2xl">
            {(() => {
              const tourActivities = getActivitiesByIds(galleryTour.activityIds);
              const slides =
                tourActivities.length > 0
                  ? tourActivities.map((act) => ({
                      src: act.image,
                      alt: act.alt,
                      objectPosition: act.imagePosition ?? '50% 50%',
                      title: act.name,
                      caption: act.description,
                      duration: act.duration,
                      photographer: act.photographer,
                      photographerUrl: act.photographerUrl,
                      pexelsUrl: act.pexelsUrl,
                    }))
                  : galleryTour.images.map((img, idx) => ({
                      src: img.src,
                      alt: img.alt,
                      objectPosition: img.objectPosition ?? '50% 50%',
                      title: `${galleryTour.title} — Highlight ${idx + 1}`,
                      caption: galleryTour.modalDescription,
                      duration: undefined,
                      photographer: undefined,
                      photographerUrl: undefined,
                      pexelsUrl: undefined,
                    }));
              const safeIndex = gallerySlideIndex % slides.length;
              const currentSlide = slides[safeIndex];

              return (
                <div>
                  {/* Editorial Gallery Header */}
                  <div className="flex items-center justify-between gap-4 border-b border-light-outline-variant/30 px-4 py-3.5 sm:px-6">
                    <div className="min-w-0">
                      <p className="font-label text-label-sm text-brand-orange truncate">
                        {galleryTour.locationLabel} · Photo {safeIndex + 1} of {slides.length}
                      </p>
                      <h2
                        id="tour-gallery-title"
                        className="mt-0.5 font-headline text-headline-md text-text-heading truncate"
                      >
                        {galleryTour.title}
                      </h2>
                    </div>
                    <button
                      type="button"
                      aria-label="Close tour gallery"
                      onClick={() => setGalleryTour(null)}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-light-outline-variant/50 text-text-heading hover:border-brand-orange hover:bg-brand-orange hover:text-white transition-colors"
                    >
                      <span className="material-symbols-outlined text-xl" aria-hidden="true">
                        close
                      </span>
                    </button>
                  </div>

                  {/* Balanced 4:3 Editorial Photograph Stage */}
                  <div className="bg-[#0E1621] px-0 sm:px-6 sm:pt-5">
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-dark-surface sm:rounded-xs">
                      {slides.map((slide, idx) => (
                        <div
                          key={slide.title}
                          className={`absolute inset-0 transition-all duration-500 ease-out ${
                            idx === safeIndex
                              ? 'opacity-100 scale-100 z-10'
                              : 'opacity-0 scale-[1.03] pointer-events-none z-0'
                          }`}
                        >
                          <img
                            src={slide.src}
                            alt={slide.alt}
                            referrerPolicy="no-referrer"
                            style={{ objectPosition: slide.objectPosition }}
                            className="h-full w-full object-cover"
                          />
                        </div>
                      ))}

                      {/* Previous / Next Controls */}
                      <button
                        type="button"
                        aria-label="Previous photo"
                        onClick={() =>
                          setGallerySlideIndex((prev) => (prev - 1 + slides.length) % slides.length)
                        }
                        className="absolute left-3 top-1/2 z-20 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-dark-surface/70 text-white shadow-sm hover:bg-brand-orange transition-colors"
                      >
                        <span className="material-symbols-outlined" aria-hidden="true">
                          chevron_left
                        </span>
                      </button>
                      <button
                        type="button"
                        aria-label="Next photo"
                        onClick={() => setGallerySlideIndex((prev) => (prev + 1) % slides.length)}
                        className="absolute right-3 top-1/2 z-20 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-dark-surface/70 text-white shadow-sm hover:bg-brand-orange transition-colors"
                      >
                        <span className="material-symbols-outlined" aria-hidden="true">
                          chevron_right
                        </span>
                      </button>
                    </div>

                    {/* Clean Editorial Caption Below Photo */}
                    <div className="px-4 py-4 sm:px-0 text-white">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-headline text-headline-sm text-white">
                          {currentSlide.title}
                        </h3>
                        {currentSlide.duration && (
                          <span className="font-label text-label-sm text-dark-secondary">
                            {currentSlide.duration}
                          </span>
                        )}
                      </div>
                      <p className="mt-1.5 font-body text-body-sm leading-relaxed text-white/85">
                        {currentSlide.caption}
                      </p>
                      {currentSlide.photographer && (
                        <p className="mt-2 font-body text-[11px] text-white/60">
                          Photo by{' '}
                          <a
                            href={currentSlide.photographerUrl ?? 'https://www.pexels.com'}
                            target="_blank"
                            rel="noreferrer"
                            className="underline underline-offset-2 hover:text-white"
                          >
                            {currentSlide.photographer}
                          </a>{' '}
                          on{' '}
                          <a
                            href={currentSlide.pexelsUrl ?? 'https://www.pexels.com'}
                            target="_blank"
                            rel="noreferrer"
                            className="underline underline-offset-2 hover:text-white"
                          >
                            Pexels
                          </a>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Consistent Square Thumbnail Strip & Actions */}
                  <div className="p-4 sm:px-6 sm:py-5">
                    <div
                      className="flex gap-2 overflow-x-auto pb-2"
                      role="tablist"
                      aria-label={`${galleryTour.title} photo thumbnails`}
                    >
                      {slides.map((slide, idx) => (
                        <button
                          key={slide.title}
                          type="button"
                          role="tab"
                          aria-selected={idx === safeIndex}
                          aria-label={`View photo ${idx + 1}: ${slide.title}`}
                          onClick={() => setGallerySlideIndex(idx)}
                          className={`group relative h-16 w-16 sm:h-[72px] sm:w-[72px] shrink-0 overflow-hidden rounded-xs border-2 transition-all ${
                            idx === safeIndex
                              ? 'border-brand-orange ring-1 ring-brand-orange/40 opacity-100'
                              : 'border-transparent opacity-60 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={slide.src}
                            alt={slide.alt}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            style={{ objectPosition: slide.objectPosition }}
                            className="h-full w-full object-cover"
                          />
                        </button>
                      ))}
                    </div>

                    <div className="mt-4 flex flex-col gap-3 border-t border-light-outline-variant/30 pt-4 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="font-headline text-headline-sm text-text-heading">
                          {getCartJourneyLabel(galleryTour)}
                        </p>
                        <p className="font-body text-body-sm text-text-muted">
                          Select Bronze, Silver, or Gold and tailor your stops for this journey.
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => setGalleryTour(null)}
                          className="rounded-sm border border-light-outline-variant px-4 py-2.5 font-label text-label-sm text-text-heading hover:bg-light-surface-container"
                        >
                          Close
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const tourToOpen = galleryTour;
                            setGalleryTour(null);
                            handleOpenTour(tourToOpen, 'package');
                          }}
                          className="inline-flex items-center gap-2 rounded-sm bg-brand-orange px-5 py-2.5 font-label text-label-sm text-white hover:bg-light-secondary transition-colors whitespace-nowrap"
                        >
                          <span>Select Package &amp; Plan Tour</span>
                          <span className="material-symbols-outlined text-base" aria-hidden="true">
                            arrow_forward
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* Right-edge floating itinerary control. The estimate is hidden until the visitor opens it. */}
      {computedCartSummaries.length > 0 &&
        !activeModalItem &&
        !enquiryModalOpen &&
        !galleryTour &&
        !activeDestinationDetails &&
        !activePackageTier && (
          <div className="fixed right-3 top-1/2 z-40 -translate-y-1/2 sm:right-5">
            {itineraryDrawerOpen && (
              <aside
                id="itinerary-drawer"
                className="absolute right-[4.25rem] top-1/2 max-h-[72vh] w-[min(78vw,360px)] -translate-y-1/2 overflow-y-auto rounded-lg border border-white/25 bg-[#111C2A]/95 p-4 text-white shadow-2xl backdrop-blur-md"
                aria-label="Your itinerary"
              >
                <div className="flex items-start justify-between gap-3 border-b border-white/15 pb-3">
                  <div>
                    <p className="font-label text-label-sm uppercase tracking-wide text-[#FFB599]">Your saved plans</p>
                    <h3 className="mt-1 font-headline text-headline-sm text-white">
                      Itinerary ({computedCartSummaries.length})
                    </h3>
                  </div>
                  <button
                    type="button"
                    aria-label="Close itinerary"
                    onClick={() => setItineraryDrawerOpen(false)}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white/75 hover:bg-white/10 hover:text-white"
                  >
                    <span className="material-symbols-outlined" aria-hidden="true">close</span>
                  </button>
                </div>
                <div className="mt-3 space-y-3">
                  {computedCartSummaries.map(({ entry, estimate }) => (
                    <div key={entry.itemId} className="rounded-md border border-white/15 bg-white/5 p-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="font-headline text-sm text-white">{entry.cartLabel}</p>
                          <p className="mt-0.5 font-label text-[11px] text-[#FFB599]">
                            {entry.packageTier} package · {entry.activityIds.length} selected
                          </p>
                        </div>
                        <span className="shrink-0 font-label text-[11px] text-white/85">
                          {formatEstimateRange(estimate.overallRange)}
                        </span>
                      </div>
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setItineraryDrawerOpen(false);
                            handleEditPackageSelection(entry.itemId);
                          }}
                          className="font-label text-[11px] text-white/80 underline underline-offset-2 hover:text-white"
                        >
                          Edit journey
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRemoveCartJourney(entry.itemId)}
                          className="font-label text-[11px] text-white/55 hover:text-[#FFB599]"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 border-t border-white/15 pt-3">
                  <p className="font-label text-[11px] text-white/70">Combined indicative estimate</p>
                  <p className="mt-1 font-headline text-headline-sm tabular-nums text-[#FFB599]">
                    {formatZar(combinedCartTotals.overallLow)} – {formatZar(combinedCartTotals.overallHigh)}
                  </p>
                  {combinedCartTotals.hasTbc && (
                    <p className="mt-1 font-body text-[11px] text-white/55">Some regional activities are subject to a tailored quotation.</p>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setItineraryDrawerOpen(false);
                      openTripEnquiry();
                    }}
                    className="mt-3 w-full rounded-sm bg-brand-orange px-4 py-2.5 font-label text-label-sm text-white transition-colors hover:bg-light-secondary"
                  >
                    Review &amp; Enquire
                  </button>
                </div>
              </aside>
            )}
            <button
              type="button"
              aria-label={itineraryDrawerOpen ? "Close itinerary" : "Open itinerary"}
              aria-expanded={itineraryDrawerOpen}
              aria-controls="itinerary-drawer"
              onClick={() => setItineraryDrawerOpen((open) => !open)}
              className="itinerary-cart-pulse flex h-14 w-14 flex-col items-center justify-center rounded-full border border-white/35 bg-[#10243B] text-white shadow-2xl ring-1 ring-white/20 transition-transform hover:scale-105 sm:h-16 sm:w-16"
            >
              <span className="material-symbols-outlined text-xl text-[#FFB599]" aria-hidden="true">luggage</span>
              <span className="mt-0.5 font-label text-[9px] leading-none">Itinerary</span>
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-orange px-1 font-label text-[10px] text-white shadow">
                {computedCartSummaries.length}
              </span>
            </button>
          </div>
        )}
      <GmailWorkspaceModal
        isOpen={gmailModalOpen}
        onClose={() => setGmailModalOpen(false)}
        user={gmailUser}
        accessToken={gmailToken}
        needsAuth={needsGmailAuth}
        isLoggingIn={isGmailLoggingIn}
        authError={gmailAuthError}
        onSignIn={handleGmailSignIn}
        onSignOut={handleGmailSignOut}
        onTokenExpired={handleGmailTokenExpired}
        initialDraft={gmailInitialDraft}
      />
    </>
  );
}
