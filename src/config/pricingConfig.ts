/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * G2A TOURS & SAFARIS (A Division of G2A GROUP) — SINGLE SOURCE OF TRUTH PRICING & PACKAGE CONFIGURATION
 * ------------------------------------------------------------------------------------------------------
 * All package rates, transport charges, route stop allowances, meal allowances, and activity fees below
 * are PROVISIONAL PLACEHOLDER ESTIMATES ONLY unless confirmed in a formal written quotation.
 * Update the numbers in `GROUP2AFRICA_CONFIG` below when official commercial rates are approved.
 */

export type PackageId = 'gold' | 'silver' | 'bronze';

export type CategoryId = 'city' | 'peninsula' | 'winelands' | 'safari' | 'rest-of-africa';

export type ActivityPricingType =
  | 'free_sightseeing'      // Scenic sightseeing / landmark stop with R0 admission fee
  | 'standard_entrance'     // Official attraction entrance ticket (included in Gold & Silver; customer-paid in Bronze)
  | 'premium_experience'    // Curated guided/tasting/cruise experience (included in Gold; optional add-on in Silver; customer-paid in Bronze)
  | 'specialist_addon';     // High-value specialist safari / adventure / overnight add-on (quoted as selected add-on)

export interface PackageConfig {
  id: PackageId;
  name: string;
  tierLabel: string;
  tagline: string;
  badgeText: string;
  shortSummary: string;
  summary: string;
  description: string;
  highlights: Array<{ label: string; included: boolean }>;
  /** Per-person base package service & hospitality fee (ZAR) */
  packageFeeAdult: number;
  packageFeeChild: number;
  /** Per-person lunch & dining allowance (ZAR) — included in Gold, 0 in Silver/Bronze unless added */
  lunchAllowanceAdult: number;
  lunchAllowanceChild: number;
  /** Whether standard entrance tickets are included in the G2A package fee */
  includesEntranceTickets: boolean;
  /** Whether curated premium experiences are included in the G2A package fee */
  includesCuratedExperiences: boolean;
  /** Whether lunch at a curated restaurant is included in the G2A package fee */
  includesLunch: boolean;
  inclusions: string[];
  exclusions: string[];
}

export interface ActivityConfig {
  id: string;
  categoryId: CategoryId;
  name: string;
  description: string;
  pricingType: ActivityPricingType;
  /** Provisional per-person rate in ZAR (0 if free sightseeing or if rateTbc is true) */
  adultPrice: number;
  childPrice: number;
  /** When true, no fixed rate is configured yet and UI must display "To be confirmed" */
  rateTbc?: boolean;
  /** Canonical photograph and alt text for Stage 2 preview & cards */
  image: string;
  alt: string;
  /** Optional priority / fast-track ticket supplement per person (ZAR) */
  fastTrackSupplement?: number;
  fastTrackSupplementAdult?: number;
  fastTrackSupplementChild?: number;
  hasTicketOption?: boolean;
  duration?: string;
  ageRestriction?: string;
  availabilityNote?: string;
  recommendedWith?: string[];
}

export interface CategoryConfig {
  id: CategoryId;
  title: string;
  subtitle: string;
  icon: string;
  activities: ActivityConfig[];
}

export interface SelectedActivityInput {
  activityId: string;
  useFastTrack?: boolean;
}

export interface QuotationInput {
  packageId: PackageId;
  adults: number;
  children: number;
  selectedActivities: SelectedActivityInput[];
  includeOptionalSilverLunch?: boolean;
}

export interface ActivityBreakdownItem {
  activity: ActivityConfig;
  adults: number;
  children: number;
  useFastTrack: boolean;
  /** Amount included in G2A quotation total (ZAR) */
  group2AfricaCost: number;
  /** Amount paid directly by the customer at the attraction / venue (ZAR) */
  customerDirectCost: number;
  statusLabel: string;
}

export interface QuotationLineItem {
  activity: ActivityConfig;
  ticketOptionLabel?: string;
  group2AfricaCost: number;
  customerPayableCost: number;
  customerPayable: boolean;
  statusLabel: string;
}

export interface QuotationCalculation {
  packageConfig: PackageConfig;
  adults: number;
  children: number;
  totalTravellers: number;
  transportServiceCharge: number;
  packageCost: number;
  entranceTicketsTotal: number;
  premiumUpgradesTotal: number;
  optionalActivitiesTotal: number;
  lunchIncluded: boolean;
  lunchCost: number;
  group2AfricaTotalZar: number;
  customerPayableExtrasZar: number;
  overallEstimatedTripCostZar: number;
  perPersonAverageZar: number;
  includedServices: string[];
  excludedServices: string[];
  activityLines: QuotationLineItem[];
}

export interface QuotationBreakdown {
  quoteReference: string;
  generatedDate: string;
  packageConfig: PackageConfig;
  adults: number;
  children: number;
  totalTravellers: number;
  transportBaseCharge: number;
  additionalStopsCount: number;
  additionalStopsCharge: number;
  transportTotal: number;
  packageFeeTotal: number;
  entranceTicketsTotal: number;
  curatedActivitiesTotal: number;
  specialistAddonsTotal: number;
  fastTrackTotal: number;
  lunchTotal: number;
  /** Total payable to G2A Tours & Safaris (ZAR) */
  group2AfricaTotalZar: number;
  /** Estimated expenses paid directly by the traveller at venues (Bronze or excluded items) (ZAR) */
  customerPayableAtVenueTotalZar: number;
  /** Combined estimated overall trip expenditure (ZAR) */
  overallEstimatedTripCostZar: number;
  perPersonAverageZar: number;
  activityItems: ActivityBreakdownItem[];
  categoriesIncluded: CategoryId[];
}

export interface EstimateRange {
  low: number;
  high: number;
}

export interface IndicativeActivityLineItem {
  activity: ActivityConfig;
  statusLabel: string;
  extraStopCharge: number;
  marginalG2ACost: number;
  venuePayableCost: number;
  includedReferenceValue: number;
  isTbc: boolean;
  displayAmount: string;
}

export interface IndicativeEstimateResult {
  packageConfig: PackageConfig;
  adults: number;
  children: number;
  selectedCount: number;
  hasTbcActivities: boolean;
  transportBaseCharge: number;
  additionalStopsCount: number;
  additionalStopsCharge: number;
  transportTotal: number;
  packageFee: number;
  includedActivityReferenceTotal: number;
  additionalServiceCosts: number;
  customerPayableCosts: number;
  serviceTotal: number;
  overallTotal: number;
  transportBaseRange: EstimateRange;
  additionalStopsRange: EstimateRange;
  packageFeeRange: EstimateRange;
  serviceRange: EstimateRange;
  venueRange: EstimateRange;
  overallRange: EstimateRange;
  activityLines: IndicativeActivityLineItem[];
}

export const COMPANY_CONTACT = {
  brandName: 'G2A Tours & Safaris',
  legalDivision: 'A Division of G2A GROUP',
  tagline: 'Discover Africa. Experience the Extraordinary.',
  slogan: 'Discover Africa. Experience the Extraordinary.',
  headquarters: 'Cape Town, Western Cape, South Africa',
  location: 'Cape Town, South Africa',
  email: 'enquiries@group2africa.com',
  emailPlaceholder: 'enquiries@group2africa.com',
  phone: '+27 (0) 21 000 0000',
  phonePlaceholder: '+27 (0) 21 000 0000',
  website: 'www.group2africa.com',
  googleReviewsUrl: 'https://www.google.com/search?q=G2A+Tours+%26+Safaris+Cape+Town+reviews',
  googleReviewsConnected: false,
  validityDays: 14,
};

export const PRICING_DISCLAIMER =
  'All figures shown are provisional placeholder estimates in South African Rand (ZAR) for itinerary planning purposes only. Final pricing depends on travel dates, seasonal availability, group size, accommodation grade, and confirmed operator tariffs.';

export const PROVISIONAL_ASSUMPTIONS_SUMMARY = [
  'Transport Base Charge: R 1,850 per tour/day (provisional placeholder awaiting G2A commercial sign-off).',
  'Additional Stop Allowance: R 250 per selected attraction stop after the first stop (unapproved configurable assumption in pricingConfig.ts).',
  'Estimate Variance Band: ±10% around the calculated subtotal to reflect seasonal and operator tariff variation.',
  'Gold Package Fee: R 1,650 per adult / R 950 per child (covers private transport, guiding, refreshments, included standard entrance tickets, included curated experiences, and restaurant lunch allowance; specialist add-ons are itemised separately without double-charging included admissions).',
  'Silver Package Fee: R 850 per adult / R 450 per child (covers private transport, guiding, refreshments, and standard entrance tickets; curated premium experiences, specialist add-ons, and lunch are optional extras without double-charging standard admissions).',
  'Bronze Package Fee: R 0 package supplement (covers private transport base and additional stop allowance only; venue entrance tickets and activities are shown separately as payable directly at venues).',
  'Rest of Africa Multi-Country Extensions: Shown as "To be confirmed" because multi-day regional flights, lodges, and cross-border transfers depend on tailored travel dates and countries.',
];

const ACTIVITY_IMAGES = {
  heroCapeTown: '/images/g2a/hero-cape-town.jpg',
  tableMountain: '/images/g2a/table-mountain.jpg',
  boKaapHouses: '/images/g2a/bo-kaap-houses.jpg',
  capePointCoastalRoad: '/images/g2a/cape-point-coastal-road.jpg',
  bouldersBeach: '/images/g2a/boulders-beach-penguins.jpg',
  campsBay: '/images/g2a/camps-bay.jpg',
  stellenboschVineyards:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAT0X-X565vG2V11cW1fG4hT_s4G0nN3oQ2uD0iC8gE0mL6yJ9pX8tK4zW3vA7rC5bF2qN8kM1jL4pS6hV0dE9xR2yT5uW8zA1cB4nG7jK0lM3pQ6sV9yX2bE5fH8kL1nQ4tW7zC0vB3mF6jJ9pM2rT5uX8aD1gH4kL7nQ0sV3yB6eH9jM2pP5sW8zX1cA4fG7jK',
  franschhoekValleyTram:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCPo_iE0wO4uV1qL7xR5tM8kG3pS9bN2vC6fD0hJ4lY7zW1eA5rK8mP3qT6uX9cF2gH5jL8nQ1sV4yB7eK0mN3pR6tW9zA2dF5gJ8kM1nQ4sU7xZ0cE3fH6jL9mP2rT5vY8bD1gG4jK7mN0qT3wZ6cE9fH2jL5mP8sV1yB4eG7hK0nQ3tW6zC9fF2jJ5mM8pQ1s',
  paarlValleyEstates:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuA0jK3mN7qT1wZ4cF8gH2kL5nP9rU2vX6aD0eG3hJ7kM1nQ4sW8zB1eF5hJ8kM2pS5tW9zC2fF6jJ9mM3pQ6sU0wX3zA7cD0gH4kL7nP1rT5uW8yB2eE5hJ9kM2nQ6sT9wW3zZ6cC0fG3jK7mN0qT4wX7zA1cE4fH8jL1mP5rS8vV2yY5bB9eE2hH6kK9nN3qQ6',
  romanticWinelands:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuC6kZ3wT8nP1vL5rF9jM2xC7gH0qS4bN6dE3yW8uA1kK5mR9pT2vX6cE0gJ3lN7qU1sW4zB8eF2hK5mP9rT3uX6aD0gG4jL7nQ1sV5yB8eH2kM5pS9tW2zC6fF0jJ3mM7pQ0sU4wX7zA1cD5gH8kL2nP5rT9uW2yB6eE9hJ3kM6nQ0sT4wW7zZ1cC4fG8jK1mN5',
  aquilaSafari:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuD2sF6hJ9kL3nP7qT0wX4zA8cE1gH5jM8nQ2sV5yB9eF3hK6mP0rT4uX7aD1gG5jL8nQ2sU5wX9zA3cE6fH0jL4mP7rT1vY4bD8gG1jK5mN8qT2wZ5cE9fH3jL6mP0sV3yB7eG1hK4nQ8tW1zC5fF8jJ2mM5pQ9sU3wX6zA0cD4gH7kL1nP4rT8uW1yB5eE8hJ2kM',
  wildlifeSavanna:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuC1eG5hJ8kM2nQ6sT9wX3zA7cD0fH4jL7mP1rT5vY8bE2gH5jK9mN3qT6wZ0cE4fH7jL1mP4sV8yB2eG5hK9nQ2tW6zC0fF3jJ7mM0pQ4sU7wX1zA5cD8gH2kL5nP9rT2uW6yB0eE3hJ7kM0nQ4sT8wW1zZ5cC8fG2jK5mN9qT3wX6zA0cE4fH7jL1mP4rS8vV1yY',
  mountainAdventure:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuB8dF2gH5jL9mP3rT6vY0bD4gG7jK1mN5qT8wZ2cE5fH9jL3mP6sV0yB4eG7hK1nQ4tW8zC2fF5jJ9mM2pQ6sU0wX3zA7cD1gH4kL8nP1rT5uW9yB2eE6hJ9kM3nQ7sT0wW4zZ7cC1fG4jK8mN2qT5wX9zA2cE6fH9jL3mP7rS0vV4yY7bB1eE5hH8kK2nN5qQ9',
};

export const GROUP2AFRICA_CONFIG: {
  currency: string;
  currencySymbol: string;
  /** Fixed base private vehicle & driver-guide charge per tour/day (ZAR) */
  transportBaseCharge: number;
  /** Additional route/fuel allowance per selected attraction stop after the first stop (ZAR) — configurable assumption */
  additionalStopCharge: number;
  /** Percentage variance used to display an indicative low-to-high estimate range */
  estimateVariancePercent: number;
  /** Optional Silver package restaurant lunch add-on per person (ZAR) */
  optionalSilverLunchAdult: number;
  optionalSilverLunchChild: number;
  optionalLunchAdult: number;
  optionalLunchChild: number;
  packages: Record<PackageId, PackageConfig>;
  categories: CategoryConfig[];
} = {
  currency: 'ZAR',
  currencySymbol: 'R',
  transportBaseCharge: 1850,
  additionalStopCharge: 250,
  estimateVariancePercent: 0.1,
  optionalSilverLunchAdult: 420,
  optionalSilverLunchChild: 240,
  optionalLunchAdult: 420,
  optionalLunchChild: 240,

  packages: {
    gold: {
      id: 'gold',
      name: 'Gold Package',
      tierLabel: 'All-Inclusive Luxury',
      tagline: 'All-Inclusive Luxury',
      badgeText: 'Most Comprehensive',
      shortSummary: 'Private luxury touring with entrance tickets, curated activities, refreshments, and lunch included.',
      summary: 'Private luxury touring with entrance tickets, curated activities, refreshments, and lunch included.',
      description:
        'Our flagship all-inclusive experience. Designed for travellers who prefer seamless comfort with private executive transport, onboard refreshments, priority attraction admissions, curated activities, and a full sit-down restaurant or vineyard lunch included.',
      highlights: [
        { label: 'Private air-conditioned luxury vehicle & fuel', included: true },
        { label: 'Included attraction entrance tickets & curated activities', included: true },
        { label: 'Sit-down lunch at a selected restaurant or wine estate', included: true },
      ],
      packageFeeAdult: 1650,
      packageFeeChild: 950,
      lunchAllowanceAdult: 520,
      lunchAllowanceChild: 290,
      includesEntranceTickets: true,
      includesCuratedExperiences: true,
      includesLunch: true,
      inclusions: [
        'Private air-conditioned luxury vehicle & fuel',
        'Dedicated registered specialist tour guide',
        'Hotel or accommodation pickup & drop-off',
        'Bottled water, soft drinks & curated onboard snacks',
        'Included attraction entrance tickets for selected stops',
        'Included curated activities & standard tastings',
        'Sit-down lunch at a selected restaurant or wine estate',
        'Full concierge itinerary coordination',
      ],
      exclusions: [
        'Premium vintage wine purchases & gratuities',
        'Personal shopping & travel insurance',
      ],
    },
    silver: {
      id: 'silver',
      name: 'Silver Package',
      tierLabel: 'Comfort & Admissions',
      tagline: 'Comfort & Admissions',
      badgeText: 'Popular Choice',
      shortSummary: 'Private guided transport with bottled water, snacks, and standard attraction entrance tickets included.',
      summary: 'Private guided transport with bottled water, snacks, and standard attraction entrance tickets included.',
      description:
        'A balanced comfort package combining private guided transport, hotel transfers, onboard refreshments, and standard attraction entrance tickets—while leaving dining and optional specialist activities flexible.',
      highlights: [
        { label: 'Private air-conditioned touring vehicle & driver-guide', included: true },
        { label: 'Complimentary bottled water & light onboard snacks', included: true },
        { label: 'Standard attraction entrance tickets included', included: true },
      ],
      packageFeeAdult: 850,
      packageFeeChild: 450,
      lunchAllowanceAdult: 0,
      lunchAllowanceChild: 0,
      includesEntranceTickets: true,
      includesCuratedExperiences: false,
      includesLunch: false,
      inclusions: [
        'Private air-conditioned touring vehicle & fuel',
        'Professional driver-guide throughout the journey',
        'Hotel or accommodation pickup & drop-off',
        'Complimentary bottled water & light onboard snacks',
        'Standard attraction entrance tickets for selected stops',
      ],
      exclusions: [
        'Restaurant lunch & beverages (can be added or paid directly)',
        'Optional premium activities, tastings & specialist add-ons',
        'Gratuities & personal expenses',
      ],
    },
    bronze: {
      id: 'bronze',
      name: 'Bronze Package',
      tierLabel: 'Transport-Only Flexible',
      tagline: 'Transport-Only Flexible',
      badgeText: 'Maximum Flexibility',
      shortSummary: 'Private vehicle and professional driver-guide only. Pay attraction tickets and meals directly on the day.',
      summary: 'Private vehicle and professional driver-guide only. Pay attraction tickets and meals directly on the day.',
      description:
        'Ideal for independent-minded travellers who want reliable private point-to-point touring transport and a knowledgeable local driver, while choosing and paying for entrance tickets, activities, and meals directly at each stop.',
      highlights: [
        { label: 'Private air-conditioned vehicle & driver-guide', included: true },
        { label: 'Hotel pickup & drop-off across your chosen stops', included: true },
        { label: 'Attraction entrance tickets & meals paid at venues', included: false },
      ],
      packageFeeAdult: 0,
      packageFeeChild: 0,
      lunchAllowanceAdult: 0,
      lunchAllowanceChild: 0,
      includesEntranceTickets: false,
      includesCuratedExperiences: false,
      includesLunch: false,
      inclusions: [
        'Private air-conditioned vehicle & fuel for your route',
        'Professional driver / route coordinator',
        'Hotel or accommodation pickup & drop-off',
        'Flexible custom route scheduling across your chosen stops',
      ],
      exclusions: [
        'All attraction entrance fees (paid directly at venues)',
        'All guided activities, tastings, cruises & safari game drives',
        'Lunch, refreshments, bottled water & snacks',
        'Gratuities & personal expenses',
      ],
    },
  },

  categories: [
    // =========================================================================
    // 1. CAPE TOWN CITY TOUR
    // =========================================================================
    {
      id: 'city',
      title: 'Cape Town City Tour',
      subtitle: 'Iconic mountain vistas, colourful heritage quarters, museums, and harbourfront highlights.',
      icon: 'location_city',
      activities: [
        {
          id: 'table-mountain',
          categoryId: 'city',
          name: 'Table Mountain Aerial Cableway',
          description: 'Ascend to the summit of Table Mountain in the rotating cable car for panoramic 360-degree views across Cape Town, Robben Island, and the Atlantic Seaboard.',
          pricingType: 'standard_entrance',
          adultPrice: 430,
          childPrice: 215,
          fastTrackSupplement: 520,
          duration: '1.5 – 2 hours',
          availabilityNote: 'Weather-dependent operation; priority fast-track upgrade available.',
          image: ACTIVITY_IMAGES.tableMountain,
          alt: 'Table Mountain Aerial Cableway and summit overlooking Cape Town',
        },
        {
          id: 'bo-kaap',
          categoryId: 'city',
          name: 'Bo-Kaap Heritage Quarter Walk',
          description: 'Guided walk along the cobblestoned streets and brightly painted houses of the historic Cape Malay quarter, exploring local spice shops and cultural heritage.',
          pricingType: 'free_sightseeing',
          adultPrice: 0,
          childPrice: 0,
          duration: '45 mins',
          image: ACTIVITY_IMAGES.boKaapHouses,
          alt: 'Brightly painted historic houses in Bo-Kaap, Cape Town',
        },
        {
          id: 'greenmarket-square',
          categoryId: 'city',
          name: 'Greenmarket Square',
          description: 'Explore one of Cape Town’s oldest public squares, browsing open-air African craft stalls, beadwork, paintings, and historic civic architecture.',
          pricingType: 'free_sightseeing',
          adultPrice: 0,
          childPrice: 0,
          duration: '45 mins',
          image: ACTIVITY_IMAGES.boKaapHouses,
          alt: 'Historic Cape Town streets and vibrant open-air craft market square',
        },
        {
          id: 'companys-garden',
          categoryId: 'city',
          name: 'Company’s Garden & Historic Precinct',
          description: 'Stroll through the 17th-century botanical oasis in the heart of the city, flanked by the Houses of Parliament, Iziko Museum, and historic oak avenues.',
          pricingType: 'free_sightseeing',
          adultPrice: 0,
          childPrice: 0,
          duration: '45 mins',
          image: ACTIVITY_IMAGES.tableMountain,
          alt: 'Company’s Garden avenues with Table Mountain backdrop',
        },
        {
          id: 'va-waterfront',
          categoryId: 'city',
          name: 'V&A Waterfront Harbour Precinct',
          description: 'Visit South Africa’s most celebrated working harbour precinct for ocean views, artisan markets, craft design studios, and waterfront dining.',
          pricingType: 'free_sightseeing',
          adultPrice: 0,
          childPrice: 0,
          duration: '1 – 1.5 hours',
          image: ACTIVITY_IMAGES.heroCapeTown,
          alt: 'Cape Town Atlantic coastline and harbour precinct',
        },
        {
          id: 'robben-island',
          categoryId: 'city',
          name: 'Robben Island Museum Ferry & Guided Tour',
          description: 'Return ferry crossing from the Nelson Mandela Gateway followed by an official guided tour of the UNESCO World Heritage island and former prison cell.',
          pricingType: 'specialist_addon',
          adultPrice: 600,
          childPrice: 310,
          duration: '3.5 – 4 hours',
          availabilityNote: 'Requires advance passport/ID booking and favourable sea conditions.',
          image: ACTIVITY_IMAGES.heroCapeTown,
          alt: 'Table Bay ocean crossing towards Robben Island',
        },
        {
          id: 'castle-good-hope',
          categoryId: 'city',
          name: 'Castle of Good Hope',
          description: 'Step inside South Africa’s oldest surviving colonial building (1666), featuring bastion walls, military history exhibitions, and the William Fehr Collection.',
          pricingType: 'standard_entrance',
          adultPrice: 110,
          childPrice: 55,
          duration: '1 hour',
          image: ACTIVITY_IMAGES.boKaapHouses,
          alt: 'Historic Cape Town heritage architecture at the Castle of Good Hope',
        },
        {
          id: 'district-six',
          categoryId: 'city',
          name: 'District Six Museum',
          description: 'Deeply moving cultural museum preserving the memories, photographs, and personal stories of the vibrant inner-city community forcibly relocated during apartheid.',
          pricingType: 'standard_entrance',
          adultPrice: 110,
          childPrice: 60,
          duration: '1 hour',
          availabilityNote: 'Closed on Sundays.',
          image: ACTIVITY_IMAGES.boKaapHouses,
          alt: 'Cape Town cultural heritage district and museum',
        },
        {
          id: 'kirstenbosch',
          categoryId: 'city',
          name: 'Kirstenbosch National Botanical Garden',
          description: 'Walk the Boomslang canopy walkway and explore indigenous Cape fynbos, proteas, and cycad amphitheatres on the eastern slopes of Table Mountain.',
          pricingType: 'standard_entrance',
          adultPrice: 230,
          childPrice: 60,
          duration: '1.5 hours',
          image: ACTIVITY_IMAGES.tableMountain,
          alt: 'Kirstenbosch botanical slopes beneath Table Mountain',
        },
        {
          id: 'camps-bay',
          categoryId: 'city',
          name: 'Camps Bay Promenade & Twelve Apostles',
          description: 'Scenic coastal pause along the palm-lined white sands of Camps Bay with dramatic views of the Twelve Apostles mountain buttresses.',
          pricingType: 'free_sightseeing',
          adultPrice: 0,
          childPrice: 0,
          duration: '45 mins',
          image: ACTIVITY_IMAGES.campsBay,
          alt: 'Camps Bay beach and the Twelve Apostles mountain range',
        },
        {
          id: 'clifton-beaches',
          categoryId: 'city',
          name: 'Clifton Beaches Viewpoint',
          description: 'Take in the sheltered granite coves and turquoise Atlantic waters of Clifton’s four beaches along Victoria Road.',
          pricingType: 'free_sightseeing',
          adultPrice: 0,
          childPrice: 0,
          duration: '30 mins',
          image: ACTIVITY_IMAGES.campsBay,
          alt: 'Clifton coves and Atlantic Seaboard coastline',
        },
      ],
    },

    // =========================================================================
    // 2. CAPE PENINSULA TOUR
    // =========================================================================
    {
      id: 'peninsula',
      title: 'Cape Peninsula Tour',
      subtitle: 'Dramatic cliffside drives, Cape fur seals, Cape Point nature reserve, and Boulders Beach penguins.',
      icon: 'landscape',
      activities: [
        {
          id: 'hout-bay',
          categoryId: 'peninsula',
          name: 'Hout Bay Harbour & Mariner’s Wharf',
          description: 'Explore the picturesque fishing harbour of Hout Bay, watch colourful trawlers return, and browse fresh seafood and craft stalls.',
          pricingType: 'free_sightseeing',
          adultPrice: 0,
          childPrice: 0,
          duration: '45 mins',
          image: ACTIVITY_IMAGES.capePointCoastalRoad,
          alt: 'Hout Bay harbour and surrounding coastal peaks',
        },
        {
          id: 'seal-island',
          categoryId: 'peninsula',
          name: 'Seal Island Boat Cruise (Duiker Island)',
          description: 'Embark on a scenic harbour boat excursion from Hout Bay to view thousands of Cape fur seals basking and swimming around Duiker Island.',
          pricingType: 'premium_experience',
          adultPrice: 160,
          childPrice: 85,
          duration: '45 mins',
          availabilityNote: 'Subject to ocean swell conditions.',
          image: ACTIVITY_IMAGES.capePointCoastalRoad,
          alt: 'Coastal boat cruise along the Cape Peninsula',
        },
        {
          id: 'chapmans-peak',
          categoryId: 'peninsula',
          name: 'Chapman’s Peak Scenic Drive',
          description: 'Travel one of the world’s most breathtaking cliffside coastal roads carved into the vertical rock face between Hout Bay and Noordhoek, including toll access and photo lookouts.',
          pricingType: 'standard_entrance',
          adultPrice: 65,
          childPrice: 0,
          duration: '30 – 45 mins',
          image: ACTIVITY_IMAGES.capePointCoastalRoad,
          alt: 'Chapman’s Peak Drive carved into the Atlantic cliffs',
        },
        {
          id: 'noordhoek',
          categoryId: 'peninsula',
          name: 'Noordhoek Panorama & Farm Village',
          description: 'Stop above the sweeping 8-kilometre white beach of Long Beach in Noordhoek and enjoy the relaxed village atmosphere and artisanal coffee roastery.',
          pricingType: 'free_sightseeing',
          adultPrice: 0,
          childPrice: 0,
          duration: '45 mins',
          image: ACTIVITY_IMAGES.capePointCoastalRoad,
          alt: 'Sweeping coastal view across Noordhoek beach',
        },
        {
          id: 'cape-point',
          categoryId: 'peninsula',
          name: 'Cape Point Nature Reserve (Table Mountain National Park)',
          description: 'Enter the southern section of Table Mountain National Park where towering sea cliffs, endemic fynbos, ostriches, and bontebok meet the open ocean.',
          pricingType: 'standard_entrance',
          adultPrice: 455,
          childPrice: 225,
          duration: '1.5 – 2 hours',
          recommendedWith: ['cape-of-good-hope', 'flying-dutchman'],
          image: ACTIVITY_IMAGES.capePointCoastalRoad,
          alt: 'Dramatic sea cliffs at Cape Point Nature Reserve',
        },
        {
          id: 'cape-of-good-hope',
          categoryId: 'peninsula',
          name: 'Cape of Good Hope Landmark Sign',
          description: 'Visit the famous wooden landmark sign at the most south-westerly point of the African continent for photographs along the rocky Atlantic shoreline.',
          pricingType: 'free_sightseeing',
          adultPrice: 0,
          childPrice: 0,
          duration: '30 mins',
          availabilityNote: 'Located inside Cape Point Nature Reserve.',
          image: ACTIVITY_IMAGES.capePointCoastalRoad,
          alt: 'Rocky shoreline at the Cape of Good Hope',
        },
        {
          id: 'flying-dutchman',
          categoryId: 'peninsula',
          name: 'Flying Dutchman Funicular to Upper Lighthouse',
          description: 'Ride the scenic rail funicular up to the historic old Cape Point lighthouse for commanding views over False Bay and the Atlantic Ocean.',
          pricingType: 'premium_experience',
          adultPrice: 110,
          childPrice: 55,
          duration: '30 mins',
          image: ACTIVITY_IMAGES.capePointCoastalRoad,
          alt: 'Cape Point upper lighthouse headland overlooking False Bay',
        },
        {
          id: 'boulders-beach',
          categoryId: 'peninsula',
          name: 'Boulders Beach Penguin Colony',
          description: 'Follow sheltered boardwalks above crystal-clear coves and giant granite boulders to observe the famous endangered African penguin colony up close.',
          pricingType: 'standard_entrance',
          adultPrice: 215,
          childPrice: 105,
          duration: '1 hour',
          image: ACTIVITY_IMAGES.bouldersBeach,
          alt: 'African penguins on the granite boulders of Boulders Beach',
        },
        {
          id: 'simons-town',
          categoryId: 'peninsula',
          name: 'Simon’s Town Historic Naval Mile',
          description: 'Explore the Victorian architecture, naval maritime heritage, and Jubilee Square statue of Just Nuisance along False Bay.',
          pricingType: 'free_sightseeing',
          adultPrice: 0,
          childPrice: 0,
          duration: '45 mins',
          image: ACTIVITY_IMAGES.bouldersBeach,
          alt: 'False Bay coastline near Simon’s Town and Boulders Beach',
        },
        {
          id: 'muizenberg',
          categoryId: 'peninsula',
          name: 'Muizenberg Colourful Beach Huts',
          description: 'Photo stop at the iconic brightly painted Victorian bathing boxes lining Muizenberg’s gentle surfing beach.',
          pricingType: 'free_sightseeing',
          adultPrice: 0,
          childPrice: 0,
          duration: '30 mins',
          image: ACTIVITY_IMAGES.campsBay,
          alt: 'Cape Peninsula sandy beach and coastal skyline',
        },
      ],
    },

    // =========================================================================
    // 3. CAPE WINELANDS TOUR
    // =========================================================================
    {
      id: 'winelands',
      title: 'Cape Winelands Tour',
      subtitle: 'Historic Cape Dutch valleys, award-winning cellar tastings, culinary pairings, and wildlife sanctuaries.',
      icon: 'wine_bar',
      activities: [
        {
          id: 'stellenbosch',
          categoryId: 'winelands',
          name: 'Stellenbosch Wine Valley Drive',
          description: 'Tour the mountain-framed vineyards and historic Cape Dutch estates of South Africa’s premier wine route around Stellenbosch.',
          pricingType: 'free_sightseeing',
          adultPrice: 0,
          childPrice: 0,
          duration: '1 hour',
          image: ACTIVITY_IMAGES.stellenboschVineyards,
          alt: 'Stellenbosch Wine Valley vineyards framed by Jonkershoek mountains',
        },
        {
          id: 'franschhoek',
          categoryId: 'winelands',
          name: 'Franschhoek French Huguenot Village',
          description: 'Explore the boutique galleries, cafés, Huguenot Memorial precinct, and mountain vistas of South Africa’s gourmet capital in Franschhoek.',
          pricingType: 'free_sightseeing',
          adultPrice: 0,
          childPrice: 0,
          duration: '1 hour',
          image: ACTIVITY_IMAGES.franschhoekValleyTram,
          alt: 'Franschhoek valley vineyards and French Huguenot heritage village',
        },
        {
          id: 'paarl',
          categoryId: 'winelands',
          name: 'Paarl Valley & Granite Domes Route',
          description: 'Scenic journey through the sun-drenched Paarl valley beneath the giant Paarl Rock granite domes, home to historic wine estates and the Afrikaans Language Monument viewpoint.',
          pricingType: 'free_sightseeing',
          adultPrice: 0,
          childPrice: 0,
          duration: '45 mins',
          image: ACTIVITY_IMAGES.paarlValleyEstates,
          alt: 'Paarl Valley wine estates and culinary heritage in the Cape Winelands',
        },
        {
          id: 'wine-tasting',
          categoryId: 'winelands',
          name: 'Signature Estate Wine Tasting',
          description: 'Guided tasting of flagship red, white, and Cap Classique sparkling wines at a leading Stellenbosch, Franschhoek, or Paarl estate (non-alcoholic grape flight for children).',
          pricingType: 'premium_experience',
          adultPrice: 220,
          childPrice: 90,
          duration: '1 hour',
          ageRestriction: 'Alcohol served strictly to guests 18+.',
          image: ACTIVITY_IMAGES.paarlValleyEstates,
          alt: 'Curated wine tasting flight at a Cape Winelands estate',
        },
        {
          id: 'cellar-tours',
          categoryId: 'winelands',
          name: 'Guided Working Wine Cellar & Barrel Tour',
          description: 'Go behind the scenes with an estate winemaker or sommelier to explore fermentation cellars, French oak barrel maturation halls, and viticulture practices.',
          pricingType: 'premium_experience',
          adultPrice: 280,
          childPrice: 120,
          duration: '1 hour',
          image: ACTIVITY_IMAGES.stellenboschVineyards,
          alt: 'Historic Cape Winelands estate and barrel maturation cellar',
        },
        {
          id: 'wine-food-pairing',
          categoryId: 'winelands',
          name: 'Artisanal Cheese, Chocolate & Wine Pairing',
          description: 'Indulge in a curated sensory pairing matching local farm cheeses, charcuterie, biltong, or handcrafted Belgian-style chocolates with estate wines.',
          pricingType: 'premium_experience',
          adultPrice: 340,
          childPrice: 160,
          duration: '1 – 1.5 hours',
          image: ACTIVITY_IMAGES.paarlValleyEstates,
          alt: 'Artisanal food and wine pairing board in the Cape Winelands',
        },
        {
          id: 'vineyard-lunch',
          categoryId: 'winelands',
          name: 'Vineyard Estate Restaurant Lunch Experience',
          description: 'Relax over a seasonal farm-to-table lunch overlooking rolling vineyards and mountain peaks (automatically included in Gold Package).',
          pricingType: 'specialist_addon',
          adultPrice: 550,
          childPrice: 280,
          duration: '1.5 – 2 hours',
          availabilityNote: 'Included in Gold Package; optional dining reservation in Silver & Bronze.',
          image: ACTIVITY_IMAGES.paarlValleyEstates,
          alt: 'Farm-to-table vineyard dining terrace in the Cape Winelands',
        },
        {
          id: 'franschhoek-wine-tram',
          categoryId: 'winelands',
          name: 'Franschhoek Wine Tram Hop-On Experience',
          description: 'Ride the open-sided double-decker tram and vintage tram-bus along historic tracks winding directly through picturesque Franschhoek vineyards.',
          pricingType: 'specialist_addon',
          adultPrice: 350,
          childPrice: 140,
          duration: '2.5 – 3 hours',
          image: ACTIVITY_IMAGES.franschhoekValleyTram,
          alt: 'Franschhoek Wine Tram travelling through valley vineyards',
        },
        {
          id: 'historical-stellenbosch',
          categoryId: 'winelands',
          name: 'Historical Stellenbosch Oak-Lined Walking Tour',
          description: 'Explore Dorp Street, the Village Museum precinct, and whitewashed 18th-century Cape Dutch architecture in South Africa’s second-oldest town.',
          pricingType: 'standard_entrance',
          adultPrice: 140,
          childPrice: 70,
          duration: '1 hour',
          image: ACTIVITY_IMAGES.stellenboschVineyards,
          alt: 'Oak-lined Cape Dutch heritage streets and estates in Stellenbosch',
        },
        {
          id: 'local-markets',
          categoryId: 'winelands',
          name: 'Winelands Farm & Craft Market Visit',
          description: 'Browse seasonal weekend country markets for artisanal preserves, olive oils, leatherwork, and live acoustic music under the oaks.',
          pricingType: 'free_sightseeing',
          adultPrice: 0,
          childPrice: 0,
          duration: '1 hour',
          availabilityNote: 'Best enjoyed on Saturdays and Sundays.',
          image: ACTIVITY_IMAGES.romanticWinelands,
          alt: 'Countryside market and vineyard scenery in the Cape Winelands',
        },
        {
          id: 'drakenstein-lion-park',
          categoryId: 'winelands',
          name: 'Drakenstein Lion Park Sanctuary',
          description: 'Visit the ethical lifelong sanctuary in the Cape Winelands providing a safe home for rescued lions in spacious natural enclosures.',
          pricingType: 'standard_entrance',
          adultPrice: 190,
          childPrice: 95,
          duration: '1 hour',
          image: ACTIVITY_IMAGES.wildlifeSavanna,
          alt: 'Rescued lions at Drakenstein Lion Park Sanctuary',
        },
        {
          id: 'wildlife-sanctuaries',
          categoryId: 'winelands',
          name: 'Winelands Cheetah Outreach & Raptor Sanctuary',
          description: 'Educational conservation visit supporting indigenous birds of prey, owls, and cheetah preservation programmes in the Western Cape.',
          pricingType: 'standard_entrance',
          adultPrice: 210,
          childPrice: 110,
          duration: '1 hour',
          image: ACTIVITY_IMAGES.wildlifeSavanna,
          alt: 'Wildlife conservation sanctuary in the Western Cape',
        },
      ],
    },

    // =========================================================================
    // 4. SAFARI & WILDLIFE EXPERIENCES
    // =========================================================================
    {
      id: 'safari',
      title: 'Safari & Wildlife Experiences',
      subtitle: 'Big Five private game reserves, open 4x4 safari drives, horseback trails, and overnight bush lodges.',
      icon: 'pets',
      activities: [
        {
          id: 'aquila-half-day',
          categoryId: 'safari',
          name: 'Aquila Private Game Reserve Half-Day Safari',
          description: 'Morning or afternoon 2-to-3-hour open 4x4 game drive led by an experienced field ranger in a 10,000-hectare Karoo conservancy, including welcome drinks.',
          pricingType: 'specialist_addon',
          adultPrice: 1790,
          childPrice: 895,
          duration: 'Half day (approx. 5–6 hours incl. transfer)',
          image: ACTIVITY_IMAGES.aquilaSafari,
          alt: 'Open 4x4 safari game drive at Aquila Private Game Reserve',
        },
        {
          id: 'aquila-full-day',
          categoryId: 'safari',
          name: 'Aquila Private Game Reserve Full-Day Safari',
          description: 'Comprehensive full-day Big Five safari experience with welcome refreshments, buffet meals at the reserve lodge, extended 4x4 game drive, and leisure time by the pool.',
          pricingType: 'specialist_addon',
          adultPrice: 2390,
          childPrice: 1195,
          duration: 'Full day (approx. 8–9 hours)',
          image: ACTIVITY_IMAGES.aquilaSafari,
          alt: 'Full-day Big Five safari experience at Aquila Private Game Reserve',
        },
        {
          id: 'big-five-game-drive',
          categoryId: 'safari',
          name: 'Guided Big Five 4x4 Game Drive',
          description: 'Track lion, elephant, buffalo, rhino, and leopard across natural Karoo and fynbos bushveld aboard an open-top safari vehicle with a ranger.',
          pricingType: 'specialist_addon',
          adultPrice: 1650,
          childPrice: 825,
          duration: '3 hours on reserve',
          image: ACTIVITY_IMAGES.wildlifeSavanna,
          alt: 'Elephants and wildlife spotted on a Big Five game drive',
        },
        {
          id: 'quad-bike-safari',
          categoryId: 'safari',
          name: 'Outback Quad Bike Wildlife Trail',
          description: 'Guided all-terrain quad bike trail weaving right alongside giraffe, zebra, wildebeest, and springbok across rugged reserve trails.',
          pricingType: 'specialist_addon',
          adultPrice: 1950,
          childPrice: 0,
          duration: '1.5 – 2 hours',
          ageRestriction: 'Minimum age 16 years for quad bike riders.',
          image: ACTIVITY_IMAGES.mountainAdventure,
          alt: 'Guided off-road quad bike trail through African reserve landscape',
        },
        {
          id: 'horseback-safari',
          categoryId: 'safari',
          name: 'Guided Horseback Bushveld Safari',
          description: 'Quietly approach plains game on horseback with experienced outriders for an intimate, low-impact wildlife encounter in the Karoo.',
          pricingType: 'specialist_addon',
          adultPrice: 1750,
          childPrice: 0,
          duration: '1.5 – 2 hours',
          ageRestriction: 'Minimum age 14 years.',
          image: ACTIVITY_IMAGES.wildlifeSavanna,
          alt: 'Guided horseback safari across the South African bushveld',
        },
        {
          id: 'safari-lunch',
          categoryId: 'safari',
          name: 'Safari Boma & Bush Lodge Buffet Lunch',
          description: 'Generous South African bush lodge lunch featuring local roasts, salads, and traditional desserts overlooking the reserve watering hole.',
          pricingType: 'premium_experience',
          adultPrice: 460,
          childPrice: 230,
          duration: '1.5 hours',
          availabilityNote: 'Included in Gold Package & Full-Day Safari.',
          image: ACTIVITY_IMAGES.paarlValleyEstates,
          alt: 'Safari lodge dining experience in South Africa',
        },
        {
          id: 'overnight-safari',
          categoryId: 'safari',
          name: 'Overnight Luxury Safari Lodge Extension',
          description: 'Extend your day trip into an overnight bush escape including sunset and sunrise game drives, stargazing around the boma fire, dinner, and breakfast.',
          pricingType: 'specialist_addon',
          adultPrice: 4450,
          childPrice: 2225,
          duration: '2 Days / 1 Night',
          image: ACTIVITY_IMAGES.aquilaSafari,
          alt: 'Overnight luxury safari lodge and sunset game drive',
        },
        {
          id: 'private-safari-transfers',
          categoryId: 'safari',
          name: 'Long-Distance Private Reserve Road Transfer Supplement',
          description: 'Dedicated long-distance private touring vehicle supplement for journeys travelling deep into the Klein Karoo and private game reserves (approx. 2 hours each way from Cape Town).',
          pricingType: 'standard_entrance',
          adultPrice: 450,
          childPrice: 225,
          duration: 'Round-trip scenic Hex River pass transfer',
          image: ACTIVITY_IMAGES.heroCapeTown,
          alt: 'Scenic private road transfer across the Western Cape mountain passes',
        },
      ],
    },

    // =========================================================================
    // 5. REST OF AFRICA & SOUTHERN AFRICAN EXTENSIONS
    // =========================================================================
    {
      id: 'rest-of-africa',
      title: 'Rest of Africa & Regional Journeys',
      subtitle: 'Tailor-made extensions across the Garden Route, Kruger, Victoria Falls, Namibia, Botswana, and East Africa.',
      icon: 'public',
      activities: [
        {
          id: 'garden-route-journey',
          categoryId: 'rest-of-africa',
          name: 'Garden Route & Tsitsikamma Coastal Journey',
          description: 'Multi-day scenic journey connecting Mossel Bay, Wilderness, Knysna Lagoon, Plettenberg Bay, and the indigenous forests of Tsitsikamma.',
          pricingType: 'specialist_addon',
          adultPrice: 0,
          childPrice: 0,
          rateTbc: true,
          duration: '3 – 6 days recommended',
          availabilityNote: 'Custom regional itinerary priced according to travel dates and lodge selection.',
          image: ACTIVITY_IMAGES.capePointCoastalRoad,
          alt: 'Dramatic Southern African coastal road and ocean cliffs along the Garden Route',
        },
        {
          id: 'kruger-greater-safari',
          categoryId: 'rest-of-africa',
          name: 'Kruger National Park & Private Reserves Safari',
          description: 'Fly-in or overland safari to the Greater Kruger ecosystem (Sabi Sand, Timbavati, or Kruger National Park) for premier Big Five wildlife tracking.',
          pricingType: 'specialist_addon',
          adultPrice: 0,
          childPrice: 0,
          rateTbc: true,
          duration: '3 – 5 days recommended',
          availabilityNote: 'Custom safari quotation including domestic flights, lodge board, and game drives.',
          image: ACTIVITY_IMAGES.aquilaSafari,
          alt: 'Guided Big Five safari game drive in South Africa',
        },
        {
          id: 'victoria-falls-extension',
          categoryId: 'rest-of-africa',
          name: 'Victoria Falls & Zambezi River Extension',
          description: 'Visit Mosi-oa-Tunya (The Smoke That Thunders) in Zimbabwe or Zambia with guided rainforest walks, Zambezi sunset cruises, and regional transfers.',
          pricingType: 'specialist_addon',
          adultPrice: 0,
          childPrice: 0,
          rateTbc: true,
          duration: '2 – 4 days recommended',
          availabilityNote: 'Cross-border regional package priced upon inquiry.',
          image: ACTIVITY_IMAGES.mountainAdventure,
          alt: 'African gorge, waterfalls, and mountain adventure landscape',
        },
        {
          id: 'namibia-desert-coast',
          categoryId: 'rest-of-africa',
          name: 'Namibia Sossusvlei Dunes & Etosha Safari',
          description: 'Experience the towering red desert dunes of Sossusvlei, Swakopmund’s Atlantic coast, and wildlife waterholes in Etosha National Park.',
          pricingType: 'specialist_addon',
          adultPrice: 0,
          childPrice: 0,
          rateTbc: true,
          duration: '4 – 7 days recommended',
          availabilityNote: 'Tailored regional itinerary priced upon inquiry.',
          image: ACTIVITY_IMAGES.wildlifeSavanna,
          alt: 'Southern African desert savanna and wildlife horizon',
        },
        {
          id: 'botswana-okavango-chobe',
          categoryId: 'rest-of-africa',
          name: 'Botswana Okavango Delta & Chobe River Safari',
          description: 'Explore mokoro waterways in the Okavango Delta and witness large elephant herds along the Chobe Riverfront in northern Botswana.',
          pricingType: 'specialist_addon',
          adultPrice: 0,
          childPrice: 0,
          rateTbc: true,
          duration: '3 – 6 days recommended',
          availabilityNote: 'Tailored regional safari quotation prepared upon inquiry.',
          image: ACTIVITY_IMAGES.wildlifeSavanna,
          alt: 'African elephants and wildlife in Botswana savanna',
        },
        {
          id: 'east-africa-migration',
          categoryId: 'rest-of-africa',
          name: 'East Africa Safari (Kenya & Tanzania)',
          description: 'Tailor-made East African safari circuits across the Serengeti, Ngorongoro Crater, and Maasai Mara with private 4x4 safari guides.',
          pricingType: 'specialist_addon',
          adultPrice: 0,
          childPrice: 0,
          rateTbc: true,
          duration: '5 – 8 days recommended',
          availabilityNote: 'International multi-country quotation prepared upon inquiry.',
          image: ACTIVITY_IMAGES.wildlifeSavanna,
          alt: 'East African savanna plains and wildlife',
        },
      ],
    },
  ],
};

/**
 * Helper to look up canonical ActivityConfig objects by their explicit IDs across all categories.
 */
export function getActivitiesByIds(activityIds: string[]): ActivityConfig[] {
  const index = new Map<string, ActivityConfig>();
  for (const cat of GROUP2AFRICA_CONFIG.categories) {
    for (const act of cat.activities) {
      index.set(act.id, act);
    }
  }
  const results: ActivityConfig[] = [];
  for (const id of activityIds) {
    const found = index.get(id);
    if (found) {
      results.push(found);
    }
  }
  return results;
}

/**
 * Formats an indicative low-to-high range around an amount using `estimateVariancePercent`.
 */
export function makeEstimateRange(amount: number): EstimateRange {
  const variance = GROUP2AFRICA_CONFIG.estimateVariancePercent;
  return {
    low: Math.max(0, Math.floor((amount * (1 - variance)) / 10) * 10),
    high: Math.ceil((amount * (1 + variance)) / 10) * 10,
  };
}

/**
 * Formats an EstimateRange as "R X,XXX – R Y,YYY".
 */
export function formatEstimateRange(range: EstimateRange): string {
  return `${formatZar(range.low)} – ${formatZar(range.high)}`;
}

/**
 * Returns the plain-language pricing status label for an activity under a chosen package tier.
 */
export function getActivityPricingStatusLabel(activity: ActivityConfig, packageId: PackageId): string {
  if (activity.rateTbc) {
    return 'To be confirmed';
  }
  if (activity.pricingType === 'free_sightseeing') {
    return 'No admission fee';
  }
  if (packageId === 'bronze') {
    return 'Paid directly at venue';
  }
  if (packageId === 'gold') {
    if (activity.pricingType === 'standard_entrance' || activity.pricingType === 'premium_experience') {
      return 'Included in Gold package';
    }
    return 'Optional specialist add-on';
  }
  // Silver
  if (activity.pricingType === 'standard_entrance') {
    return 'Standard admission included in Silver';
  }
  return 'Optional experience add-on';
}

/**
 * Single source of truth calculator for the Stage 2 & Stage 3 indicative range and itemised breakdown.
 * Enforces zero double-charging of included admissions for Gold and Silver packages.
 */
export function calculateIndicativeEstimate(
  availableActivities: ActivityConfig[],
  selectedIds: string[],
  packageId: PackageId,
  rawAdults: number,
  rawChildren: number
): IndicativeEstimateResult {
  const adults = Math.max(1, Math.min(50, Math.floor(rawAdults || 1)));
  const children = Math.max(0, Math.min(30, Math.floor(rawChildren || 0)));
  const packageConfig = GROUP2AFRICA_CONFIG.packages[packageId];

  const selected = availableActivities.filter((activity) => selectedIds.includes(activity.id));
  const selectedCount = selected.length;
  const additionalStopsCount = Math.max(0, selectedCount - 1);
  const transportBaseCharge = GROUP2AFRICA_CONFIG.transportBaseCharge;
  const additionalStopsCharge = additionalStopsCount * GROUP2AFRICA_CONFIG.additionalStopCharge;
  const transportTotal = transportBaseCharge + additionalStopsCharge;

  const packageFee =
    adults * packageConfig.packageFeeAdult + children * packageConfig.packageFeeChild;

  let includedActivityReferenceTotal = 0;
  let additionalServiceCosts = 0;
  let customerPayableCosts = 0;
  let hasTbcActivities = false;

  const activityLines: IndicativeActivityLineItem[] = selected.map((activity, index) => {
    const extraStopCharge = index > 0 ? GROUP2AFRICA_CONFIG.additionalStopCharge : 0;
    const statusLabel = getActivityPricingStatusLabel(activity, packageId);

    if (activity.rateTbc) {
      hasTbcActivities = true;
      return {
        activity,
        statusLabel,
        extraStopCharge,
        marginalG2ACost: 0,
        venuePayableCost: 0,
        includedReferenceValue: 0,
        isTbc: true,
        displayAmount: 'To be confirmed',
      };
    }

    if (activity.pricingType === 'free_sightseeing') {
      return {
        activity,
        statusLabel,
        extraStopCharge,
        marginalG2ACost: 0,
        venuePayableCost: 0,
        includedReferenceValue: 0,
        isTbc: false,
        displayAmount: 'No admission fee',
      };
    }

    const baseCost = adults * activity.adultPrice + children * activity.childPrice;

    if (packageId === 'bronze') {
      customerPayableCosts += baseCost;
      return {
        activity,
        statusLabel,
        extraStopCharge,
        marginalG2ACost: 0,
        venuePayableCost: baseCost,
        includedReferenceValue: 0,
        isTbc: false,
        displayAmount: `${formatEstimateRange(makeEstimateRange(baseCost))} (at venue)`,
      };
    }

    if (packageId === 'gold') {
      if (
        activity.pricingType === 'standard_entrance' ||
        activity.pricingType === 'premium_experience'
      ) {
        // Included in Gold package fee — NEVER double-charge
        includedActivityReferenceTotal += baseCost;
        return {
          activity,
          statusLabel,
          extraStopCharge,
          marginalG2ACost: 0,
          venuePayableCost: 0,
          includedReferenceValue: baseCost,
          isTbc: false,
          displayAmount: 'Included in Gold',
        };
      }
      // Specialist add-on
      additionalServiceCosts += baseCost;
      return {
        activity,
        statusLabel,
        extraStopCharge,
        marginalG2ACost: baseCost,
        venuePayableCost: 0,
        includedReferenceValue: 0,
        isTbc: false,
        displayAmount: formatEstimateRange(makeEstimateRange(baseCost)),
      };
    }

    // Silver package
    if (activity.pricingType === 'standard_entrance') {
      // Standard admission is included in Silver package fee — NEVER double-charge
      includedActivityReferenceTotal += baseCost;
      return {
        activity,
        statusLabel,
        extraStopCharge,
        marginalG2ACost: 0,
        venuePayableCost: 0,
        includedReferenceValue: baseCost,
        isTbc: false,
        displayAmount: 'Included in Silver',
      };
    }

    // Premium experience or specialist add-on in Silver
    additionalServiceCosts += baseCost;
    return {
      activity,
      statusLabel,
      extraStopCharge,
      marginalG2ACost: baseCost,
      venuePayableCost: 0,
      includedReferenceValue: 0,
      isTbc: false,
      displayAmount: formatEstimateRange(makeEstimateRange(baseCost)),
    };
  });

  // Service total never double-charges included admissions
  const serviceTotal = transportTotal + packageFee + additionalServiceCosts;
  const overallTotal = serviceTotal + customerPayableCosts;

  return {
    packageConfig,
    adults,
    children,
    selectedCount,
    hasTbcActivities,
    transportBaseCharge,
    additionalStopsCount,
    additionalStopsCharge,
    transportTotal,
    packageFee,
    includedActivityReferenceTotal,
    additionalServiceCosts,
    customerPayableCosts,
    serviceTotal,
    overallTotal,
    transportBaseRange: makeEstimateRange(transportBaseCharge),
    additionalStopsRange: makeEstimateRange(additionalStopsCharge),
    packageFeeRange: makeEstimateRange(packageFee),
    serviceRange: makeEstimateRange(serviceTotal),
    venueRange: makeEstimateRange(customerPayableCosts),
    overallRange: makeEstimateRange(overallTotal),
    activityLines,
  };
}

/**
 * Pure quotation calculator for full QuotationPreview & PDF export.
 * Enforces zero double-charging of included admissions in Gold and Silver tiers.
 */
export function calculateQuotation(input: QuotationInput): QuotationBreakdown {
  const adults = Math.max(1, Math.floor(input.adults || 1));
  const children = Math.max(0, Math.floor(input.children || 0));
  const totalTravellers = adults + children;

  const packageConfig = GROUP2AFRICA_CONFIG.packages[input.packageId];

  // Build lookup index of all activities
  const activityMap = new Map<string, ActivityConfig>();
  GROUP2AFRICA_CONFIG.categories.forEach((cat) => {
    cat.activities.forEach((act) => {
      activityMap.set(act.id, act);
    });
  });

  // 1. Transport Base + Multi-stop Route Allowance
  const selectedCount = input.selectedActivities.length;
  const additionalStopsCount = Math.max(0, selectedCount - 1);
  const transportBaseCharge = GROUP2AFRICA_CONFIG.transportBaseCharge;
  const additionalStopsCharge = additionalStopsCount * GROUP2AFRICA_CONFIG.additionalStopCharge;
  const transportTotal = transportBaseCharge + additionalStopsCharge;

  // 2. Package Per-Person Base Fee
  const packageFeeTotal =
    adults * packageConfig.packageFeeAdult + children * packageConfig.packageFeeChild;

  // 3. Evaluate Selected Activities without double-charging included admissions
  let entranceTicketsTotal = 0;
  let curatedActivitiesTotal = 0;
  let specialistAddonsTotal = 0;
  let fastTrackTotal = 0;
  let customerPayableAtVenueTotalZar = 0;

  const categoriesSet = new Set<CategoryId>();
  const activityItems: ActivityBreakdownItem[] = [];

  input.selectedActivities.forEach((sel) => {
    const act = activityMap.get(sel.activityId);
    if (!act) return;

    categoriesSet.add(act.categoryId);

    if (act.rateTbc) {
      activityItems.push({
        activity: act,
        adults,
        children,
        useFastTrack: false,
        group2AfricaCost: 0,
        customerDirectCost: 0,
        statusLabel: 'To be confirmed (Tailored regional quotation)',
      });
      return;
    }

    const baseActivityCost = adults * act.adultPrice + children * act.childPrice;
    const fastTrackCost =
      sel.useFastTrack && act.fastTrackSupplement
        ? totalTravellers * act.fastTrackSupplement
        : 0;

    let group2AfricaCost = 0;
    let customerDirectCost = 0;
    let statusLabel = '';

    if (input.packageId === 'gold') {
      // Gold includes standard entrance tickets AND curated experiences in the Gold package fee
      if (act.pricingType === 'free_sightseeing') {
        statusLabel = 'Included Sightseeing Stop (No admission fee)';
      } else if (act.pricingType === 'standard_entrance') {
        // Only fast-track supplement adds marginal cost; base ticket is covered by Gold package fee
        group2AfricaCost = fastTrackCost;
        fastTrackTotal += fastTrackCost;
        statusLabel =
          sel.useFastTrack && act.fastTrackSupplement
            ? 'Included in Gold Package + Priority Fast-Track Upgrade'
            : 'Included in Gold Package';
      } else if (act.pricingType === 'premium_experience') {
        // Covered by Gold package fee
        group2AfricaCost = 0;
        statusLabel = 'Curated Experience Included in Gold Package';
      } else {
        // specialist_addon
        group2AfricaCost = baseActivityCost;
        specialistAddonsTotal += baseActivityCost;
        statusLabel =
          act.id === 'vineyard-lunch' || act.id === 'safari-lunch'
            ? 'Included in Gold Dining Allowance'
            : 'Specialist Safari / Experience Add-On';
        if (act.id === 'vineyard-lunch' || act.id === 'safari-lunch') {
          specialistAddonsTotal -= baseActivityCost;
          group2AfricaCost = 0;
        }
      }
    } else if (input.packageId === 'silver') {
      // Silver includes standard entrance tickets in the Silver package fee; premium experiences & specialist add-ons are optional add-ons
      if (act.pricingType === 'free_sightseeing') {
        statusLabel = 'Included Sightseeing Stop (No admission fee)';
      } else if (act.pricingType === 'standard_entrance') {
        // Base entrance ticket is covered by Silver package fee — NEVER double-charge
        group2AfricaCost = fastTrackCost;
        fastTrackTotal += fastTrackCost;
        statusLabel =
          sel.useFastTrack && act.fastTrackSupplement
            ? 'Standard Entrance Included in Silver + Priority Fast-Track'
            : 'Standard Entrance Ticket (Included in Silver Package)';
      } else if (act.pricingType === 'premium_experience') {
        group2AfricaCost = baseActivityCost;
        curatedActivitiesTotal += baseActivityCost;
        statusLabel = 'Selected Experience Add-On';
      } else {
        group2AfricaCost = baseActivityCost;
        specialistAddonsTotal += baseActivityCost;
        statusLabel = 'Selected Specialist Add-On';
      }
    } else {
      // Bronze: Transport-only. All entrance fees and paid activities are paid directly by the customer at the venue
      if (act.pricingType === 'free_sightseeing') {
        statusLabel = 'Included Route Stop (No Entrance Fee)';
      } else {
        customerDirectCost = baseActivityCost + fastTrackCost;
        customerPayableAtVenueTotalZar += customerDirectCost;
        statusLabel = 'Paid Directly at Venue (Excluded from Bronze Transport Quote)';
      }
    }

    activityItems.push({
      activity: act,
      adults,
      children,
      useFastTrack: Boolean(sel.useFastTrack && act.fastTrackSupplement),
      group2AfricaCost,
      customerDirectCost,
      statusLabel,
    });
  });

  // 4. Lunch & Dining Calculation
  let lunchTotal = 0;
  if (input.packageId === 'gold') {
    lunchTotal =
      adults * packageConfig.lunchAllowanceAdult + children * packageConfig.lunchAllowanceChild;
  } else if (input.packageId === 'silver' && input.includeOptionalSilverLunch) {
    lunchTotal =
      adults * GROUP2AFRICA_CONFIG.optionalSilverLunchAdult +
      children * GROUP2AFRICA_CONFIG.optionalSilverLunchChild;
  }

  // 5. Totals
  const group2AfricaTotalZar =
    transportTotal +
    packageFeeTotal +
    entranceTicketsTotal +
    curatedActivitiesTotal +
    specialistAddonsTotal +
    fastTrackTotal +
    lunchTotal;

  const overallEstimatedTripCostZar = group2AfricaTotalZar + customerPayableAtVenueTotalZar;
  const perPersonAverageZar =
    totalTravellers > 0 ? Math.round(group2AfricaTotalZar / totalTravellers) : 0;

  // Deterministic reference code
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const quoteReference = `G2A-${datePart}-${input.packageId.toUpperCase().slice(0, 3)}-${totalTravellers}P`;
  const generatedDate = new Date().toLocaleDateString('en-ZA', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  return {
    quoteReference,
    generatedDate,
    packageConfig,
    adults,
    children,
    totalTravellers,
    transportBaseCharge,
    additionalStopsCount,
    additionalStopsCharge,
    transportTotal,
    packageFeeTotal,
    entranceTicketsTotal,
    curatedActivitiesTotal,
    specialistAddonsTotal,
    fastTrackTotal,
    lunchTotal,
    group2AfricaTotalZar,
    customerPayableAtVenueTotalZar,
    overallEstimatedTripCostZar,
    perPersonAverageZar,
    activityItems,
    categoriesIncluded: Array.from(categoriesSet),
  };
}

/**
 * Formats a number as South African Rand (e.g. "R 2,450.00")
 */
export function formatZar(amount: number): string {
  return `R ${amount.toLocaleString('en-ZA', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}
