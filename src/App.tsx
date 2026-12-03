/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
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
import {
  GROUP2AFRICA_CONFIG,
  PRICING_DISCLAIMER,
  formatZar,
  type CategoryId,
  type PackageId,
} from './config/pricingConfig';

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
  'Wedding & Honeymoon',
  'Cultural Experiences',
  'Corporate or Group Travel',
  'Other',
];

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


const getPricingCategoryId = (itemId: string): CategoryId => {
  if (/(peninsula|adventure|beach)/i.test(itemId)) return 'peninsula';
  if (/(winelands|wine|honeymoon|gastronomy)/i.test(itemId)) return 'winelands';
  if (/(safari|wildlife|rest-of-africa)/i.test(itemId)) return 'safari';
  return 'city';
};

const getActivityVisual = (activity: PricingActivity) => {
  const visuals: Record<string, { src: string; alt: string }> = {
    'table-mountain': { src: IMAGES.localTableMountain, alt: 'Table Mountain above Cape Town' },
    'bo-kaap': { src: IMAGES.localBoKaapHouses, alt: 'Colourful Bo-Kaap heritage houses' },
    'greenmarket-square': { src: IMAGES.localBoKaapHouses, alt: 'Historic Cape Town streets and local market area' },
    'companys-garden': { src: IMAGES.localTableMountain, alt: 'Historic central Cape Town and Table Mountain' },
    'va-waterfront': { src: IMAGES.campsBay, alt: 'Cape Town Atlantic coastline' },
    'robben-island': { src: IMAGES.boKaap, alt: 'Cape Town harbour and Robben Island touring area' },
    'castle-good-hope': { src: IMAGES.localBoKaapHouses, alt: 'Cape Town heritage architecture' },
    'district-six': { src: IMAGES.localBoKaapHouses, alt: 'Cape Town heritage neighbourhood' },
    kirstenbosch: { src: IMAGES.mountainAdventure, alt: 'Cape Town mountain and botanical landscape' },
    'camps-bay': { src: IMAGES.localCampsBay, alt: 'Camps Bay beach and Twelve Apostles' },
    'clifton-beaches': { src: IMAGES.localCampsBay, alt: 'Clifton and Atlantic Seaboard beaches' },
    'hout-bay': { src: IMAGES.localCapePointCoastalRoad, alt: 'Hout Bay and Cape Peninsula coastline' },
    'seal-island': { src: IMAGES.localCapePointCoastalRoad, alt: 'Cape Peninsula ocean coastline' },
    'chapmans-peak': { src: IMAGES.localCapePointCoastalRoad, alt: 'Chapman’s Peak scenic coastal drive' },
    noordhoek: { src: IMAGES.localCapePointCoastalRoad, alt: 'Noordhoek coastal landscape' },
    'cape-point': { src: IMAGES.localCapePointCoastalRoad, alt: 'Cape Point cliffs and coastline' },
    'cape-of-good-hope': { src: IMAGES.localCapePointCoastalRoad, alt: 'Cape of Good Hope coastline' },
    'flying-dutchman': { src: IMAGES.localCapePointCoastalRoad, alt: 'Cape Point lighthouse and cliffs' },
    'boulders-beach': { src: IMAGES.localBouldersBeach, alt: 'African penguins at Boulders Beach' },
    'simons-town': { src: IMAGES.localBouldersBeach, alt: 'Simon’s Town and False Bay coast' },
    muizenberg: { src: IMAGES.localCampsBay, alt: 'Cape coastline and beach scenery' },
    stellenbosch: { src: IMAGES.capeWinelands, alt: 'Stellenbosch vineyards and mountain scenery' },
    franschhoek: { src: IMAGES.franschhoekTram, alt: 'Franschhoek Wine Tram and vineyards' },
    paarl: { src: IMAGES.romanticWinelands, alt: 'Paarl valley and Winelands scenery' },
    'wine-tasting': { src: IMAGES.culinaryGastronomy, alt: 'Cape Winelands food and wine experience' },
    'cellar-tours': { src: IMAGES.franschhoekTram, alt: 'Winelands wine estate and cellar experience' },
    'wine-food-pairing': { src: IMAGES.culinaryGastronomy, alt: 'Cape Winelands food pairing experience' },
    'vineyard-lunch': { src: IMAGES.culinaryGastronomy, alt: 'Vineyard dining experience' },
    'franschhoek-wine-tram': { src: IMAGES.franschhoekTram, alt: 'Franschhoek Wine Tram' },
    'historical-stellenbosch': { src: IMAGES.capeWinelands, alt: 'Historic Stellenbosch and surrounding vineyards' },
    'local-markets': { src: IMAGES.culinaryGastronomy, alt: 'Local food and craft market experience' },
    'drakenstein-lion-park': { src: IMAGES.wildlifeSavanna, alt: 'Wildlife conservation experience' },
    'wildlife-sanctuaries': { src: IMAGES.wildlifeSavanna, alt: 'South African wildlife sanctuary' },
    'aquila-half-day': { src: IMAGES.aquilaSafari, alt: 'Aquila guided safari game drive' },
    'aquila-full-day': { src: IMAGES.aquilaSafari, alt: 'Aquila full-day safari experience' },
    'big-five-game-drive': { src: IMAGES.wildlifeSavanna, alt: 'Big Five wildlife safari' },
    'quad-bike-safari': { src: IMAGES.wildlifeSavanna, alt: 'Safari quad bike adventure' },
    'horseback-safari': { src: IMAGES.wildlifeSavanna, alt: 'Guided horseback safari' },
    'safari-lunch': { src: IMAGES.culinaryGastronomy, alt: 'Safari lodge dining experience' },
    'overnight-safari': { src: IMAGES.aquilaSafari, alt: 'South African safari lodge and game drive' },
    'private-safari-transfers': { src: IMAGES.localHeroCapeTown, alt: 'Private road transfer through South Africa' },
  };
  return visuals[activity.id] ?? {
    src: activity.categoryId === 'winelands' ? IMAGES.capeWinelands
      : activity.categoryId === 'peninsula' ? IMAGES.localCapePointCoastalRoad
      : activity.categoryId === 'safari' ? IMAGES.aquilaSafari : IMAGES.localHeroCapeTown,
    alt: activity.name,
  };
};

const makeEstimateRange = (amount: number) => {
  const variance = GROUP2AFRICA_CONFIG.estimateVariancePercent;
  return {
    low: Math.max(0, Math.floor((amount * (1 - variance)) / 10) * 10),
    high: Math.ceil((amount * (1 + variance)) / 10) * 10,
  };
};

const calculateExperienceEstimate = (
  activities: PricingActivity[], selectedIds: string[], packageId: PackageId,
  adults: number, children: number,
) => {
  const pkg = GROUP2AFRICA_CONFIG.packages[packageId];
  const selected = activities.filter((activity) => selectedIds.includes(activity.id));
  const routeExtension = Math.max(0, selected.length - 1) * GROUP2AFRICA_CONFIG.additionalStopCharge;
  const transport = GROUP2AFRICA_CONFIG.transportBaseCharge + routeExtension;
  const packageFee = adults * pkg.packageFeeAdult + children * pkg.packageFeeChild;
  let includedActivityCosts = 0;
  let additionalServiceCosts = 0;
  let customerPayableCosts = 0;

  selected.forEach((activity) => {
    if (activity.pricingType === 'free_sightseeing') return;
    const amount = adults * activity.adultPrice + children * activity.childPrice;
    if (packageId === 'bronze') customerPayableCosts += amount;
    else if (packageId === 'gold' && activity.pricingType !== 'specialist_addon') includedActivityCosts += amount;
    else if (packageId === 'silver' && activity.pricingType === 'standard_entrance') includedActivityCosts += amount;
    else additionalServiceCosts += amount;
  });

  const serviceTotal = transport + packageFee + includedActivityCosts + additionalServiceCosts;
  const overallTotal = serviceTotal + customerPayableCosts;
  return {
    selectedCount: selected.length,
    transport,
    packageFee,
    includedActivityCosts,
    additionalServiceCosts,
    customerPayableCosts,
    serviceRange: makeEstimateRange(serviceTotal),
    venueRange: makeEstimateRange(customerPayableCosts),
    overallRange: makeEstimateRange(overallTotal),
  };
};

const formatEstimateRange = (range: { low: number; high: number }) =>
  `${formatZar(range.low)} – ${formatZar(range.high)}`;

const getActivityPricingLabel = (activity: PricingActivity, packageId: PackageId) => {
  if (activity.pricingType === 'free_sightseeing') return 'No admission fee recorded';
  if (packageId === 'bronze') return 'Paid directly at the attraction';
  if (packageId === 'gold' && activity.pricingType !== 'specialist_addon') return 'Included in the Gold estimate';
  if (packageId === 'silver' && activity.pricingType === 'standard_entrance') return 'Standard admission included in Silver';
  return 'Additional activity cost in the estimate';
};

type PricingActivity = {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  pricingType: string;
  adultPrice: number;
  childPrice: number;
  duration?: string;
  availabilityNote?: string;
  ageRestriction?: string;
};

type PricingCategory = {
  id: CategoryId;
  title: string;
  subtitle: string;
  icon: string;
  activities: PricingActivity[];
};

interface ConfirmedPackageSelection {
  itemId: string;
  title: string;
  categoryLabel: string;
  destination: string;
  experienceCategory: string;
  attractions: string[];
  activityIds: string[];
  adults: number;
  children: number;
  estimateLow: number;
  estimateHigh: number;
  packageTier: PackageTier;
}

export default function App() {
  // Navigation & mobile drawer state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroIntroVisible, setHeroIntroVisible] = useState(true);
  const [activePackageTier, setActivePackageTier] = useState<PackageTier | null>(null);

  // Search bar state
  const [searchTravellingFrom, setSearchTravellingFrom] = useState('');
  const [searchArrivalDate, setSearchArrivalDate] = useState('');
  const [searchDepartureDate, setSearchDepartureDate] = useState('');
  const [searchTravelInterest, setSearchTravelInterest] = useState('');

  // Unified Two-Column Details & Package Selection Modal State
  const [activeModalItem, setActiveModalItem] = useState<UnifiedModalItem | null>(null);
  const [selectionStage, setSelectionStage] = useState<'package' | 'attractions'>('package');
  const [selectedActivityIds, setSelectedActivityIds] = useState<string[]>([]);
  const [activeActivityId, setActiveActivityId] = useState<string | null>(null);
  const [modalSelectedPackage, setModalSelectedPackage] = useState<PackageTier | null>(null);
  const [modalValidationMessage, setModalValidationMessage] = useState<string | null>(null);
  const [modalAdults, setModalAdults] = useState(2);
  const [modalChildren, setModalChildren] = useState(0);

  // Per-item memory so reopening a modal preserves the visitor's attraction & package selections
  const [savedSelectionsById, setSavedSelectionsById] = useState<
    Record<string, { activityIds: string[]; packageTier: PackageTier | null; adults: number; children: number }>
  >({});

  // Confirmed selection carried into the Trip Enquiry Modal
  const [confirmedSelection, setConfirmedSelection] =
    useState<ConfirmedPackageSelection | null>(null);

  // Main Trip Enquiry Modal State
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

  // Form validation & prototype submission state
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [enquirySubmitted, setEnquirySubmitted] = useState(false);
  const activePackage = PACKAGE_OPTIONS.find((pkg) => pkg.tier === activePackageTier) ?? null;
  const activeCategory = (activeModalItem
    ? GROUP2AFRICA_CONFIG.categories.find((category) => category.id === getPricingCategoryId(activeModalItem.id))
    : undefined) as PricingCategory | undefined;
  const activeActivity = activeCategory?.activities.find((activity) => activity.id === activeActivityId);
  const selectedActivityDetails = activeCategory?.activities.filter((activity) => selectedActivityIds.includes(activity.id)) ?? [];
  const liveEstimate = activeCategory && modalSelectedPackage
    ? calculateExperienceEstimate(activeCategory.activities, selectedActivityIds, modalSelectedPackage.toLowerCase() as PackageId, modalAdults, modalChildren)
    : null;

  // Close any open modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (enquiryModalOpen) {
          setEnquiryModalOpen(false);
        } else if (activeModalItem) {
          setActiveModalItem(null);
          setModalValidationMessage(null);
        } else if (activePackageTier) {
          setActivePackageTier(null);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [enquiryModalOpen, activeModalItem, activePackageTier]);

  // The introductory hero message dismisses as soon as the visitor scrolls.
  useEffect(() => {
    const dismissHeroIntro = () => {
      if (window.scrollY > 24) setHeroIntroVisible(false);
    };
    window.addEventListener('scroll', dismissHeroIntro, { passive: true });
    dismissHeroIntro();
    return () => window.removeEventListener('scroll', dismissHeroIntro);
  }, []);

  // Each destination/tour starts with package selection before attractions.
  const openUnifiedDetailsModal = (item: UnifiedModalItem) => {
    const existing = savedSelectionsById[item.id];
    const category = GROUP2AFRICA_CONFIG.categories.find((entry) => entry.id === getPricingCategoryId(item.id));
    setSelectedActivityIds(existing?.activityIds ?? []);
    setModalSelectedPackage(existing?.packageTier ?? null);
    setActiveActivityId(category?.activities[0]?.id ?? null);
    setModalAdults(existing?.adults ?? 2);
    setModalChildren(existing?.children ?? 0);
    setSelectionStage('package');
    setModalValidationMessage(null);
    setActiveModalItem(item);
  };

  // Helpers to convert each card type into UnifiedModalItem
  const handleOpenDestination = (dest: DestinationItem) => {
    openUnifiedDetailsModal({
      id: dest.id,
      title: dest.name,
      categoryLabel: 'Discover Our Destinations',
      description: dest.modalDescription,
      image: dest.image,
      alt: dest.alt,
      attractions: dest.attractions,
      enquiryDestinationValue: dest.enquiryDestinationValue,
      enquiryExperienceValue: dest.enquiryExperienceValue,
    });
  };

  const handleOpenTour = (tour: TourCategoryCard) => {
    openUnifiedDetailsModal({
      id: tour.id,
      title: tour.title,
      categoryLabel: 'Popular Tour & Package Selection',
      description: tour.modalDescription,
      image: tour.modalHeroImage,
      alt: tour.modalHeroAlt,
      attractions: tour.attractions,
      enquiryDestinationValue: tour.enquiryDestinationValue,
      enquiryExperienceValue: tour.enquiryExperienceValue,
    });
  };

  const handleOpenExperience = (exp: FeaturedExperienceCard) => {
    openUnifiedDetailsModal({
      id: exp.id,
      title: exp.title,
      categoryLabel: exp.categoryLabel,
      description: exp.modalDescription,
      image: exp.image,
      alt: exp.alt,
      attractions: exp.attractions,
      enquiryDestinationValue: exp.enquiryDestinationValue,
      enquiryExperienceValue: exp.enquiryExperienceValue,
    });
  };

  const handleOpenInspiration = (insp: InspirationCategoryItem) => {
    openUnifiedDetailsModal({
      id: insp.id,
      title: insp.title,
      categoryLabel: 'Trip Inspiration',
      description: insp.modalDescription,
      image: insp.image,
      alt: insp.alt,
      attractions: insp.attractions,
      enquiryDestinationValue: insp.enquiryDestinationValue,
      enquiryExperienceValue: insp.enquiryExperienceValue,
    });
  };

  const handleSelectModalPackage = (tier: PackageTier) => {
    setModalSelectedPackage(tier);
    setModalValidationMessage(null);
    if (activeModalItem) {
      setSavedSelectionsById((map) => ({
        ...map,
        [activeModalItem.id]: { activityIds: selectedActivityIds, packageTier: tier, adults: modalAdults, children: modalChildren },
      }));
    }
  };

  const handleContinueToAttractions = () => {
    if (!activeModalItem || !modalSelectedPackage || !activeCategory) {
      setModalValidationMessage('Please select a package before continuing.');
      return;
    }
    setSelectionStage('attractions');
    setActiveActivityId((current) =>
      current && activeCategory.activities.some((activity) => activity.id === current)
        ? current : activeCategory.activities[0]?.id ?? null
    );
    setModalValidationMessage(null);
  };

  const toggleSelectedActivity = (activity: PricingActivity) => {
    setSelectedActivityIds((current) => {
      const updated = current.includes(activity.id)
        ? current.filter((id) => id !== activity.id)
        : [...current, activity.id];
      if (activeModalItem) {
        setSavedSelectionsById((map) => ({
          ...map,
          [activeModalItem.id]: { activityIds: updated, packageTier: modalSelectedPackage, adults: modalAdults, children: modalChildren },
        }));
      }
      return updated;
    });
  };

  // Open the Main Trip Enquiry Modal (either directly from CTAs/Search or via "Continue With This Package")
  const openTripEnquiry = (options?: {
    fromSearchBar?: boolean;
    fromPackageModal?: ConfirmedPackageSelection;
  }) => {
    setEnquirySubmitted(false);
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

      // Synchronize experience category cleanly without keeping stale "City & Sightseeing"
      if (ENQUIRY_EXPERIENCE_OPTIONS.includes(sel.experienceCategory)) {
        setSelectedExperiences([sel.experienceCategory]);
      }
    }

    setActiveModalItem(null);
    setModalValidationMessage(null);
    setEnquiryModalOpen(true);
  };

  const handleContinueWithPackage = () => {
    if (!activeModalItem || !activeCategory || !modalSelectedPackage || !liveEstimate) return;
    const chosenActivities = activeCategory.activities.filter((activity) => selectedActivityIds.includes(activity.id));
    const selection: ConfirmedPackageSelection = {
      itemId: activeModalItem.id,
      title: activeModalItem.title,
      categoryLabel: activeModalItem.categoryLabel,
      destination: activeModalItem.enquiryDestinationValue,
      experienceCategory: activeModalItem.enquiryExperienceValue,
      attractions: chosenActivities.map((activity) => activity.name),
      activityIds: chosenActivities.map((activity) => activity.id),
      adults: modalAdults,
      children: modalChildren,
      estimateLow: liveEstimate.overallRange.low,
      estimateHigh: liveEstimate.overallRange.high,
      packageTier: modalSelectedPackage,
    };
    openTripEnquiry({ fromPackageModal: selection });
  };

  // Allow visitor to return from Enquiry Modal back to the Details & Package Modal to modify selections
  const handleEditPackageSelection = () => {
    if (!confirmedSelection) return;
    setEnquiryModalOpen(false);

    // Locate the matching item across tours, destinations, experiences, or inspiration
    const tourMatch = POPULAR_TOUR_CARDS.find((t) => t.id === confirmedSelection.itemId);
    if (tourMatch) {
      handleOpenTour(tourMatch);
      return;
    }
    const destMatch = DESTINATIONS.find((d) => d.id === confirmedSelection.itemId);
    if (destMatch) {
      handleOpenDestination(destMatch);
      return;
    }
    const expMatch = FEATURED_EXPERIENCES.find((e) => e.id === confirmedSelection.itemId);
    if (expMatch) {
      handleOpenExperience(expMatch);
      return;
    }
    const inspMatch = INSPIRATION_CATEGORIES.find((i) => i.id === confirmedSelection.itemId);
    if (inspMatch) {
      handleOpenInspiration(inspMatch);
    }
  };

  const handleRemoveConfirmedAttraction = (attractionToRemove: string) => {
    if (!confirmedSelection) return;
    const updatedAttractions = confirmedSelection.attractions.filter((name) => name !== attractionToRemove);
    const updatedActivityIds = confirmedSelection.activityIds.filter((id) => {
      const category = GROUP2AFRICA_CONFIG.categories.find((entry) => entry.activities.some((activity) => activity.id === id));
      return category?.activities.find((activity) => activity.id === id)?.name !== attractionToRemove;
    });
    const category = GROUP2AFRICA_CONFIG.categories.find((entry) => entry.id === getPricingCategoryId(confirmedSelection.itemId));
    const estimate = category
      ? calculateExperienceEstimate(category.activities, updatedActivityIds, confirmedSelection.packageTier.toLowerCase() as PackageId, confirmedSelection.adults, confirmedSelection.children)
      : null;
    setConfirmedSelection({
      ...confirmedSelection,
      attractions: updatedAttractions,
      activityIds: updatedActivityIds,
      estimateLow: estimate?.overallRange.low ?? confirmedSelection.estimateLow,
      estimateHigh: estimate?.overallRange.high ?? confirmedSelection.estimateHigh,
    });
    setSavedSelectionsById((map) => ({
      ...map,
      [confirmedSelection.itemId]: { activityIds: updatedActivityIds, packageTier: confirmedSelection.packageTier, adults: confirmedSelection.adults, children: confirmedSelection.children },
    }));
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

  // Validate and handle Enquiry form submission
  const handleEnquirySubmit = (e: React.FormEvent) => {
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
    setEnquirySubmitted(true);
  };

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
          {/* Full-bleed Pexels video hero. The local Cape Town image remains the poster fallback. */}
          <video
            className="absolute inset-0 h-full w-full object-cover object-center"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={IMAGES.localHeroCapeTown}
            aria-hidden="true"
          >
            <source src="https://www.pexels.com/download/video/5214219/" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-dark-surface/75 via-dark-surface/45 to-dark-surface/65"></div>

          {/* Top Navigation Bar */}
          <header className="relative z-20 w-full max-w-6xl mx-auto px-gutter-md md:px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md">
            {/* Brand Logo — Outline icon without circular background */}
            <a href="#home" className="flex items-center gap-gutter-sm shrink-0">
              <span
                className="material-symbols-outlined text-2xl text-dark-secondary"
                aria-hidden="true"
              >
                explore
              </span>
              <div className="flex flex-col">
                <span className="font-headline text-headline-sm md:text-headline-md tracking-tight leading-none">
                  <span className="text-dark-secondary" data-design-text-token="headline-md">
                    G2A
                  </span>{' '}
                  <span className="text-surface-card" data-design-text-token="headline-md">
                    TOURS &amp; SAFARIS
                  </span>
                </span>
                <span className="font-label text-[11px] tracking-wide text-surface-card/85 mt-0.5">
                  A Division of G2A GROUP
                </span>
              </div>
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
                href="/about.html"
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

            {/* Header Action Buttons */}
            <div className="hidden md:flex items-center gap-gutter-sm shrink-0">
              <a
                href="#popular-tours"
                data-component-id="button-secondary-navy"
                data-component-type="button"
                data-component-variant="secondary"
                className="px-gutter-md py-2 rounded-sm bg-brand-navy text-light-on-primary font-label text-label-sm hover:bg-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap"
              >
                <span data-design-text-token="label-sm">Explore Tours</span>
              </a>
              <button
                type="button"
                onClick={() => openTripEnquiry()}
                data-component-id="button-nav-cta"
                data-component-type="button"
                data-component-variant="primary"
                className="px-gutter-md py-2 rounded-sm bg-brand-orange text-light-on-primary font-label text-label-sm hover:bg-light-secondary transition-colors duration-state-change ease-state-change whitespace-nowrap"
              >
                <span data-design-text-token="label-sm">Plan Your Trip</span>
              </button>
            </div>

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
                href="/about.html"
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

          {/* Introductory brand panel over the hero image */}
          {heroIntroVisible && (
            <div className="absolute z-10 inset-x-5 top-1/2 -translate-y-1/2 mx-auto max-w-2xl">
              <div className="relative rounded-sm border border-surface-card/20 bg-dark-surface/60 px-7 py-10 sm:px-12 sm:py-14 text-center shadow-xl backdrop-blur-sm">
                <button
                  type="button"
                  aria-label="Close introduction"
                  onClick={() => setHeroIntroVisible(false)}
                  className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full text-surface-card/90 hover:bg-surface-card/15 hover:text-surface-card transition-colors"
                >
                  <span className="material-symbols-outlined" aria-hidden="true">close</span>
                </button>
                <p className="font-label text-label-sm uppercase tracking-[0.2em] text-dark-secondary mb-4">
                  G2A TOURS &amp; SAFARIS
                </p>
                <h1 className="font-display text-display-lg-mobile md:text-display-lg text-surface-card text-balance">
                  Discover Africa. Experience the Extraordinary.
                </h1>
              </div>
            </div>
          )}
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
           ========================================================= */}
      <section
        id="popular-destinations"
        className="py-section px-gutter-md md:px-gutter-lg max-w-6xl mx-auto"
      >
        <div className="text-center max-w-xl mx-auto mb-gutter-xl">
          <p
            className="font-label text-label-sm uppercase tracking-[0.16em] text-brand-orange mb-gutter-xs"
            data-design-text-token="script-md"
          >
            DISCOVER SOUTH AFRICA
          </p>
          <h2
            className="font-headline text-headline-lg text-text-heading mb-gutter-sm"
            data-design-text-token="headline-lg"
          >
            Explore Our Destinations
          </h2>
          <p
            className="font-body text-body-md text-text-muted text-pretty"
            data-design-text-token="body-md"
          >
            From Cape Town&apos;s iconic landscapes to unforgettable safari experiences, discover
            destinations worth experiencing.
          </p>
        </div>

        {/* Five compact, consistently sized destination cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-gutter-md justify-items-center">
          {DESTINATIONS.map((dest) => (
            <button
              key={dest.id}
              type="button"
              onClick={() => handleOpenDestination(dest)}
              className="group flex w-full max-w-[220px] flex-col text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
            >
              <div className="aspect-[4/5] w-full overflow-hidden rounded-sm bg-light-surface-container shadow-sm">
                <img
                  src={dest.image}
                  alt={dest.alt}
                  className="h-full w-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
                />
              </div>
              <span className="w-full pt-3 text-center font-headline text-headline-sm text-text-heading group-hover:text-brand-orange transition-colors">
                {dest.id === 'dest-cape-winelands' ? 'Winelands' : dest.name}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* =========================================================
           SECTION 3: OUR PACKAGES (#promotions)
           ========================================================= */}
      <section id="promotions" className="pb-section px-gutter-md md:px-gutter-lg max-w-5xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-gutter-xl">
          <p className="font-label text-label-sm text-brand-orange uppercase tracking-[0.18em] mb-gutter-xs">
            OUR PACKAGES
          </p>
          <h2 className="font-headline text-headline-lg text-text-heading mb-gutter-sm">
            Experiences Worth Discovering
          </h2>
          <p className="font-body text-body-md text-text-muted text-pretty">
            Choose the level of comfort and inclusions that suits your journey.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-gutter-md md:grid-cols-3">
          {PACKAGE_OPTIONS.map((pkg) => (
            <button
              key={pkg.tier}
              type="button"
              aria-label={`Open ${pkg.tier} package details`}
              onClick={() => setActivePackageTier(pkg.tier)}
              className="group relative block w-full overflow-hidden rounded-sm border border-light-outline-variant/30 bg-dark-surface text-left shadow-sm transition-shadow hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <img
                  src={pkg.image}
                  alt={pkg.alt}
                  className="h-full w-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-surface/75 via-dark-surface/15 to-dark-surface/5 transition-colors group-hover:from-dark-surface/85" />
                <div className="absolute inset-0 flex items-center justify-center px-gutter-md">
                  <h3 className="font-headline text-2xl font-bold uppercase tracking-[0.16em] text-white drop-shadow-lg sm:text-3xl">
                    {pkg.tier}
                  </h3>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* =========================================================
           SECTION 4: MOST POPULAR TOURS (#popular-tours)
           ========================================================= */}
      <section id="popular-tours" className="py-section px-gutter-md md:px-gutter-lg bg-light-surface-container-low/60 border-y border-light-outline-variant/25">
        <div className="max-w-6xl mx-auto">
          <div className="mb-gutter-xl">
            <p className="font-label text-label-sm text-brand-orange uppercase tracking-[0.18em] mb-gutter-xs">EXPLORE OUR TOURS</p>
            <h2 className="font-headline text-headline-lg text-text-heading mb-gutter-xs">Discover Our Most Popular Tours</h2>
            <p className="font-body text-body-md text-text-muted max-w-lg text-pretty">Explore Cape Town, the Cape Peninsula and the Cape Winelands through three signature journeys.</p>
          </div>
          <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2 xl:grid-cols-3">
            {POPULAR_TOUR_CARDS.slice(0, 3).map((tour) => (
              <article key={tour.id} onClick={() => handleOpenTour(tour)} role="button" tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleOpenTour(tour); } }}
                className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-sm border border-light-outline-variant/30 bg-surface-card shadow-sm transition-shadow hover:shadow-md">
                <div className="p-gutter-sm">
                  <div className="grid h-48 grid-cols-3 gap-1.5 overflow-hidden sm:h-52">
                    <div className="col-span-2 min-h-0 overflow-hidden rounded-sm">
                      <img src={tour.images[0].src} alt={tour.images[0].alt} className="h-full w-full object-cover transition-transform duration-surface-enter group-hover:scale-105" />
                    </div>
                    <div className="grid min-h-0 grid-rows-3 gap-1.5">
                      <div className="min-h-0 overflow-hidden rounded-sm"><img src={tour.images[1].src} alt={tour.images[1].alt} className="h-full w-full object-cover transition-transform duration-surface-enter group-hover:scale-105" /></div>
                      <div className="min-h-0 overflow-hidden rounded-sm"><img src={tour.images[2].src} alt={tour.images[2].alt} className="h-full w-full object-cover transition-transform duration-surface-enter group-hover:scale-105" /></div>
                      <div className="min-h-0 overflow-hidden rounded-sm">
                        <img
                          src={tour.id === 'tour-cape-town-city' ? IMAGES.campsBay : tour.id === 'tour-cape-peninsula' ? IMAGES.coastalCliffs : IMAGES.romanticWinelands}
                          alt={tour.id === 'tour-cape-town-city' ? 'Camps Bay on the Cape Town coastline' : tour.id === 'tour-cape-peninsula' ? 'Southern Cape coastal cliffs' : 'Romantic Cape Winelands landscape'}
                          className="h-full w-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-1 flex-col px-gutter-md pb-gutter-md pt-gutter-xs">
                  <p className="mb-1 inline-flex items-center gap-1 font-label text-label-sm text-brand-orange">
                    <span className="material-symbols-outlined text-base" aria-hidden="true">location_on</span>
                    {tour.id === 'tour-cape-town-city' ? 'Cape Town, South Africa' : tour.id === 'tour-cape-peninsula' ? 'Cape Peninsula, South Africa' : 'Cape Winelands, South Africa'}
                  </p>
                  <h3 className="font-headline text-headline-md text-text-heading group-hover:text-brand-orange transition-colors">{tour.title}</h3>
                  <p className="mt-2 flex-1 font-body text-body-sm leading-relaxed text-text-muted">{tour.description}</p>
                  <div className="mt-gutter-md flex items-center justify-end border-t border-light-outline-variant/30 pt-gutter-sm">
                    <span className="inline-flex items-center gap-2 rounded-sm bg-brand-orange px-gutter-md py-2 font-label text-label-sm text-white">Explore<span className="material-symbols-outlined text-base" aria-hidden="true">arrow_forward</span></span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
           SECTION 5: WHY TRAVEL WITH G2A? (#stats)
           ========================================================= */}
      <section id="stats" className="relative py-section px-gutter-md md:px-gutter-lg overflow-hidden">
        <img
          src={IMAGES.localCapePointCoastalRoad}
          alt="Spectacular Cape Peninsula coastline in South Africa"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-brand-navy/85"></div>

        <div className="relative z-10 max-w-5xl mx-auto">
          <h2
            className="font-headline text-headline-lg text-surface-card text-center mb-gutter-xl"
            data-design-text-token="headline-lg"
          >
            Why Travel With G2A?
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-xl text-center">
            {/* Block 1: Tailor-Made Experiences */}
            <div className="flex flex-col items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-4xl text-dark-secondary"
                aria-hidden="true"
              >
                route
              </span>
              <h3
                className="font-headline text-headline-md text-surface-card"
                data-design-text-token="headline-md"
              >
                Tailor-Made Experiences
              </h3>
              <p
                className="font-body text-body-md text-surface-card/90 max-w-xs"
                data-design-text-token="body-md"
              >
                Journeys shaped around your interests, schedule and travel preferences.
              </p>
            </div>

            {/* Block 2: Private Travel Arrangements */}
            <div className="flex flex-col items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-4xl text-dark-secondary"
                aria-hidden="true"
              >
                directions_car
              </span>
              <h3
                className="font-headline text-headline-md text-surface-card"
                data-design-text-token="headline-md"
              >
                Private Travel Arrangements
              </h3>
              <p
                className="font-body text-body-md text-surface-card/90 max-w-xs"
                data-design-text-token="body-md"
              >
                Transport and touring options for individuals, families and groups.
              </p>
            </div>

            {/* Block 3: Destination Management */}
            <div className="flex flex-col items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-4xl text-dark-secondary"
                aria-hidden="true"
              >
                explore
              </span>
              <h3
                className="font-headline text-headline-md text-surface-card"
                data-design-text-token="headline-md"
              >
                Destination Management
              </h3>
              <p
                className="font-body text-body-md text-surface-card/90 max-w-xs"
                data-design-text-token="body-md"
              >
                Travel planning and destination support for international visitors and agencies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
           SECTION 6: TRIP INSPIRATION — FIVE VISITOR CATEGORIES (#inspiration)
           ========================================================= */}
      <section
        id="inspiration"
        className="py-section px-gutter-md md:px-gutter-lg max-w-5xl mx-auto"
      >
        <div className="text-center max-w-xl mx-auto mb-gutter-xl">
          <p
            className="font-label text-label-sm uppercase tracking-[0.16em] text-brand-orange mb-gutter-xs"
            data-design-text-token="script-md"
          >
            FIND YOUR EXPERIENCE
          </p>
          <h2
            className="font-headline text-headline-lg text-text-heading mb-gutter-sm"
            data-design-text-token="headline-lg"
          >
            What Would You Like to Experience?
          </h2>
          <p
            className="font-body text-body-md text-text-muted text-pretty"
            data-design-text-token="body-md"
          >
            Whether you are travelling with family, celebrating a special occasion or seeking
            adventure, we can help shape your journey.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-sm items-stretch justify-items-center">
          {INSPIRATION_CATEGORIES.map((insp) => (
            <button
              key={insp.id}
              type="button"
              onClick={() => handleOpenInspiration(insp)}
              data-component-id="card-elevated"
              data-component-type="card"
              data-component-variant="elevated"
              className="flex w-full max-w-[205px] flex-col text-left p-gutter-sm bg-surface-card rounded shadow-sm border border-light-outline-variant/30 hover:shadow-md hover:border-brand-orange/50 transition-all duration-state-change group"
            >
              <div className="w-full h-28 rounded-sm overflow-hidden mb-gutter-sm">
                <img
                  src={insp.image}
                  alt={insp.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
                />
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h3
                    className="font-headline text-headline-sm text-text-heading group-hover:text-brand-orange transition-colors"
                    data-design-text-token="headline-sm"
                  >
                    {insp.title}
                  </h3>
                  <p
                    className="font-body text-body-sm text-text-muted mt-1"
                    data-design-text-token="body-sm"
                  >
                    {insp.shortDesc}
                  </p>
                </div>
                <span className="mt-gutter-sm inline-flex items-center gap-1 font-label text-label-sm text-brand-blue">
                  <span>View Details</span>
                  <span className="material-symbols-outlined text-sm" aria-hidden="true">
                    arrow_forward
                  </span>
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* =========================================================
           SECTION 7: GOOGLE REVIEWS
           ========================================================= */}
      <section id="reviews" className="bg-light-surface-container-low/55 py-section px-gutter-md md:px-gutter-lg">
        <div className="mx-auto max-w-6xl">
          <div className="mb-gutter-lg text-center">
            <p className="font-label text-label-sm uppercase tracking-[0.18em] text-brand-orange">GUEST FEEDBACK</p>
            <h2 className="mt-1 font-headline text-headline-lg text-text-heading">Google Reviews</h2>
          </div>
          <div className="mx-auto max-w-4xl overflow-hidden rounded-lg border border-light-outline-variant/35 bg-surface-card shadow-sm">
            <div className="flex flex-col gap-4 border-b border-light-outline-variant/30 px-gutter-lg py-gutter-md sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-light-outline-variant/40 bg-white font-display text-xl font-bold" aria-label="Google">
                  <span className="text-[#4285F4]">G</span><span className="text-[#EA4335]">o</span><span className="text-[#FBBC05]">o</span><span className="text-[#4285F4]">g</span><span className="text-[#34A853]">l</span><span className="text-[#EA4335]">e</span>
                </span>
                <div><p className="font-headline text-headline-sm text-text-heading">G2A Tours &amp; Safaris</p><p className="font-body text-body-sm text-text-muted">Google Business reviews</p></div>
              </div>
              <a href="https://www.google.com/search?q=G2A+Tours+%26+Safaris+reviews" target="_blank" rel="noreferrer"
                className="inline-flex items-center justify-center rounded-sm border border-light-outline-variant/60 px-gutter-md py-2 font-label text-label-sm text-text-heading hover:bg-light-surface-container">Find us on Google</a>
            </div>
            <div className="grid grid-cols-1 gap-gutter-lg px-gutter-lg py-gutter-xl sm:grid-cols-[0.8fr_1.2fr] sm:items-center">
              <div className="border-b border-light-outline-variant/30 pb-gutter-lg text-center sm:border-b-0 sm:border-r sm:pb-0 sm:pr-gutter-xl">
                <p className="font-label text-label-sm text-text-muted">Customer feedback</p>
                <p className="mt-2 font-headline text-headline-md text-text-heading">Reviews coming soon</p>
                <p className="mt-1 font-body text-body-sm text-text-muted">Verified Google ratings will appear here once the G2A Business Profile is connected.</p>
              </div>
              <div><div className="flex items-center gap-2"><span className="material-symbols-outlined text-2xl text-brand-blue" aria-hidden="true">rate_review</span><h3 className="font-headline text-headline-sm text-text-heading">Have you travelled with us?</h3></div>
                <p className="mt-2 font-body text-body-sm leading-relaxed text-text-muted">Your feedback helps future travellers plan with confidence. Verified customer comments and ratings will appear in this section.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
           SECTION 8: FOOTER — CORPORATE IDENTITY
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
              <div className="flex items-center gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-2xl text-dark-secondary"
                  aria-hidden="true"
                >
                  explore
                </span>
                <div>
                  <div className="font-headline text-headline-md tracking-tight leading-none">
                    <span className="text-dark-secondary">G2A</span>{' '}
                    <span className="text-surface-card">TOURS &amp; SAFARIS</span>
                  </div>
                  <div className="font-label text-label-sm text-surface-card/80 mt-0.5">
                    A Division of G2A GROUP
                  </div>
                </div>
              </div>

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
                    <a href="/about.html" className="hover:text-dark-secondary transition-colors">
                      About Us
                    </a>
                  </li>
                  <li>
                    <a
                      href="/about.html#mission"
                      className="hover:text-dark-secondary transition-colors"
                    >
                      Our Mission
                    </a>
                  </li>
                  <li>
                    <a href="/about.html#vision" className="hover:text-dark-secondary transition-colors">
                      Our Vision
                    </a>
                  </li>
                  <li>
                    <a href="/about.html#values" className="hover:text-dark-secondary transition-colors">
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
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-gutter-xl pt-gutter-md border-t border-surface-card/15 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-gutter-sm font-body text-body-sm text-surface-card/75">
            <p>© G2A Tours &amp; Safaris. A Division of G2A GROUP. All rights reserved.</p>
            <p>Cape Town, South Africa</p>
          </div>
        </div>
      </footer>

      {/* =========================================================
           MODAL 1: SELECT YOUR PACKAGE — no attraction controls here
           ========================================================= */}
      {activeModalItem && selectionStage === 'package' && (
        <div id="package-choice-modal" role="dialog" aria-modal="true" aria-labelledby="package-choice-title"
          onClick={(e) => { if (e.target === e.currentTarget) setActiveModalItem(null); }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-dark-surface/70 p-gutter-md">
          <div className="relative my-6 w-full max-w-4xl rounded-sm bg-surface-card p-gutter-lg shadow-xl sm:p-gutter-xl">
            <button type="button" aria-label="Close package selection" onClick={() => setActiveModalItem(null)}
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-text-muted hover:bg-light-surface-container">
              <span className="material-symbols-outlined" aria-hidden="true">close</span>
            </button>
            <div className="mb-gutter-lg pr-10">
              <p className="font-label text-label-sm uppercase tracking-[0.16em] text-brand-orange">G2A TOURS &amp; SAFARIS</p>
              <h2 id="package-choice-title" className="mt-1 font-headline text-headline-lg text-text-heading">Select Your Package</h2>
              <p className="mt-2 max-w-2xl font-body text-body-md text-text-muted">
                Choose how you would like transport, refreshments, attraction tickets and meals arranged.
              </p>
              <p className="mt-2 font-label text-label-sm text-brand-navy">Selected journey: {activeModalItem.title}</p>
            </div>
            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-3" role="radiogroup" aria-label="Choose Gold, Silver or Bronze">
              {PACKAGE_OPTIONS.map((pkg) => {
                const selected = modalSelectedPackage === pkg.tier;
                return (
                  <div key={pkg.tier} role="radio" aria-checked={selected} tabIndex={0}
                    onClick={() => handleSelectModalPackage(pkg.tier)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleSelectModalPackage(pkg.tier);
                      }
                    }}
                    className={`flex h-full cursor-pointer flex-col rounded-sm border p-gutter-md text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${selected ? 'border-2 border-brand-orange bg-brand-orange/5 shadow-sm' : 'border-light-outline-variant/60 bg-surface-card hover:border-brand-blue/50'}`}>
                    <span className="flex w-full items-center justify-between gap-2">
                      <span className="font-headline text-headline-md text-text-heading">{pkg.tier}</span>
                      <span className={`material-symbols-outlined text-xl ${selected ? 'text-brand-orange' : 'text-text-muted'}`} aria-hidden="true">
                        {selected ? 'radio_button_checked' : 'radio_button_unchecked'}
                      </span>
                    </span>
                    <span className="mt-1 font-label text-label-sm uppercase tracking-wide text-brand-orange">
                      {pkg.tier === 'Gold' ? 'Premium' : pkg.tier === 'Silver' ? 'Comfort' : 'Essential'}
                    </span>
                    <span className="mt-3 font-body text-body-sm leading-relaxed text-text-muted">{pkg.description}</span>
                    <span className="mt-4 block font-label text-label-sm text-text-heading">Included</span>
                    <ul className="mt-2 space-y-2">
                      {pkg.includes.map((feature) => (
                        <li key={feature} className="flex items-start gap-2 font-body text-body-sm text-text-heading">
                          <span className="material-symbols-outlined mt-0.5 text-base text-brand-orange" aria-hidden="true">check_circle</span><span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    {pkg.excludes && pkg.excludes.length > 0 && (
                      <>
                        <span className="mt-4 block border-t border-light-outline-variant/35 pt-3 font-label text-label-sm text-text-heading">Not Included</span>
                        <ul className="mt-2 space-y-2">
                          {pkg.excludes.map((feature) => (
                            <li key={feature} className="flex items-start gap-2 font-body text-body-sm text-text-muted">
                              <span className="material-symbols-outlined mt-0.5 text-base text-text-muted" aria-hidden="true">remove_circle_outline</span><span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
            {modalValidationMessage && <p className="mt-gutter-sm font-body text-body-sm text-light-error">{modalValidationMessage}</p>}
            <div className="mt-gutter-lg flex flex-col-reverse justify-end gap-gutter-sm sm:flex-row">
              <button type="button" onClick={() => setActiveModalItem(null)}
                className="rounded-sm border border-light-outline-variant px-gutter-lg py-3 font-label text-label-sm text-text-heading hover:bg-light-surface-container">Close</button>
              <button type="button" disabled={!modalSelectedPackage} onClick={handleContinueToAttractions}
                className={`rounded-sm px-gutter-lg py-3 font-label text-label-sm transition-colors ${modalSelectedPackage ? 'bg-brand-orange text-white hover:bg-light-secondary' : 'cursor-not-allowed bg-light-surface-container-high text-text-muted'}`}>
                Continue to Attractions
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================
           MODAL 2: SELECT ATTRACTIONS WITH LIVE ESTIMATE
           ========================================================= */}
      {activeModalItem && selectionStage === 'attractions' && activeCategory && modalSelectedPackage && (
        <div id="attraction-builder-modal" role="dialog" aria-modal="true" aria-labelledby="attraction-builder-title"
          onClick={(e) => { if (e.target === e.currentTarget) setActiveModalItem(null); }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-dark-surface/70 p-gutter-md">
          <div className="relative my-4 flex max-h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-sm bg-surface-card shadow-xl">
            <div className="flex items-start justify-between gap-4 border-b border-light-outline-variant/35 px-gutter-lg py-gutter-md sm:px-gutter-xl">
              <div>
                <p className="font-label text-label-sm uppercase tracking-[0.16em] text-brand-orange">{activeModalItem.title} · {modalSelectedPackage} Package</p>
                <h2 id="attraction-builder-title" className="mt-1 font-headline text-headline-lg text-text-heading">Choose Your Attractions</h2>
                <p className="mt-1 font-body text-body-sm text-text-muted">Select a place to view its photograph and description. Each selected place is added to your itinerary estimate.</p>
              </div>
              <button type="button" aria-label="Close attraction selection" onClick={() => setActiveModalItem(null)}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-text-muted hover:bg-light-surface-container">
                <span className="material-symbols-outlined" aria-hidden="true">close</span>
              </button>
            </div>

            <div className="grid min-h-0 flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-[0.9fr_1.1fr]">
              <div className="border-b border-light-outline-variant/35 p-gutter-md lg:overflow-y-auto lg:border-b-0 lg:border-r sm:p-gutter-lg">
                <div className="mb-gutter-md grid grid-cols-2 gap-gutter-sm">
                  <label className="font-label text-label-sm text-text-heading">Adults
                    <input type="number" min="1" max="50" value={modalAdults}
                      onChange={(e) => setModalAdults(Math.max(1, Math.min(50, Number(e.target.value) || 1)))}
                      className="mt-1 w-full rounded-sm border border-light-outline-variant px-3 py-2 font-body text-body-sm" />
                  </label>
                  <label className="font-label text-label-sm text-text-heading">Children
                    <input type="number" min="0" max="30" value={modalChildren}
                      onChange={(e) => setModalChildren(Math.max(0, Math.min(30, Number(e.target.value) || 0)))}
                      className="mt-1 w-full rounded-sm border border-light-outline-variant px-3 py-2 font-body text-body-sm" />
                  </label>
                </div>
                <div className="mb-gutter-sm flex items-center justify-between gap-2">
                  <h3 className="font-headline text-headline-sm text-text-heading">Available Places &amp; Activities</h3>
                  <span className="font-label text-label-sm text-brand-orange">{selectedActivityIds.length} selected</span>
                </div>
                <div className="space-y-2">
                  {activeCategory.activities.map((activity) => {
                    const visual = getActivityVisual(activity);
                    const selected = selectedActivityIds.includes(activity.id);
                    const active = activeActivityId === activity.id;
                    return (
                      <button key={activity.id} type="button" onClick={() => {
                        setActiveActivityId(activity.id);
                        if (!selected) toggleSelectedActivity(activity);
                      }}
                        className={`flex w-full items-center gap-3 rounded-sm border p-2 text-left transition-colors ${active ? 'border-brand-orange bg-brand-orange/5' : selected ? 'border-brand-blue/40 bg-light-surface-container-low/50' : 'border-light-outline-variant/40 hover:border-brand-blue/50'}`}>
                        <img src={visual.src} alt={visual.alt} className="h-16 w-20 shrink-0 rounded-sm object-cover" />
                        <span className="min-w-0 flex-1">
                          <span className="block font-label text-label-lg text-text-heading">{activity.name}</span>
                          <span className="mt-0.5 block font-body text-body-sm text-text-muted">{activity.duration ?? 'Duration arranged to suit your itinerary'}</span>
                        </span>
                        {selected && <span className="material-symbols-outlined text-brand-orange" aria-hidden="true">check_circle</span>}
                      </button>
                    );
                  })}
                </div>
                {activeModalItem.id.includes('rest-of-africa') && (
                  <p className="mt-gutter-md rounded-sm bg-light-surface-container-low p-gutter-sm font-body text-body-sm text-text-muted">
                    For wider African extensions such as Victoria Falls, Namibia or East Africa, add your preferred countries in the enquiry notes and we will prepare a tailored itinerary.
                  </p>
                )}
              </div>

              <div className="flex min-h-0 flex-col p-gutter-md sm:p-gutter-lg lg:overflow-y-auto">
                {activeActivity ? (
                  <>
                    {(() => {
                      const visual = getActivityVisual(activeActivity);
                      const selected = selectedActivityIds.includes(activeActivity.id);
                      return (
                        <>
                          <div className="relative h-52 shrink-0 overflow-hidden rounded-sm sm:h-64">
                            <img src={visual.src} alt={visual.alt} className="h-full w-full object-cover" />
                          </div>
                          <div className="mt-gutter-md">
                            <div className="flex flex-wrap items-start justify-between gap-2">
                              <h3 className="font-headline text-headline-md text-text-heading">{activeActivity.name}</h3>
                              <span className="rounded-full bg-light-surface-container px-3 py-1 font-label text-label-sm text-text-muted">
                                {getActivityPricingLabel(activeActivity, modalSelectedPackage.toLowerCase() as PackageId)}
                              </span>
                            </div>
                            <p className="mt-2 font-body text-body-md leading-relaxed text-text-muted">{activeActivity.description}</p>
                            {activeActivity.duration && <p className="mt-2 font-label text-label-sm text-text-heading">Suggested time: {activeActivity.duration}</p>}
                            {activeActivity.availabilityNote && <p className="mt-2 font-body text-body-sm text-text-muted">{activeActivity.availabilityNote}</p>}
                            {activeActivity.ageRestriction && <p className="mt-2 font-body text-body-sm text-text-muted">{activeActivity.ageRestriction}</p>}
                          </div>
                          <button type="button" onClick={() => toggleSelectedActivity(activeActivity)}
                            className={`mt-gutter-md inline-flex w-full items-center justify-center gap-2 rounded-sm px-gutter-lg py-3 font-label text-label-sm transition-colors ${selected ? 'border border-light-outline-variant text-text-heading hover:bg-light-surface-container' : 'bg-brand-blue text-white hover:bg-light-primary'}`}>
                            <span className="material-symbols-outlined text-base" aria-hidden="true">{selected ? 'remove_circle_outline' : 'add_circle_outline'}</span>
                            {selected ? 'Remove from Itinerary' : 'Add to Itinerary'}
                          </button>
                        </>
                      );
                    })()}
                  </>
                ) : <div className="flex flex-1 items-center justify-center p-gutter-xl text-center font-body text-body-sm text-text-muted">Select a place to view its details.</div>}

                {liveEstimate && (
                  <div className="mt-gutter-lg rounded-sm border border-light-outline-variant/45 bg-light-surface-container-low/60 p-gutter-md">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-headline text-headline-sm text-text-heading">Your Estimate</h3>
                      <span className="font-label text-label-sm text-brand-orange">{liveEstimate.selectedCount} selected</span>
                    </div>
                    <div className="mt-3 space-y-2 font-body text-body-sm">
                      {selectedActivityDetails.length > 0 && (
                        <div className="mb-3 border-b border-light-outline-variant/35 pb-3">
                          <p className="mb-2 font-label text-label-sm text-text-heading">Selected activity tally</p>
                          <div className="space-y-2">
                            {selectedActivityDetails.map((activity, index) => {
                              const ticketAndActivity = modalAdults * activity.adultPrice + modalChildren * activity.childPrice;
                              const extraStop = index > 0 ? GROUP2AFRICA_CONFIG.additionalStopCharge : 0;
                              const itemRange = makeEstimateRange(ticketAndActivity + extraStop);
                              const rateLabel = getActivityPricingLabel(activity, modalSelectedPackage.toLowerCase() as PackageId);
                              return (
                                <div key={activity.id} className="flex items-start justify-between gap-3">
                                  <div className="min-w-0">
                                    <p className="font-label text-label-sm text-text-heading">{activity.name}</p>
                                    <p className="text-[11px] text-text-muted">{rateLabel}{extraStop > 0 ? ' · includes an additional stop allowance' : ''}</p>
                                  </div>
                                  <span className="shrink-0 font-label text-label-sm text-text-heading tabular-nums">{formatEstimateRange(itemRange)}</span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-text-muted">G2A package &amp; service estimate</span>
                        <span className="font-label text-text-heading tabular-nums">{formatEstimateRange(liveEstimate.serviceRange)}</span>
                      </div>
                      {liveEstimate.customerPayableCosts > 0 && (
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-text-muted">Attraction fees paid at venues</span>
                          <span className="font-label text-text-heading tabular-nums">{formatEstimateRange(liveEstimate.venueRange)}</span>
                        </div>
                      )}
                      <div className="flex items-start justify-between gap-3 border-t border-light-outline-variant/35 pt-3">
                        <span className="font-headline text-headline-sm text-text-heading">Overall trip estimate</span>
                        <span className="text-right font-headline text-headline-sm text-brand-orange tabular-nums">{formatEstimateRange(liveEstimate.overallRange)}</span>
                      </div>
                    </div>
                    <p className="mt-3 font-body text-[11px] leading-relaxed text-text-muted">{PRICING_DISCLAIMER}</p>
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-col-reverse gap-gutter-sm border-t border-light-outline-variant/35 px-gutter-md py-gutter-md sm:flex-row sm:items-center sm:justify-between sm:px-gutter-lg">
              <button type="button" onClick={() => { setSelectionStage('package'); setModalValidationMessage(null); }}
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-light-outline-variant px-gutter-lg py-3 font-label text-label-sm text-text-heading hover:bg-light-surface-container">
                <span className="material-symbols-outlined text-base" aria-hidden="true">arrow_back</span>Back to Packages
              </button>
              <div className="flex flex-col-reverse gap-gutter-sm sm:flex-row">
                <button type="button" onClick={() => setActiveModalItem(null)}
                  className="rounded-sm border border-light-outline-variant px-gutter-lg py-3 font-label text-label-sm text-text-heading hover:bg-light-surface-container">Close</button>
                <button type="button" onClick={handleContinueWithPackage}
                  className="rounded-sm bg-brand-orange px-gutter-lg py-3 font-label text-label-sm text-white hover:bg-light-secondary">Continue With This Selection</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================
           MODAL: PACKAGE DETAILS
           ========================================================= */}
      {activePackage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="package-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActivePackageTier(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-dark-surface/70 p-gutter-md"
        >
          <div className="relative my-6 grid w-full max-w-3xl grid-cols-1 overflow-hidden rounded-sm bg-surface-card shadow-xl md:grid-cols-2">
            <button
              type="button"
              aria-label="Close package details"
              onClick={() => setActivePackageTier(null)}
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-dark-surface/65 text-surface-card hover:bg-dark-surface"
            >
              <span className="material-symbols-outlined" aria-hidden="true">close</span>
            </button>
            <div className="relative min-h-56 md:min-h-full">
              <img src={activePackage.image} alt={activePackage.alt} className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-surface/75 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-gutter-lg text-surface-card">
                <p className="font-label text-label-sm uppercase tracking-[0.18em] text-dark-secondary">G2A Tours &amp; Safaris</p>
                <h3 className="mt-1 font-headline text-headline-lg" id="package-modal-title">{activePackage.tier} Package</h3>
              </div>
            </div>
            <div className="flex flex-col p-gutter-lg sm:p-gutter-xl">
              <p className="font-body text-body-md text-text-muted">{activePackage.description}</p>
              <div className="mt-gutter-lg">
                <h4 className="font-headline text-headline-sm text-text-heading mb-gutter-sm">Included</h4>
                <ul className="space-y-3">
                  {activePackage.includes.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 font-body text-body-sm text-text-heading">
                      <span className="material-symbols-outlined text-brand-orange text-lg" aria-hidden="true">check_circle</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              {activePackage.excludes && activePackage.excludes.length > 0 && (
                <div className="mt-gutter-lg border-t border-light-outline-variant/30 pt-gutter-md">
                  <h4 className="font-headline text-headline-sm text-text-heading mb-gutter-sm">Not Included</h4>
                  <ul className="space-y-3">
                    {activePackage.excludes.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 font-body text-body-sm text-text-muted">
                        <span className="material-symbols-outlined text-text-muted text-lg" aria-hidden="true">remove_circle_outline</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <button
                type="button"
                onClick={() => setActivePackageTier(null)}
                className="mt-auto pt-gutter-lg text-left font-label text-label-sm text-brand-blue hover:text-brand-orange transition-colors"
              >
                Close details
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================
           MODAL 2: MAIN TRIP ENQUIRY MODAL (#action-modal)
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
              <p className="font-label text-label-sm uppercase tracking-[0.16em] text-brand-orange">
                G2A TOURS &amp; SAFARIS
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

            {/* Selected Tour / Destination, Package & Attractions Summary Box */}
            {confirmedSelection && !enquirySubmitted && (
              <div className="mb-gutter-md p-gutter-md rounded-sm bg-light-surface-container-low border border-brand-orange/40 space-y-gutter-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-label text-label-sm text-brand-orange">
                      Selected Tour &amp; Package
                    </span>
                    <h4 className="font-headline text-headline-sm text-text-heading">
                      {confirmedSelection.title} — {confirmedSelection.packageTier} Package
                    </h4>
                    <p className="mt-1 font-label text-label-sm text-brand-orange">
                      Indicative estimate: {formatZar(confirmedSelection.estimateLow)} – {formatZar(confirmedSelection.estimateHigh)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleEditPackageSelection}
                    className="inline-flex items-center gap-1 font-label text-label-sm text-brand-blue hover:text-light-primary transition-colors"
                  >
                    <span className="material-symbols-outlined text-base" aria-hidden="true">
                      edit
                    </span>
                    <span>Change Attractions or Package</span>
                  </button>
                </div>

                {confirmedSelection.attractions.length > 0 ? (
                  <div className="pt-gutter-xs border-t border-light-outline-variant/40">
                    <span className="block font-label text-label-sm text-text-heading mb-1">
                      Selected Attractions ({confirmedSelection.attractions.length}):
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {confirmedSelection.attractions.map((attr) => (
                        <span
                          key={attr}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-sm bg-surface-card border border-light-outline-variant/60 font-body text-body-sm text-text-heading"
                        >
                          <span>{attr}</span>
                          <button
                            type="button"
                            aria-label={`Remove ${attr}`}
                            onClick={() => handleRemoveConfirmedAttraction(attr)}
                            className="text-text-muted hover:text-light-error"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>
                ) : (
                  <p className="font-body text-body-sm text-text-muted">
                    No specific attractions selected yet. You can click &ldquo;Change Attractions or
                    Package&rdquo; above or note your preferences below.
                  </p>
                )}
              </div>
            )}

            {enquirySubmitted ? (
              <div className="p-gutter-lg rounded-sm border border-brand-blue/40 bg-light-surface-container-low/50 space-y-gutter-md">
                <div className="flex items-start gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-brand-orange text-2xl mt-0.5"
                    aria-hidden="true"
                  >
                    info
                  </span>
                  <div>
                    <h4 className="font-headline text-headline-sm text-text-heading">
                      Prototype Enquiry Summary Prepared (Backend Email Integration Pending)
                    </h4>
                    <p className="font-body text-body-sm text-text-muted mt-1">
                      This website is currently running in front-end prototype mode and no live
                      email server or booking endpoint is connected yet. Your enquiry details have
                      been validated and preserved below so you can review them or continue
                      exploring the site.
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
                    <strong>Destination:</strong> {selectedDestination}
                    {customDestinationText ? ` (${customDestinationText})` : ''}
                  </p>
                  {confirmedSelection && (
                    <>
                      <p>
                        <strong>Selected Tour / Category:</strong> {confirmedSelection.title}
                      </p>
                      <p>
                        <strong>Selected Package:</strong> {confirmedSelection.packageTier} Package
                      </p>
                      <p>
                        <strong>Indicative Estimate:</strong> {formatZar(confirmedSelection.estimateLow)} – {formatZar(confirmedSelection.estimateHigh)}
                      </p>
                      <p>
                        <strong>Selected Attractions:</strong>{' '}
                        {confirmedSelection.attractions.length > 0
                          ? confirmedSelection.attractions.join(', ')
                          : 'None specified'}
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
                    onClick={() => setEnquirySubmitted(false)}
                    className="px-gutter-md py-2 rounded-sm border border-light-outline-variant text-text-heading font-label text-label-sm hover:bg-light-surface-container"
                  >
                    Edit Enquiry Details
                  </button>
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
                      onChange={(e) => setAdultsCount(e.target.value)}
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
                      onChange={(e) => setChildrenCount(e.target.value)}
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
                    placeholder="Share any specific attractions, accommodation preferences, celebration details, language preferences or special requests..."
                    className="w-full rounded-sm border border-light-outline-variant px-gutter-sm py-2 font-body text-body-sm text-text-heading"
                  />
                </div>

                {/* Submit Button */}
                <div className="pt-gutter-xs flex items-center justify-end gap-gutter-sm">
                  <button
                    type="button"
                    onClick={() => setEnquiryModalOpen(false)}
                    className="px-gutter-md py-2.5 rounded-sm border border-light-outline-variant text-text-heading font-label text-label-sm hover:bg-light-surface-container"
                  >
                    Continue Browsing
                  </button>
                  <button
                    type="submit"
                    className="px-gutter-xl py-2.5 rounded-sm bg-brand-orange text-light-on-primary font-label text-label-lg hover:bg-light-secondary transition-colors duration-state-change shadow-sm"
                  >
                    <span data-design-text-token="label-lg">Submit Enquiry</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
