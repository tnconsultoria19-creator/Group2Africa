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

interface ConfirmedPackageSelection {
  itemId: string;
  title: string;
  categoryLabel: string;
  destination: string;
  experienceCategory: string;
  attractions: string[];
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
  const [modalSelectedAttractions, setModalSelectedAttractions] = useState<string[]>([]);
  const [modalSelectedPackage, setModalSelectedPackage] = useState<PackageTier | null>(null);
  const [modalValidationMessage, setModalValidationMessage] = useState<string | null>(null);

  // Per-item memory so reopening a modal preserves the visitor's attraction & package selections
  const [savedSelectionsById, setSavedSelectionsById] = useState<
    Record<string, { attractions: string[]; packageTier: PackageTier | null }>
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

  // Open the Unified Two-Column Details & Package Selection Modal
  const openUnifiedDetailsModal = (item: UnifiedModalItem) => {
    const existing = savedSelectionsById[item.id];
    const initialAttractions = existing ? existing.attractions : [];
    const initialPackage = existing ? existing.packageTier : null;

    setModalSelectedAttractions(initialAttractions);
    setModalSelectedPackage(initialPackage);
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

  // Toggle attraction checkbox inside Left Column of Unified Modal
  const toggleModalAttraction = (attraction: string) => {
    setModalSelectedAttractions((prev) => {
      const updated = prev.includes(attraction)
        ? prev.filter((item) => item !== attraction)
        : [...prev, attraction];

      if (activeModalItem) {
        setSavedSelectionsById((map) => ({
          ...map,
          [activeModalItem.id]: {
            attractions: updated,
            packageTier: modalSelectedPackage,
          },
        }));
      }
      return updated;
    });
  };

  // Select Gold, Silver, or Bronze package in Right Column of Unified Modal
  const handleSelectModalPackage = (tier: PackageTier) => {
    setModalSelectedPackage(tier);
    setModalValidationMessage(null);
    if (activeModalItem) {
      setSavedSelectionsById((map) => ({
        ...map,
        [activeModalItem.id]: {
          attractions: modalSelectedAttractions,
          packageTier: tier,
        },
      }));
    }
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

  // Handler for "Continue With This Package" button inside the Two-Column Details Modal
  const handleContinueWithPackage = () => {
    if (!activeModalItem) return;

    if (!modalSelectedPackage) {
      setModalValidationMessage(
        'Please select a package (Gold, Silver or Bronze) before continuing.'
      );
      return;
    }

    const deduplicatedAttractions = Array.from(new Set(modalSelectedAttractions));

    const selection: ConfirmedPackageSelection = {
      itemId: activeModalItem.id,
      title: activeModalItem.title,
      categoryLabel: activeModalItem.categoryLabel,
      destination: activeModalItem.enquiryDestinationValue,
      experienceCategory: activeModalItem.enquiryExperienceValue,
      attractions: deduplicatedAttractions,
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

  // Remove a single attraction from the confirmed selection inside the Enquiry Modal
  const handleRemoveConfirmedAttraction = (attractionToRemove: string) => {
    if (!confirmedSelection) return;
    const updatedAttractions = confirmedSelection.attractions.filter(
      (a) => a !== attractionToRemove
    );
    setConfirmedSelection({
      ...confirmedSelection,
      attractions: updatedAttractions,
    });
    setSavedSelectionsById((map) => ({
      ...map,
      [confirmedSelection.itemId]: {
        attractions: updatedAttractions,
        packageTier: confirmedSelection.packageTier,
      },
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
          {/* Full-bleed hero background: Cape Town / Camps Bay coastline and Twelve Apostles */}
          <img
            src={IMAGES.localHeroCapeTown}
            alt="Cape Town coastline, Camps Bay beach and Table Mountain at sunset"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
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

        {/* Five destination photographs with simple labels beneath */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-gutter-md">
          {DESTINATIONS.map((dest) => (
            <button
              key={dest.id}
              type="button"
              onClick={() => handleOpenDestination(dest)}
              className="group flex flex-col text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
            >
              <div className="h-44 sm:h-48 w-full overflow-hidden rounded-sm bg-light-surface-container">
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
      <section id="promotions" className="pb-section px-gutter-md md:px-gutter-lg max-w-6xl mx-auto">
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          {PACKAGE_OPTIONS.map((pkg) => (
            <button
              key={pkg.tier}
              type="button"
              onClick={() => setActivePackageTier(pkg.tier)}
              className="group overflow-hidden rounded-sm bg-surface-card border border-light-outline-variant/30 text-left shadow-sm hover:shadow-md transition-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
            >
              <div className="h-64 overflow-hidden">
                <img
                  src={pkg.image}
                  alt={pkg.alt}
                  className="h-full w-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
                />
              </div>
              <div className="px-gutter-md py-gutter-md text-center">
                <h3 className="font-headline text-headline-md text-text-heading group-hover:text-brand-orange transition-colors">
                  {pkg.tier}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* =========================================================
           SECTION 4: MOST POPULAR TOURS (#popular-tours)
           ========================================================= */}
      <section
        id="popular-tours"
        className="py-section px-gutter-md md:px-gutter-lg bg-light-surface-container-low/60 border-y border-light-outline-variant/25"
      >
        <div className="max-w-6xl mx-auto">
          <div className="mb-gutter-xl">
            <p className="font-label text-label-sm text-brand-orange uppercase tracking-[0.18em] mb-gutter-xs">
              EXPLORE OUR TOURS
            </p>
            <h2 className="font-headline text-headline-lg text-text-heading mb-gutter-xs">
              Discover Our Most Popular Tours
            </h2>
            <p className="font-body text-body-md text-text-muted max-w-lg text-pretty">
              Explore three signature journeys through Cape Town, the Cape Peninsula and the Winelands.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] lg:grid-rows-2 gap-gutter-lg lg:min-h-[560px]">
            {POPULAR_TOUR_CARDS.slice(0, 3).map((tour, idx) => (
              <article
                key={tour.id}
                onClick={() => handleOpenTour(tour)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleOpenTour(tour);
                  }
                }}
                className={`group flex overflow-hidden rounded-sm border border-light-outline-variant/30 bg-surface-card shadow-sm cursor-pointer hover:shadow-md transition-shadow ${idx === 0 ? 'flex-col lg:row-span-2' : 'flex-col sm:flex-row min-h-[220px]'}`}
              >
                <div className={`${idx === 0 ? 'h-72 sm:h-80' : 'h-48 sm:h-auto sm:min-h-[220px] sm:w-[42%]'} shrink-0 overflow-hidden`}>
                  <img
                    src={tour.images[0].src}
                    alt={tour.images[0].alt}
                    className="h-full w-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
                  />
                </div>
                <div className={`flex flex-1 flex-col justify-between gap-gutter-md p-gutter-md ${idx === 0 ? 'sm:p-gutter-lg' : ''}`}>
                  <div>
                    <h3 className={`font-headline text-text-heading group-hover:text-brand-orange transition-colors ${idx === 0 ? 'text-headline-md sm:text-headline-lg' : 'text-headline-sm'}`}>
                      {tour.title}
                    </h3>
                    <p className="mt-2 font-body text-body-sm text-text-muted">
                      {tour.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 font-label text-label-sm text-brand-blue">
                    View Details
                    <span className="material-symbols-outlined text-base" aria-hidden="true">arrow_forward</span>
                  </span>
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
        className="py-section px-gutter-md md:px-gutter-lg max-w-6xl mx-auto"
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-md items-stretch">
          {INSPIRATION_CATEGORIES.map((insp) => (
            <button
              key={insp.id}
              type="button"
              onClick={() => handleOpenInspiration(insp)}
              data-component-id="card-elevated"
              data-component-type="card"
              data-component-variant="elevated"
              className="flex flex-col text-left p-gutter-sm bg-surface-card rounded shadow-sm border border-light-outline-variant/30 hover:shadow-md hover:border-brand-orange/50 transition-all duration-state-change group"
            >
              <div className="w-full h-36 rounded-sm overflow-hidden mb-gutter-sm">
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
           SECTION 7: GUEST REVIEWS
           ========================================================= */}
      <section id="reviews" className="py-section px-gutter-md md:px-gutter-lg max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <p className="font-label text-label-sm text-brand-orange uppercase tracking-[0.18em] mb-gutter-xs">
            GUEST FEEDBACK
          </p>
          <h2 className="font-headline text-headline-lg text-text-heading mb-gutter-sm">
            Guest Reviews
          </h2>
          <div className="mt-gutter-lg rounded-sm border border-light-outline-variant/30 bg-surface-card px-gutter-lg py-gutter-xl">
            <span className="material-symbols-outlined text-3xl text-brand-orange" aria-hidden="true">
              format_quote
            </span>
            <p className="mt-gutter-sm font-body text-body-md text-text-muted">
              Verified guest reviews will be featured here.
            </p>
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
           MODAL 1: REUSABLE TWO-COLUMN DETAILS & PACKAGE SELECTION MODAL
           Left Column: Destination/Tour Image, Title, Description, Vertical "Choose Your Attractions"
           Right Column: "Select Your Package" (GOLD, SILVER, BRONZE) + "Continue With This Package"
           ========================================================= */}
      {activeModalItem && (
        <div
          id="details-package-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="details-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setActiveModalItem(null);
              setModalValidationMessage(null);
            }
          }}
          className="fixed inset-0 z-50 bg-dark-surface/65 flex items-center justify-center p-gutter-md overflow-y-auto"
        >
          <div className="bg-surface-card rounded shadow-xl max-w-5xl w-full p-gutter-lg md:p-gutter-xl relative my-6 max-h-[92vh] overflow-y-auto">
            {/* Close Button */}
            <button
              type="button"
              aria-label="Close details modal"
              onClick={() => {
                setActiveModalItem(null);
                setModalValidationMessage(null);
              }}
              className="absolute top-4 right-4 w-9 h-9 rounded-sm text-text-muted hover:text-text-heading hover:bg-light-surface-container flex items-center justify-center transition-colors"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                close
              </span>
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start">
              {/* LEFT COLUMN — DESTINATION AND ATTRACTION SELECTION */}
              <div className="lg:col-span-6 flex flex-col gap-gutter-md">
                {/* One large destination photograph */}
                <div className="w-full h-56 sm:h-64 rounded-sm overflow-hidden shadow-sm">
                  <img
                    src={activeModalItem.image}
                    alt={activeModalItem.alt}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Title & Short Description */}
                <div>
                  <span className="font-label text-label-sm uppercase tracking-[0.16em] text-brand-orange">
                    {activeModalItem.categoryLabel}
                  </span>
                  <h3
                    id="details-modal-title"
                    className="font-headline text-headline-md text-text-heading mt-0.5"
                  >
                    {activeModalItem.title}
                  </h3>
                  <p className="font-body text-body-md text-text-muted mt-1">
                    {activeModalItem.description}
                  </p>
                </div>

                {/* Choose Your Attractions — Vertically Organised Selectable List */}
                <div className="pt-gutter-sm border-t border-light-outline-variant/40">
                  <div className="flex items-center justify-between gap-2 mb-gutter-sm">
                    <h4 className="font-headline text-headline-sm text-text-heading">
                      Choose Your Attractions
                    </h4>
                    <span className="font-body text-body-sm text-text-muted">
                      {modalSelectedAttractions.length} selected
                    </span>
                  </div>

                  <div className="flex flex-col divide-y divide-light-outline-variant/30 border border-light-outline-variant/50 rounded-sm bg-surface-card">
                    {activeModalItem.attractions.map((attraction) => {
                      const isChecked = modalSelectedAttractions.includes(attraction);
                      return (
                        <label
                          key={attraction}
                          className={`flex items-center gap-3 px-gutter-md py-2.5 cursor-pointer transition-colors ${
                            isChecked
                              ? 'bg-light-surface-container-low/70 text-text-heading'
                              : 'text-text-muted hover:bg-light-surface-container-low/40'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => toggleModalAttraction(attraction)}
                            className="h-4 w-4 rounded-sm border-light-outline text-brand-orange focus:ring-brand-orange cursor-pointer"
                          />
                          <span className="font-body text-body-sm text-text-heading flex-1">
                            {attraction}
                          </span>
                          {isChecked && (
                            <span
                              className="material-symbols-outlined text-brand-orange text-base"
                              aria-hidden="true"
                            >
                              check
                            </span>
                          )}
                        </label>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* RIGHT COLUMN — SELECT YOUR PACKAGE */}
              <div className="lg:col-span-6 flex flex-col gap-gutter-md lg:pt-1">
                <div>
                  <span className="font-label text-label-sm uppercase tracking-[0.16em] text-brand-orange">
                    Tailored Travel Options
                  </span>
                  <h4 className="font-headline text-headline-md text-text-heading mt-0.5">
                    Select Your Package
                  </h4>
                  <p className="font-body text-body-sm text-text-muted mt-1">
                    Choose the level of inclusion that best suits your travel preferences.
                  </p>
                </div>

                {/* Package Cards: GOLD, SILVER, BRONZE */}
                <div className="flex flex-col gap-gutter-sm" role="radiogroup" aria-label="Select Your Package">
                  {PACKAGE_OPTIONS.map((pkg) => {
                    const isSelected = modalSelectedPackage === pkg.tier;
                    const packageLabel =
                      pkg.tier === 'Gold'
                        ? 'Premium'
                        : pkg.tier === 'Silver'
                          ? 'Comfort'
                          : 'Essential';
                    return (
                      <button
                        key={pkg.tier}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => handleSelectModalPackage(pkg.tier)}
                        className={`w-full text-left flex items-start gap-3 p-gutter-md rounded-sm border transition-colors cursor-pointer ${
                          isSelected
                            ? 'border-2 border-brand-orange bg-brand-orange/5'
                            : 'border-light-outline-variant/60 bg-surface-card hover:border-brand-blue/60'
                        }`}
                      >
                        <span
                          className={`material-symbols-outlined text-xl mt-0.5 ${
                            isSelected ? 'text-brand-orange' : 'text-text-muted'
                          }`}
                          aria-hidden="true"
                        >
                          {isSelected ? 'radio_button_checked' : 'radio_button_unchecked'}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex items-center justify-between gap-2">
                            <span className="font-headline text-headline-sm text-text-heading">
                              {pkg.tier} <span className="font-label text-label-sm text-text-muted">— {packageLabel}</span>
                            </span>
                            {isSelected && (
                              <span className="font-label text-label-sm text-brand-orange shrink-0">
                                Selected
                              </span>
                            )}
                          </span>
                          <span className="block font-body text-body-sm text-text-muted mt-1">
                            {pkg.description}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                {/* Validation feedback if package not chosen */}
                {modalValidationMessage && (
                  <p className="font-body text-body-sm text-light-error">
                    {modalValidationMessage}
                  </p>
                )}

                {/* Bottom Action: Continue With This Package */}
                <div className="pt-gutter-xs flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-gutter-sm">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveModalItem(null);
                      setModalValidationMessage(null);
                    }}
                    className="px-gutter-md py-2.5 rounded-sm border border-light-outline-variant text-text-heading font-label text-label-sm hover:bg-light-surface-container transition-colors"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    disabled={!modalSelectedPackage}
                    onClick={handleContinueWithPackage}
                    className={`px-gutter-lg py-3 rounded-sm font-label text-label-lg transition-colors shadow-sm ${
                      modalSelectedPackage
                        ? 'bg-brand-orange text-light-on-primary hover:bg-light-secondary cursor-pointer'
                        : 'bg-light-surface-container-high text-text-muted cursor-not-allowed'
                    }`}
                  >
                    Continue With This Package
                  </button>
                </div>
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
