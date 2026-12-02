export type PackageId = 'gold' | 'silver' | 'bronze';

export type CategoryId = 'city' | 'peninsula' | 'winelands' | 'safari';

export type ActivityPricingType =
  | 'free_sightseeing'
  | 'standard_entrance'
  | 'premium_experience'
  | 'specialist_addon';

export interface ActivityConfig {
  id: string;
  categoryId: CategoryId;
  name: string;
  description: string;
  pricingType: ActivityPricingType;
  /** Configurable ZAR placeholder rate per adult (not a confirmed commercial rate) */
  adultPrice: number;
  /** Configurable ZAR placeholder rate per child (not a confirmed commercial rate) */
  childPrice: number;
  hasTicketOption?: boolean;
  fastTrackSupplementAdult?: number;
  fastTrackSupplementChild?: number;
  duration?: string;
  availabilityNote?: string;
  ageRestriction?: string;
}

export interface CategoryConfig {
  id: CategoryId;
  title: string;
  subtitle: string;
  icon: string;
  activities: ActivityConfig[];
}

export interface PackageConfig {
  id: PackageId;
  name: string;
  tagline: string;
  badgeText: string;
  summary: string;
  packageFeeAdult: number;
  packageFeeChild: number;
  includesTransport: boolean;
  includesWater: boolean;
  includesStandardEntrance: boolean;
  includesFastTrackWhereAvailable: boolean;
  includesLunch: boolean;
  includesSelectedPremiumExperiences: boolean;
  highlights: Array<{ label: string; included: boolean }>;
}

export const PRICING_DISCLAIMER =
  'Indicative planning estimate only. These amounts use editable placeholder rates and a 10% planning range; they are not a confirmed offer or booking price. Final pricing must be confirmed by G2A after checking travel dates, group size, route, venue tariffs and supplier availability.';

export const ESTIMATE_VARIANCE_PERCENT = 0.10;

export const COMPANY_CONTACT = {
  brandName: 'Group2Africa',
  slogan: 'Your Journey. Your Cape Town.',
  emailPlaceholder: 'info@group2africa.example',
  phonePlaceholder: '+27 (0) 21 000 0000',
  whatsappPlaceholder: '+27 00 000 0000',
  location: 'Cape Town, Western Cape, South Africa',
  socialPlaceholders: [
    { label: 'Instagram', handle: '@group2africa (Placeholder)' },
    { label: 'Facebook', handle: 'Group2Africa (Placeholder)' },
  ],
};

export const GROUP2AFRICA_CONFIG = {
  estimateVariancePercent: ESTIMATE_VARIANCE_PERCENT,
  currency: 'ZAR',
  currencySymbol: 'R',
  /** Configurable placeholder private vehicle & driver transport charge per primary route */
  transportBaseCharge: 1850,
  /** Configurable placeholder allowance for each selected itinerary stop after the first */
  additionalStopCharge: 250,
  /** Configurable placeholder route extension charge for each additional tour category combined */
  additionalCategoryTransportCharge: 750,
  /** Configurable placeholder reference value for bottled water per person (included in Gold & Silver) */
  waterReferencePerPerson: 35,
  /** Configurable placeholder optional lunch rate when added on Silver */
  optionalLunchAdult: 320,
  optionalLunchChild: 180,

  packages: {
    gold: {
      id: 'gold',
      name: 'GOLD',
      tagline: 'Premium All-Inclusive',
      badgeText: 'All-Inclusive',
      summary:
        'Private return collection and drop-off, water and non-alcoholic refreshments in the vehicle for both journeys and while touring, standard admission for selected attractions, lunch, and priority entry where the venue offers it. Selected premium experiences are covered only when listed as included in the confirmed itinerary; specialist add-ons may cost extra.',
      packageFeeAdult: 2450,
      packageFeeChild: 1450,
      includesTransport: true,
      includesWater: true,
      includesStandardEntrance: true,
      includesFastTrackWhereAvailable: true,
      includesLunch: true,
      includesSelectedPremiumExperiences: true,
      highlights: [
        { label: 'Private return collection from your accommodation or agreed address, travel between selected stops, and drop-off at the end of the tour', included: true },
        { label: 'Bottled water and non-alcoholic refreshments in the vehicle for the outbound and return journeys and while touring', included: true },
        { label: 'Standard admission tickets for the attractions selected in your itinerary', included: true },
        { label: 'Selected premium experiences listed as included in the confirmed itinerary; specialist add-ons may cost extra', included: true },
        { label: 'Lunch during the tour', included: true },
        { label: 'Priority / fast-track entry where the venue offers it and availability is confirmed', included: true },
      ],
    },
    silver: {
      id: 'silver',
      name: 'SILVER',
      tagline: 'Comfort and Convenience',
      badgeText: 'Popular Balance',
      summary:
        'Private return collection and drop-off, bottled water and non-alcoholic refreshments in the vehicle for both journeys and during the tour, plus standard admission tickets for the attractions selected in your itinerary. Meals, priority entry and premium activities are not included.',
      packageFeeAdult: 850,
      packageFeeChild: 450,
      includesTransport: true,
      includesWater: true,
      includesStandardEntrance: true,
      includesFastTrackWhereAvailable: false,
      includesLunch: false,
      includesSelectedPremiumExperiences: false,
      highlights: [
        { label: 'Private return collection from your accommodation or agreed address, travel between selected stops, and drop-off at the end of the tour', included: true },
        { label: 'Bottled water and non-alcoholic refreshments in the vehicle for the outbound and return journeys and while touring', included: true },
        { label: 'Standard admission tickets for the attractions selected in your itinerary', included: true },
        { label: 'Lunch and meals are not included', included: false },
        { label: 'Priority / fast-track entry and premium or specialist activities are charged separately', included: false },
      ],
    },
    bronze: {
      id: 'bronze',
      name: 'BRONZE',
      tagline: 'Transport Only',
      badgeText: 'Flexible Base',
      summary:
        'Private return transport with collection and drop-off at your accommodation or agreed address, and travel between the destinations on your route. Attraction entry, activities, food, drinks and refreshments are paid separately by you.',
      packageFeeAdult: 0,
      packageFeeChild: 0,
      includesTransport: true,
      includesWater: false,
      includesStandardEntrance: false,
      includesFastTrackWhereAvailable: false,
      includesLunch: false,
      includesSelectedPremiumExperiences: false,
      highlights: [
        { label: 'Private return transport with collection and drop-off at your accommodation or agreed address', included: true },
        { label: 'Travel between the destinations on the agreed itinerary', included: true },
        { label: 'Bottled water and refreshments are not supplied', included: false },
        { label: 'All attraction entrance tickets and activity fees are paid directly at the venues', included: false },
        { label: 'Lunch, meals and drinks are not included', included: false },
      ],
    },
  } as Record<PackageId, PackageConfig>,

  categories: [
    {
      id: 'city',
      title: 'Cape Town City Tour',
      subtitle: 'Iconic landmarks, vibrant heritage neighbourhoods, botanical gardens, and harbour life.',
      icon: 'location_city',
      activities: [
        {
          id: 'table-mountain',
          categoryId: 'city',
          name: 'Table Mountain Cableway',
          description: 'Ascend Cape Town’s iconic flat-topped peak by rotating aerial cableway.',
          pricingType: 'standard_entrance',
          adultPrice: 430,
          childPrice: 215,
          hasTicketOption: true,
          fastTrackSupplementAdult: 470,
          fastTrackSupplementChild: 235,
          duration: '1.5 – 2.5 hrs',
          availabilityNote: 'Weather dependent; cableway closes in high winds.',
        },
        {
          id: 'bo-kaap',
          categoryId: 'city',
          name: 'Bo-Kaap',
          description: 'Guided walk among colourful historic Cape Malay houses and cobbled streets.',
          pricingType: 'free_sightseeing',
          adultPrice: 0,
          childPrice: 0,
          duration: '45 min',
        },
        {
          id: 'greenmarket-square',
          categoryId: 'city',
          name: 'Greenmarket Square',
          description: 'Historic cobblestone plaza featuring local craft stalls and architecture.',
          pricingType: 'free_sightseeing',
          adultPrice: 0,
          childPrice: 0,
          duration: '30 – 45 min',
        },
        {
          id: 'companys-garden',
          categoryId: 'city',
          name: "Company's Garden",
          description: 'Leafy 17th-century heritage park in the heart of Cape Town.',
          pricingType: 'free_sightseeing',
          adultPrice: 0,
          childPrice: 0,
          duration: '30 – 45 min',
        },
        {
          id: 'va-waterfront',
          categoryId: 'city',
          name: 'V&A Waterfront',
          description: 'Working harbour precinct with dining, local design markets, and harbour views.',
          pricingType: 'free_sightseeing',
          adultPrice: 0,
          childPrice: 0,
          duration: '1 – 2 hrs',
        },
        {
          id: 'robben-island',
          categoryId: 'city',
          name: 'Robben Island',
          description: 'Ferry crossing from V&A Waterfront and guided UNESCO heritage museum tour.',
          pricingType: 'premium_experience',
          adultPrice: 600,
          childPrice: 310,
          duration: '3.5 – 4 hrs',
          availabilityNote: 'Subject to ferry schedule & sea conditions; advance booking required.',
        },
        {
          id: 'castle-good-hope',
          categoryId: 'city',
          name: 'Castle of Good Hope',
          description: 'Explore South Africa’s oldest surviving colonial building and military museum.',
          pricingType: 'standard_entrance',
          adultPrice: 120,
          childPrice: 60,
          duration: '1 hr',
        },
        {
          id: 'district-six',
          categoryId: 'city',
          name: 'District Six Museum',
          description: 'Moving cultural museum preserving the memory of Cape Town’s District Six community.',
          pricingType: 'standard_entrance',
          adultPrice: 100,
          childPrice: 50,
          duration: '1 hr',
          availabilityNote: 'Closed on Sundays.',
        },
        {
          id: 'kirstenbosch',
          categoryId: 'city',
          name: 'Kirstenbosch Botanical Garden',
          description: 'UNESCO World Heritage garden on the eastern slopes of Table Mountain.',
          pricingType: 'standard_entrance',
          adultPrice: 230,
          childPrice: 110,
          duration: '1.5 – 2 hrs',
        },
        {
          id: 'tandem-paragliding',
          categoryId: 'city',
          name: "Tandem Paragliding from Signal Hill or Lion's Head",
          description: 'Certified tandem flight overlooking Sea Point, Clifton, and the Atlantic coastline.',
          pricingType: 'specialist_addon',
          adultPrice: 1650,
          childPrice: 1650,
          duration: '1 – 1.5 hrs',
          availabilityNote: 'Strictly weather and wind dependent.',
          ageRestriction: 'Minimum age 14 (parental consent under 18); weight limits apply.',
        },
      ],
    },
    {
      id: 'peninsula',
      title: 'Atlantic Seaboard and Cape Peninsula',
      subtitle: 'Dramatic coastal drives, turquoise bays, penguins at Boulders Beach, and Cape Point.',
      icon: 'landscape',
      activities: [
        {
          id: 'camps-bay',
          categoryId: 'peninsula',
          name: 'Camps Bay',
          description: 'Palm-lined beachfront promenade beneath the Twelve Apostles mountain range.',
          pricingType: 'free_sightseeing',
          adultPrice: 0,
          childPrice: 0,
          duration: '30 – 45 min',
        },
        {
          id: 'clifton-beaches',
          categoryId: 'peninsula',
          name: 'Clifton Beaches',
          description: 'Four sheltered white-sand coves framed by granite boulders.',
          pricingType: 'free_sightseeing',
          adultPrice: 0,
          childPrice: 0,
          duration: '30 min',
        },
        {
          id: 'hout-bay',
          categoryId: 'peninsula',
          name: 'Hout Bay',
          description: 'Working fishing harbour village nestled between mountain peaks and ocean.',
          pricingType: 'free_sightseeing',
          adultPrice: 0,
          childPrice: 0,
          duration: '30 – 45 min',
        },
        {
          id: 'seal-island',
          categoryId: 'peninsula',
          name: 'Seal Island boat trip',
          description: 'Short boat cruise from Hout Bay Harbour to view Cape fur seals at Duiker Island.',
          pricingType: 'premium_experience',
          adultPrice: 200,
          childPrice: 100,
          duration: '45 min',
          availabilityNote: 'Weather and sea swell dependent.',
        },
        {
          id: 'chapmans-peak',
          categoryId: 'peninsula',
          name: "Chapman's Peak Drive",
          description: 'World-renowned scenic cliffside coastal road with panoramic Atlantic viewpoints.',
          pricingType: 'standard_entrance',
          adultPrice: 65,
          childPrice: 0,
          duration: '30 – 45 min',
          availabilityNote: 'Toll road subject to occasional weather closures.',
        },
        {
          id: 'noordhoek',
          categoryId: 'peninsula',
          name: 'Noordhoek',
          description: 'Wide unspoiled beach valley and relaxed farm village stop.',
          pricingType: 'free_sightseeing',
          adultPrice: 0,
          childPrice: 0,
          duration: '30 min',
        },
        {
          id: 'cape-point',
          categoryId: 'peninsula',
          name: 'Cape Point Nature Reserve',
          description: 'Towering coastal cliffs, historic lighthouse views, and Table Mountain National Park fynbos.',
          pricingType: 'standard_entrance',
          adultPrice: 455,
          childPrice: 230,
          duration: '1.5 – 2 hrs',
        },
        {
          id: 'cape-of-good-hope',
          categoryId: 'peninsula',
          name: 'Cape of Good Hope',
          description: 'The iconic southwesternmost headland of the African continent.',
          pricingType: 'free_sightseeing',
          adultPrice: 0,
          childPrice: 0,
          duration: '30 – 45 min',
          availabilityNote: 'Located inside Cape Point Nature Reserve.',
        },
        {
          id: 'flying-dutchman',
          categoryId: 'peninsula',
          name: 'Flying Dutchman Funicular',
          description: 'Scenic cliffside rail ride up to the upper Cape Point lighthouse viewpoint.',
          pricingType: 'premium_experience',
          adultPrice: 110,
          childPrice: 55,
          duration: '20 min',
        },
        {
          id: 'boulders-beach',
          categoryId: 'peninsula',
          name: 'Boulders Beach penguin colony',
          description: 'Boardwalk viewing of wild African penguins along granite-sheltered coves.',
          pricingType: 'standard_entrance',
          adultPrice: 215,
          childPrice: 110,
          duration: '1 hr',
        },
        {
          id: 'simons-town',
          categoryId: 'peninsula',
          name: "Simon's Town",
          description: 'Historic maritime naval town along False Bay with Victorian facades and harbour cafés.',
          pricingType: 'free_sightseeing',
          adultPrice: 0,
          childPrice: 0,
          duration: '30 – 45 min',
        },
        {
          id: 'muizenberg',
          categoryId: 'peninsula',
          name: 'Muizenberg',
          description: 'Colourful beach huts and gentle surf along the False Bay shoreline.',
          pricingType: 'free_sightseeing',
          adultPrice: 0,
          childPrice: 0,
          duration: '30 min',
        },
      ],
    },
    {
      id: 'winelands',
      title: 'Cape Winelands',
      subtitle: 'Historic wine towns, cellar tours, artisanal tastings, tram journeys, and valley sanctuaries.',
      icon: 'wine_bar',
      activities: [
        {
          id: 'stellenbosch',
          categoryId: 'winelands',
          name: 'Stellenbosch',
          description: 'Oak-lined university town surrounded by mountain peaks and renowned wine estates.',
          pricingType: 'free_sightseeing',
          adultPrice: 0,
          childPrice: 0,
          duration: '1 hr',
        },
        {
          id: 'franschhoek',
          categoryId: 'winelands',
          name: 'Franschhoek',
          description: 'French Huguenot valley celebrated for boutique estates, galleries, and culinary heritage.',
          pricingType: 'free_sightseeing',
          adultPrice: 0,
          childPrice: 0,
          duration: '1 hr',
        },
        {
          id: 'paarl',
          categoryId: 'winelands',
          name: 'Paarl',
          description: 'Granite-domed Winelands town famed for heritage estates and valley panoramas.',
          pricingType: 'free_sightseeing',
          adultPrice: 0,
          childPrice: 0,
          duration: '45 min',
        },
        {
          id: 'wine-tasting',
          categoryId: 'winelands',
          name: 'Wine tasting',
          description: 'Curated estate tasting flight of regional Cape varietals.',
          pricingType: 'premium_experience',
          adultPrice: 180,
          childPrice: 0,
          duration: '1 hr',
          ageRestriction: 'Alcoholic tasting for guests aged 18+ only (non-alcoholic grape juice options available).',
        },
        {
          id: 'cellar-tours',
          categoryId: 'winelands',
          name: 'Cellar tours',
          description: 'Behind-the-scenes guided walk through fermentation rooms and maturation barrel cellars.',
          pricingType: 'premium_experience',
          adultPrice: 150,
          childPrice: 75,
          duration: '45 min',
        },
        {
          id: 'wine-food-pairing',
          categoryId: 'winelands',
          name: 'Wine and food pairing',
          description: 'Guided pairing of estate vintages with artisanal cheeses, charcuterie, or chocolate.',
          pricingType: 'premium_experience',
          adultPrice: 280,
          childPrice: 120,
          duration: '1 hr',
          ageRestriction: 'Wine component 18+ only.',
        },
        {
          id: 'vineyard-lunch',
          categoryId: 'winelands',
          name: 'Vineyard lunch',
          description: 'Relaxed seasonal farm-to-table lunch overlooking the vineyards.',
          pricingType: 'premium_experience',
          adultPrice: 420,
          childPrice: 220,
          duration: '1.5 hrs',
        },
        {
          id: 'franschhoek-wine-tram',
          categoryId: 'winelands',
          name: 'Franschhoek Wine Tram',
          description: 'Open-air hop-on, hop-off heritage tram and tram-bus loop across Franschhoek estates.',
          pricingType: 'premium_experience',
          adultPrice: 360,
          childPrice: 180,
          duration: '2 – 3 hrs',
          availabilityNote: 'Operates on scheduled lines; advance booking recommended.',
        },
        {
          id: 'historical-stellenbosch',
          categoryId: 'winelands',
          name: 'Historical Stellenbosch',
          description: 'Guided walk past Dorp Street Cape Dutch gables and historic village landmarks.',
          pricingType: 'standard_entrance',
          adultPrice: 140,
          childPrice: 70,
          duration: '1 hr',
        },
        {
          id: 'local-markets',
          categoryId: 'winelands',
          name: 'Local markets',
          description: 'Browse seasonal Winelands artisan markets for crafts, bakes, and local produce.',
          pricingType: 'free_sightseeing',
          adultPrice: 0,
          childPrice: 0,
          duration: '1 hr',
          availabilityNote: 'Select markets operate on Saturdays & Sundays.',
        },
        {
          id: 'drakenstein-lion-park',
          categoryId: 'winelands',
          name: 'Drakenstein Lion Park',
          description: 'Visit the rescued big cat sanctuary located between Paarl and Franschhoek.',
          pricingType: 'standard_entrance',
          adultPrice: 160,
          childPrice: 90,
          duration: '1 – 1.5 hrs',
        },
        {
          id: 'wildlife-sanctuaries',
          categoryId: 'winelands',
          name: 'Selected wildlife sanctuaries',
          description: 'Educational conservation stop at a curated Western Cape sanctuary.',
          pricingType: 'standard_entrance',
          adultPrice: 190,
          childPrice: 100,
          duration: '1 – 1.5 hrs',
        },
      ],
    },
    {
      id: 'safari',
      title: 'Safari and Wildlife',
      subtitle:
        'Private reserve excursions within driving distance of Cape Town. Wildlife sightings are natural and cannot be guaranteed.',
      icon: 'pets',
      activities: [
        {
          id: 'aquila-half-day',
          categoryId: 'safari',
          name: 'Aquila half-day safari',
          description: 'Morning or afternoon reserve visit including welcome refreshments and guided drive.',
          pricingType: 'premium_experience',
          adultPrice: 2350,
          childPrice: 1175,
          duration: 'Half day (approx. 6 hrs with transfers)',
          availabilityNote: 'Subject to reserve morning/afternoon slot availability. Wildlife sightings are not guaranteed.',
        },
        {
          id: 'aquila-full-day',
          categoryId: 'safari',
          name: 'Aquila full-day safari',
          description: 'Extended reserve experience with game viewing, leisure time, and reserve hospitality.',
          pricingType: 'specialist_addon',
          adultPrice: 3150,
          childPrice: 1575,
          duration: 'Full day (approx. 9 – 10 hrs with transfers)',
          availabilityNote: 'Advance reservation required. Wildlife sightings are not guaranteed.',
        },
        {
          id: 'big-five-game-drive',
          categoryId: 'safari',
          name: 'Big Five guided game drive',
          description: 'Open 4x4 ranger-led wildlife drive across Karoo reserve terrain.',
          pricingType: 'premium_experience',
          adultPrice: 1950,
          childPrice: 975,
          duration: '2.5 – 3 hrs',
          availabilityNote: 'Open vehicle; warm layers recommended. Wildlife sightings are natural and cannot be guaranteed.',
        },
        {
          id: 'quad-bike-safari',
          categoryId: 'safari',
          name: 'Quad bike safari',
          description: 'Guided outride trail through reserve wilderness with an experienced ranger.',
          pricingType: 'specialist_addon',
          adultPrice: 1750,
          childPrice: 1750,
          duration: '1.5 – 2 hrs',
          availabilityNote: 'Subject to trail schedule & safety briefing. Wildlife sightings are not guaranteed.',
          ageRestriction: 'Minimum age 16 years.',
        },
        {
          id: 'horseback-safari',
          categoryId: 'safari',
          name: 'Horseback safari',
          description: 'Guided bushveld trail ride along scenic reserve paths.',
          pricingType: 'specialist_addon',
          adultPrice: 1650,
          childPrice: 1650,
          duration: '1.5 – 2 hrs',
          availabilityNote: 'Limited group slots; weight limits apply. Wildlife sightings are not guaranteed.',
          ageRestriction: 'Minimum age 12 years.',
        },
        {
          id: 'safari-lunch',
          categoryId: 'safari',
          name: 'Safari lunch experience',
          description: 'Buffet lunch at the reserve dining lodge overlooking the Karoo landscape.',
          pricingType: 'premium_experience',
          adultPrice: 450,
          childPrice: 225,
          duration: '1 – 1.5 hrs',
          availabilityNote: 'Available alongside scheduled reserve visits.',
        },
        {
          id: 'overnight-safari',
          categoryId: 'safari',
          name: 'Overnight safari package',
          description: '1-night lodge accommodation with sunset & sunrise game drives and lodge dining.',
          pricingType: 'specialist_addon',
          adultPrice: 5400,
          childPrice: 2700,
          duration: '2 days / 1 night',
          availabilityNote: 'Subject to lodge room availability. Wildlife sightings are natural and cannot be guaranteed.',
        },
        {
          id: 'private-safari-transfers',
          categoryId: 'safari',
          name: 'Private safari transfers',
          description: 'Dedicated return door-to-door Cape Town to reserve private vehicle transfer.',
          pricingType: 'premium_experience',
          adultPrice: 950,
          childPrice: 475,
          duration: 'Approx. 2 hrs each way',
          availabilityNote: 'Flexible Cape Town hotel pick-up time coordinated with reserve slot.',
        },
      ],
    },
  ] as CategoryConfig[],
};

export interface ActivityLineCalculation {
  activity: ActivityConfig;
  categoryTitle: string;
  ticketOptionLabel?: string;
  statusLabel: string;
  includedInPackage: boolean;
  customerPayable: boolean;
  group2AfricaCost: number;
  customerPayableCost: number;
}

export interface QuotationCalculation {
  packageConfig: PackageConfig;
  adults: number;
  children: number;
  totalTravellers: number;
  activeCategories: CategoryConfig[];
  transportServiceCharge: number;
  packageCost: number;
  entranceTicketsTotal: number;
  premiumUpgradesTotal: number;
  optionalActivitiesTotal: number;
  lunchCost: number;
  waterIncluded: boolean;
  lunchIncluded: boolean;
  group2AfricaTotalZar: number;
  customerPayableExtrasZar: number;
  activityLines: ActivityLineCalculation[];
  includedServices: string[];
  excludedServices: string[];
}

export function formatZar(amount: number): string {
  return (
    'R ' +
    amount.toLocaleString('en-ZA', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}

export function calculateQuotation(params: {
  packageId: PackageId;
  selectedActivityIds: string[];
  tableMountainOption: 'standard' | 'fast-track';
  adults: number;
  children: number;
  includeSilverLunch: boolean;
}): QuotationCalculation {
  const pkg = GROUP2AFRICA_CONFIG.packages[params.packageId];
  const adults = Math.max(1, params.adults);
  const children = Math.max(0, params.children);
  const selectedSet = new Set(params.selectedActivityIds);

  const activeCategories = GROUP2AFRICA_CONFIG.categories.filter((cat) =>
    cat.activities.some((a) => selectedSet.has(a.id))
  );

  // Transport & service charge applies whenever the customer builds an experience
  const extraCategories = Math.max(0, activeCategories.length - 1);
  const transportServiceCharge =
    GROUP2AFRICA_CONFIG.transportBaseCharge +
    extraCategories * GROUP2AFRICA_CONFIG.additionalCategoryTransportCharge;

  const packageCost = adults * pkg.packageFeeAdult + children * pkg.packageFeeChild;

  let entranceTicketsTotal = 0;
  let premiumUpgradesTotal = 0;
  let optionalActivitiesTotal = 0;
  let customerPayableExtrasZar = 0;

  const activityLines: ActivityLineCalculation[] = [];

  for (const cat of GROUP2AFRICA_CONFIG.categories) {
    for (const act of cat.activities) {
      if (!selectedSet.has(act.id)) continue;

      const isTableMountain = act.id === 'table-mountain';
      const isFastTrack = isTableMountain && params.tableMountainOption === 'fast-track';
      const baseActivityCost = adults * act.adultPrice + children * act.childPrice;
      const fastTrackSupplement = isFastTrack
        ? adults * (act.fastTrackSupplementAdult ?? 0) +
          children * (act.fastTrackSupplementChild ?? 0)
        : 0;

      const ticketOptionLabel = isTableMountain
        ? isFastTrack
          ? 'Fast Track Ticket'
          : 'Standard Ticket'
        : undefined;

      if (act.pricingType === 'free_sightseeing') {
        activityLines.push({
          activity: act,
          categoryTitle: cat.title,
          ticketOptionLabel,
          statusLabel: 'Public / Scenic Access',
          includedInPackage: true,
          customerPayable: false,
          group2AfricaCost: 0,
          customerPayableCost: 0,
        });
        continue;
      }

      if (params.packageId === 'gold') {
        if (
          act.pricingType === 'standard_entrance' ||
          act.pricingType === 'premium_experience'
        ) {
          // Gold includes standard entrances, Fast Track where available, and curated experiences — never charged twice
          activityLines.push({
            activity: act,
            categoryTitle: cat.title,
            ticketOptionLabel,
            statusLabel: isFastTrack
              ? 'Fast Track Included in Gold'
              : 'Included in Gold Package',
            includedInPackage: true,
            customerPayable: false,
            group2AfricaCost: 0,
            customerPayableCost: 0,
          });
        } else {
          // Specialist third-party add-on
          optionalActivitiesTotal += baseActivityCost;
          activityLines.push({
            activity: act,
            categoryTitle: cat.title,
            ticketOptionLabel,
            statusLabel: 'Optional Specialist Add-On',
            includedInPackage: false,
            customerPayable: false,
            group2AfricaCost: baseActivityCost,
            customerPayableCost: 0,
          });
        }
      } else if (params.packageId === 'silver') {
        if (act.pricingType === 'standard_entrance') {
          entranceTicketsTotal += baseActivityCost;
          premiumUpgradesTotal += fastTrackSupplement;
          activityLines.push({
            activity: act,
            categoryTitle: cat.title,
            ticketOptionLabel,
            statusLabel: isFastTrack
              ? 'Standard Entrance + Fast Track Upgrade'
              : 'Standard Entrance Included',
            includedInPackage: true,
            customerPayable: false,
            group2AfricaCost: baseActivityCost + fastTrackSupplement,
            customerPayableCost: 0,
          });
        } else {
          optionalActivitiesTotal += baseActivityCost;
          activityLines.push({
            activity: act,
            categoryTitle: cat.title,
            ticketOptionLabel,
            statusLabel: 'Optional Experience (Separate Charge)',
            includedInPackage: false,
            customerPayable: false,
            group2AfricaCost: baseActivityCost,
            customerPayableCost: 0,
          });
        }
      } else {
        // BRONZE: Transport Only — all entrance fees & activity costs are excluded from Group2Africa quote and marked customer-payable
        const venueEstimate = baseActivityCost + fastTrackSupplement;
        customerPayableExtrasZar += venueEstimate;
        activityLines.push({
          activity: act,
          categoryTitle: cat.title,
          ticketOptionLabel,
          statusLabel: 'Customer-Payable at Venue',
          includedInPackage: false,
          customerPayable: true,
          group2AfricaCost: 0,
          customerPayableCost: venueEstimate,
        });
      }
    }
  }

  const lunchCost =
    params.packageId === 'silver' && params.includeSilverLunch
      ? adults * GROUP2AFRICA_CONFIG.optionalLunchAdult +
        children * GROUP2AFRICA_CONFIG.optionalLunchChild
      : 0;

  const group2AfricaTotalZar =
    transportServiceCharge +
    packageCost +
    entranceTicketsTotal +
    premiumUpgradesTotal +
    optionalActivitiesTotal +
    lunchCost;

  const includedServices: string[] = [
    'Private transport and door-to-door collection',
  ];
  const excludedServices: string[] = [];

  if (pkg.includesWater) {
    includedServices.push('Bottled water during the tour');
  } else {
    excludedServices.push('Bottled water and refreshments');
  }

  if (pkg.includesStandardEntrance) {
    includedServices.push(
      params.packageId === 'gold'
        ? 'Standard entrance fees for selected attractions (included in Gold)'
        : 'Standard entrance tickets for selected attractions'
    );
  } else {
    excludedServices.push('All attraction entrance fees and activity tickets (paid directly at venues)');
  }

  if (pkg.includesFastTrackWhereAvailable) {
    includedServices.push('Fast Track / priority admission where available (e.g. Table Mountain)');
  } else if (params.packageId === 'silver') {
    excludedServices.push('Fast Track upgrades (charged separately when selected)');
  }

  if (pkg.includesLunch) {
    includedServices.push('Lunch included');
  } else if (params.packageId === 'silver' && params.includeSilverLunch) {
    includedServices.push('Optional lunch add-on included');
  } else {
    excludedServices.push('Lunch and additional meals');
  }

  if (pkg.includesSelectedPremiumExperiences) {
    includedServices.push('Selected curated experiences covered under Gold package');
  } else if (params.packageId === 'silver') {
    excludedServices.push('Optional experiences & specialist add-ons (itemized separately)');
  }

  return {
    packageConfig: pkg,
    adults,
    children,
    totalTravellers: adults + children,
    activeCategories,
    transportServiceCharge,
    packageCost,
    entranceTicketsTotal,
    premiumUpgradesTotal,
    optionalActivitiesTotal,
    lunchCost,
    waterIncluded: pkg.includesWater,
    lunchIncluded: pkg.includesLunch || (params.packageId === 'silver' && params.includeSilverLunch),
    group2AfricaTotalZar,
    customerPayableExtrasZar,
    activityLines,
    includedServices,
    excludedServices,
  };
}
