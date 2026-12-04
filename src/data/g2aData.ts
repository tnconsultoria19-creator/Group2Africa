/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CARD_PLACEHOLDER_IMAGE, type CategoryId } from '../config/pricingConfig';

export { CARD_PLACEHOLDER_IMAGE };

const SITE_BASE_URL = import.meta.env.BASE_URL;

export const IMAGES = {
  // Brand asset supplied in the Miro design notes.
  brandLogo: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgfUKH4kOpndwahJPdyy7RzfdYC3Aq5HVw4rzAeAmDJZa0q3As205oVQlHxJXz1mxPMha27Y7W1lHGIX57YAchO94XTYnOQzMGATy4DtEGxlzQ23478QInM95Ofh-TfhMZGS3q8MXgdq0AgHZxPK_kuqQESOYCsuNh2o11EsGQ6tcHsvqvin633W1F0Odo/s1600/A4%20Three-Page%20Layout.png',
  localHeroCapeTown: `${SITE_BASE_URL}images/g2a/hero-cape-town.jpg`,
  localCapePointCoastalRoad: 'https://images.pexels.com/photos/15310329/pexels-photo-15310329.jpeg?auto=compress&cs=tinysrgb&w=1600',
  cardPlaceholder: 'https://images.pexels.com/photos/39417501/pexels-photo-39417501.jpeg?auto=compress&cs=tinysrgb&w=1400',
  localTableMountain: 'https://images.pexels.com/photos/9981909/pexels-photo-9981909.jpeg?auto=compress&cs=tinysrgb&w=1400',
  localBoKaapHouses: 'https://images.pexels.com/photos/34288245/pexels-photo-34288245.jpeg?auto=compress&cs=tinysrgb&w=1200',
  localBouldersBeach: 'https://images.pexels.com/photos/41008777/pexels-photo-41008777.jpeg?auto=compress&cs=tinysrgb&w=1200',
  localCampsBay: 'https://images.pexels.com/photos/19894338/pexels-photo-19894338.jpeg?auto=compress&cs=tinysrgb&w=1200',
  heroCampsBay: 'https://images.pexels.com/photos/19894338/pexels-photo-19894338.jpeg?auto=compress&cs=tinysrgb&w=1600',
  capeWinelands: 'https://images.pexels.com/photos/9890874/pexels-photo-9890874.jpeg?auto=compress&cs=tinysrgb&w=1400',
  capePointCliffs: 'https://images.pexels.com/photos/15310329/pexels-photo-15310329.jpeg?auto=compress&cs=tinysrgb&w=1400',
  bouldersPenguins: 'https://images.pexels.com/photos/41008777/pexels-photo-41008777.jpeg?auto=compress&cs=tinysrgb&w=1400',
  franschhoekTram: 'https://images.pexels.com/photos/27824819/pexels-photo-27824819.jpeg?auto=compress&cs=tinysrgb&w=1200',
  aquilaSafari: 'https://images.pexels.com/photos/35311367/pexels-photo-35311367.jpeg?auto=compress&cs=tinysrgb&w=1400',
  tableMountain: 'https://images.pexels.com/photos/9981909/pexels-photo-9981909.jpeg?auto=compress&cs=tinysrgb&w=1400',
  boKaap: 'https://images.pexels.com/photos/34288245/pexels-photo-34288245.jpeg?auto=compress&cs=tinysrgb&w=1200',
  campsBay: 'https://images.pexels.com/photos/19894338/pexels-photo-19894338.jpeg?auto=compress&cs=tinysrgb&w=1200',
  coastalCliffs: 'https://images.pexels.com/photos/33641671/pexels-photo-33641671.jpeg?auto=compress&cs=tinysrgb&w=1400',
  familyBeach: 'https://images.pexels.com/photos/19894338/pexels-photo-19894338.jpeg?auto=compress&cs=tinysrgb&w=1200',
  romanticWinelands: 'https://images.pexels.com/photos/7509232/pexels-photo-7509232.jpeg?auto=compress&cs=tinysrgb&w=1200',
  mountainAdventure: 'https://images.pexels.com/photos/2342550/pexels-photo-2342550.jpeg?auto=compress&cs=tinysrgb&w=1400',
  wildlifeSavanna: 'https://images.pexels.com/photos/631317/pexels-photo-631317.jpeg?auto=compress&cs=tinysrgb&w=1400',
  culinaryGastronomy: 'https://images.pexels.com/photos/4515526/pexels-photo-4515526.jpeg?auto=compress&cs=tinysrgb&w=1200',
  luxuryLodge: 'https://images.pexels.com/photos/38763476/pexels-photo-38763476.jpeg?auto=compress&cs=tinysrgb&w=1400',
  suppliedCapePeninsula: 'https://images.pexels.com/photos/9097068/pexels-photo-9097068.jpeg',
  suppliedSafari: 'https://images.pexels.com/photos/3323236/pexels-photo-3323236.jpeg',
  suppliedRestOfAfrica: 'https://images.pexels.com/photos/20179685/pexels-photo-20179685.jpeg',
};

export type PackageTier = 'Bronze' | 'Silver' | 'Gold';

export interface PackageOption {
  tier: PackageTier;
  subtitle: string;
  image: string;
  alt: string;
  description: string;
  includes: string[];
  excludes?: string[];
}

export const PACKAGE_OPTIONS: PackageOption[] = [
  {
    tier: 'Bronze',
    subtitle: 'Transport-Only Flexible',
    image: IMAGES.capePointCliffs,
    alt: 'Bronze package private touring experience',
    description:
      'A flexible transport-focused option where our driver or guide takes you to your selected stops while entrance tickets and meals are paid directly on the day.',
    includes: [
      'Private transport with driver or guide',
      'Hotel pickup and drop-off',
      'Flexible route across your selected attractions',
    ],
    excludes: [
      'Attraction entrance fees (paid directly at venues)',
      'Optional activities, tastings and boat cruises',
      'Lunch, refreshments, water and snacks',
    ],
  },
  {
    tier: 'Silver',
    subtitle: 'Comfort & Admissions',
    image: IMAGES.capeWinelands,
    alt: 'Silver package guided touring experience',
    description:
      'A balanced guided touring option that includes transport, onboard refreshments and standard attraction entrance tickets.',
    includes: [
      'Private or guided tour transport',
      'Hotel pickup and drop-off',
      'Bottled water and light snacks',
      'Standard entrance tickets to selected attractions',
    ],
    excludes: [
      'Lunch and restaurant meals',
      'Optional premium experiences, tastings and specialist add-ons',
    ],
  },
  {
    tier: 'Gold',
    subtitle: 'All-Inclusive Luxury',
    image: IMAGES.luxuryLodge,
    alt: 'Gold package all-inclusive touring experience',
    description:
      'A comprehensive, all-inclusive private touring option covering transport, refreshments, attraction entrance tickets, curated activities and lunch.',
    includes: [
      'Private or guided tour transport',
      'Hotel pickup and drop-off',
      'Refreshments, bottled water and snacks',
      'Entrance tickets to selected attractions',
      'Selected activities included in the tour',
      'Lunch at a selected restaurant or venue',
      'Full tour coordination',
    ],
    excludes: [
      'Specialist add-on experiences outside standard tour inclusions',
      'Personal shopping, premium vintage purchases and gratuities',
    ],
  },
];

export interface UnifiedModalItem {
  id: string;
  title: string;
  categoryLabel: string;
  description: string;
  image: string;
  alt: string;
  categoryId: CategoryId;
  activityIds: string[];
  attractions: string[];
  enquiryDestinationValue: string;
  enquiryExperienceValue: string;
}

export interface DestinationItem {
  id: string;
  name: string;
  shortDesc: string;
  image: string;
  alt: string;
  categoryId: CategoryId;
  activityIds: string[];
  modalDescription: string;
  attractions: string[];
  enquiryDestinationValue: string;
  enquiryExperienceValue: string;
}

export const DESTINATIONS: DestinationItem[] = [
  {
    id: 'dest-cape-town',
    name: 'City Tour',
    shortDesc: 'Mountain views, vibrant neighbourhoods, coastline and cultural landmarks.',
    image: IMAGES.localTableMountain,
    alt: 'Cape Town City Tour with City Hall and Table Mountain',
    categoryId: 'city',
    activityIds: [
      'table-mountain',
      'bo-kaap',
      'greenmarket-square',
      'companys-garden',
      'va-waterfront',
      'robben-island',
      'castle-good-hope',
      'district-six',
      'kirstenbosch',
      'camps-bay',
      'clifton-beaches',
    ],
    modalDescription:
      'Explore South Africa’s Mother City, where Table Mountain meets vibrant heritage neighbourhoods, historic gardens, lively harbour precincts and Atlantic beaches.',
    attractions: [
      'Table Mountain Aerial Cableway',
      'Bo-Kaap Heritage Quarter Walk',
      'Greenmarket Square',
      'Company’s Garden & Historic Precinct',
      'V&A Waterfront Harbour Precinct',
      'Robben Island Museum Ferry & Guided Tour',
      'Castle of Good Hope',
      'District Six Museum',
      'Kirstenbosch National Botanical Garden',
      'Camps Bay Promenade & Twelve Apostles',
      'Clifton Beaches Viewpoint',
    ],
    enquiryDestinationValue: 'Cape Town',
    enquiryExperienceValue: 'City & Sightseeing',
  },
  {
    id: 'dest-cape-winelands',
    name: 'Cape Winelands',
    shortDesc: 'Historic estates, vineyards, wine tastings and fine country dining.',
    image: IMAGES.romanticWinelands,
    alt: 'Cape Winelands destination preview',
    categoryId: 'winelands',
    activityIds: [
      'stellenbosch',
      'franschhoek',
      'paarl',
      'wine-tasting',
      'cellar-tours',
      'wine-food-pairing',
      'vineyard-lunch',
      'franschhoek-wine-tram',
      'historical-stellenbosch',
      'local-markets',
      'drakenstein-lion-park',
      'wildlife-sanctuaries',
    ],
    modalDescription:
      'Journey through the valleys of Stellenbosch, Franschhoek and Paarl for award-winning cellars, historic oak-lined towns, gourmet dining and scenic mountain passes.',
    attractions: [
      'Stellenbosch Wine Valley Drive',
      'Franschhoek French Huguenot Village',
      'Paarl Valley & Granite Domes Route',
      'Signature Estate Wine Tasting',
      'Guided Working Wine Cellar & Barrel Tour',
      'Artisanal Cheese, Chocolate & Wine Pairing',
      'Vineyard Estate Restaurant Lunch Experience',
      'Franschhoek Wine Tram Hop-On Experience',
      'Historical Stellenbosch Oak-Lined Walking Tour',
      'Winelands Farm & Craft Market Visit',
      'Drakenstein Lion Park Sanctuary',
      'Winelands Cheetah Outreach & Raptor Sanctuary',
    ],
    enquiryDestinationValue: 'Cape Winelands',
    enquiryExperienceValue: 'Wine & Culinary',
  },
  {
    id: 'dest-cape-peninsula',
    name: 'Cape Peninsula',
    shortDesc: 'Dramatic coastal drives, rugged cliffs, ocean scenery and penguin colonies.',
    image: IMAGES.suppliedCapePeninsula,
    alt: 'Cape Peninsula destination preview',
    categoryId: 'peninsula',
    activityIds: [
      'hout-bay',
      'seal-island',
      'chapmans-peak',
      'noordhoek',
      'cape-point',
      'cape-of-good-hope',
      'flying-dutchman',
      'boulders-beach',
      'simons-town',
      'muizenberg',
    ],
    modalDescription:
      'Travel along the Atlantic and False Bay coastlines past Hout Bay and Chapman’s Peak to Cape Point, the Cape of Good Hope and the African penguin colony at Boulders Beach.',
    attractions: [
      'Hout Bay Harbour & Mariner’s Wharf',
      'Seal Island Boat Cruise (Duiker Island)',
      'Chapman’s Peak Scenic Drive',
      'Noordhoek Panorama & Farm Village',
      'Cape Point Nature Reserve (Table Mountain National Park)',
      'Cape of Good Hope Landmark Sign',
      'Flying Dutchman Funicular to Upper Lighthouse',
      'Boulders Beach Penguin Colony',
      'Simon’s Town Historic Naval Mile',
      'Muizenberg Colourful Beach Huts',
    ],
    enquiryDestinationValue: 'Cape Peninsula',
    enquiryExperienceValue: 'Cape Peninsula',
  },
  {
    id: 'dest-wildlife-safari',
    name: 'Wildlife & Safari',
    shortDesc: 'Guided game drives and authentic African wildlife encounters.',
    image: IMAGES.suppliedSafari,
    alt: 'Wildlife & Safari destination preview',
    categoryId: 'safari',
    activityIds: [
      'aquila-half-day',
      'aquila-full-day',
      'big-five-game-drive',
      'quad-bike-safari',
      'horseback-safari',
      'safari-lunch',
      'overnight-safari',
      'private-safari-transfers',
    ],
    modalDescription:
      'Experience guided Big Five game drives, private reserves and wildlife encounters within reach of Cape Town or as part of a multi-day South African safari.',
    attractions: [
      'Aquila Private Game Reserve Half-Day Safari',
      'Aquila Private Game Reserve Full-Day Safari',
      'Guided Big Five 4x4 Game Drive',
      'Outback Quad Bike Wildlife Trail',
      'Guided Horseback Bushveld Safari',
      'Safari Boma & Bush Lodge Buffet Lunch',
      'Overnight Luxury Safari Lodge Extension',
      'Long-Distance Private Reserve Road Transfer Supplement',
    ],
    enquiryDestinationValue: 'South African Safari',
    enquiryExperienceValue: 'Wildlife & Safari',
  },
  {
    id: 'dest-rest-of-africa',
    name: 'Rest of Africa',
    shortDesc: 'Tailor-made journeys across South Africa and the wider African continent.',
    image: IMAGES.suppliedRestOfAfrica,
    alt: 'Rest of Africa destination preview',
    categoryId: 'rest-of-africa',
    activityIds: [
      'garden-route-journey',
      'kruger-greater-safari',
      'victoria-falls-extension',
      'namibia-desert-coast',
      'botswana-okavango-chobe',
      'east-africa-migration',
    ],
    modalDescription:
      'Extend your trip beyond Cape Town with custom itineraries across the Garden Route, Kruger National Park, Victoria Falls, Namibia, Botswana and East Africa.',
    attractions: [
      'Garden Route & Tsitsikamma Coastal Journey',
      'Kruger National Park & Private Reserves Safari',
      'Victoria Falls & Zambezi River Extension',
      'Namibia Sossusvlei Dunes & Etosha Safari',
      'Botswana Okavango Delta & Chobe River Safari',
      'East Africa Safari (Kenya & Tanzania)',
    ],
    enquiryDestinationValue: 'Other African Destination',
    enquiryExperienceValue: 'Wildlife & Safari',
  },
];

export interface FeaturedExperienceCard {
  id: string;
  categoryLabel: string;
  title: string;
  description: string;
  ctaText: string;
  image: string;
  alt: string;
  categoryId: CategoryId;
  activityIds: string[];
  modalDescription: string;
  attractions: string[];
  enquiryDestinationValue: string;
  enquiryExperienceValue: string;
}

export const FEATURED_EXPERIENCES: FeaturedExperienceCard[] = [
  {
    id: 'exp-boulders-beach',
    categoryLabel: 'Coastal Wildlife',
    title: 'Boulders Beach Penguin Experience',
    description:
      'Visit Cape Town’s famous African penguin colony along the False Bay coast and combine your outing with the wider Cape Peninsula.',
    ctaText: 'View Details',
    image: IMAGES.localBouldersBeach,
    alt: 'Boulders Beach Penguin Experience preview',
    categoryId: 'peninsula',
    activityIds: [
      'boulders-beach',
      'simons-town',
      'cape-point',
      'cape-of-good-hope',
      'flying-dutchman',
      'chapmans-peak',
      'hout-bay',
      'muizenberg',
    ],
    modalDescription:
      'Walk the boardwalks at Boulders Beach near Simon’s Town to view the famous African penguin colony up close, paired with scenic stops along the False Bay and Cape Peninsula coastline.',
    attractions: [
      'Boulders Beach Penguin Colony',
      'Simon’s Town Historic Naval Mile',
      'Cape Point Nature Reserve (Table Mountain National Park)',
      'Cape of Good Hope Landmark Sign',
      'Flying Dutchman Funicular to Upper Lighthouse',
      'Chapman’s Peak Scenic Drive',
      'Hout Bay Harbour & Mariner’s Wharf',
      'Muizenberg Colourful Beach Huts',
    ],
    enquiryDestinationValue: 'Cape Peninsula',
    enquiryExperienceValue: 'Cape Peninsula',
  },
  {
    id: 'exp-franschhoek-tram',
    categoryLabel: 'Wine & Culinary',
    title: 'Franschhoek Wine Tram Experience',
    description:
      'Discover the Franschhoek Valley through cellar visits, vineyard scenery, wine tastings and relaxed Winelands dining.',
    ctaText: 'View Details',
    image: IMAGES.franschhoekTram,
    alt: 'Franschhoek Wine Tram Experience preview',
    categoryId: 'winelands',
    activityIds: [
      'franschhoek-wine-tram',
      'franschhoek',
      'stellenbosch',
      'paarl',
      'wine-tasting',
      'cellar-tours',
      'wine-food-pairing',
      'vineyard-lunch',
    ],
    modalDescription:
      'Experience the Franschhoek Valley aboard the famous Wine Tram, visiting historic estates for guided cellar tours, curated wine tastings and leisurely vineyard dining.',
    attractions: [
      'Franschhoek Wine Tram Hop-On Experience',
      'Franschhoek French Huguenot Village',
      'Stellenbosch Wine Valley Drive',
      'Paarl Valley & Granite Domes Route',
      'Signature Estate Wine Tasting',
      'Guided Working Wine Cellar & Barrel Tour',
      'Artisanal Cheese, Chocolate & Wine Pairing',
      'Vineyard Estate Restaurant Lunch Experience',
    ],
    enquiryDestinationValue: 'Cape Winelands',
    enquiryExperienceValue: 'Wine & Culinary',
  },
  {
    id: 'exp-aquila-safari',
    categoryLabel: 'Safari Experience',
    title: 'Aquila Safari Experience',
    description:
      'Enjoy a guided Big Five safari experience within reach of Cape Town, with half-day, full-day and overnight options.',
    ctaText: 'View Details',
    image: IMAGES.aquilaSafari,
    alt: 'Aquila Safari Experience preview',
    categoryId: 'safari',
    activityIds: [
      'aquila-half-day',
      'aquila-full-day',
      'big-five-game-drive',
      'quad-bike-safari',
      'horseback-safari',
      'safari-lunch',
      'overnight-safari',
      'private-safari-transfers',
    ],
    modalDescription:
      'Travel from Cape Town into the Karoo for an unforgettable wildlife safari at Aquila Private Game Reserve, with guided 4x4 game drives, optional quad bike or horseback safaris and private transfers.',
    attractions: [
      'Aquila Private Game Reserve Half-Day Safari',
      'Aquila Private Game Reserve Full-Day Safari',
      'Guided Big Five 4x4 Game Drive',
      'Outback Quad Bike Wildlife Trail',
      'Guided Horseback Bushveld Safari',
      'Safari Boma & Bush Lodge Buffet Lunch',
      'Overnight Luxury Safari Lodge Extension',
      'Long-Distance Private Reserve Road Transfer Supplement',
    ],
    enquiryDestinationValue: 'South African Safari',
    enquiryExperienceValue: 'Wildlife & Safari',
  },
];

export interface TourCategoryCard {
  id: string;
  title: string;
  locationLabel: string;
  description: string;
  modalDescription: string;
  categoryId: CategoryId;
  activityIds: string[];
  /** Only the 3 signature Cape tours are displayed in the homepage Popular Tours 3-card grid */
  showOnHomepage: boolean;
  images: { src: string; alt: string }[];
  modalHeroImage: string;
  modalHeroAlt: string;
  attractions: string[];
  enquiryDestinationValue: string;
  enquiryExperienceValue: string;
}

export const POPULAR_TOUR_CARDS: TourCategoryCard[] = [
  {
    id: 'tour-cape-town-city',
    title: 'Cape Town City Tour',
    locationLabel: 'Cape Town, South Africa',
    description:
      'Discover Cape Town’s historic centre, Table Mountain, colourful neighbourhoods, museums, gardens and Atlantic coastline.',
    modalDescription:
      'Our private or guided Cape Town City Tour brings together the Mother City’s iconic landmarks, from Table Mountain and the colourful streets of Bo-Kaap to historic gardens, museums and Atlantic beaches.',
    categoryId: 'city',
    activityIds: [
      'table-mountain',
      'bo-kaap',
      'greenmarket-square',
      'companys-garden',
      'va-waterfront',
      'robben-island',
      'castle-good-hope',
      'district-six',
      'kirstenbosch',
      'camps-bay',
      'clifton-beaches',
    ],
    showOnHomepage: true,
    images: [
      {
        src: IMAGES.localTableMountain,
        alt: 'Cape Town City Tour primary preview',
      },
      {
        src: IMAGES.localBoKaapHouses,
        alt: 'Cape Town City Tour highlight preview 1',
      },
      {
        src: IMAGES.localCampsBay,
        alt: 'Cape Town City Tour highlight preview 2',
      },
      {
        src: IMAGES.culinaryGastronomy,
        alt: 'Cape Town City Tour highlight preview 3',
      },
    ],
    modalHeroImage: IMAGES.localTableMountain,
    modalHeroAlt: 'Cape Town City Tour preview',
    attractions: [
      'Table Mountain Aerial Cableway',
      'Bo-Kaap Heritage Quarter Walk',
      'Greenmarket Square',
      'Company’s Garden & Historic Precinct',
      'V&A Waterfront Harbour Precinct',
      'Robben Island Museum Ferry & Guided Tour',
      'Castle of Good Hope',
      'District Six Museum',
      'Kirstenbosch National Botanical Garden',
      'Camps Bay Promenade & Twelve Apostles',
      'Clifton Beaches Viewpoint',
    ],
    enquiryDestinationValue: 'Cape Town',
    enquiryExperienceValue: 'City & Sightseeing',
  },
  {
    id: 'tour-cape-peninsula',
    title: 'Cape Peninsula Tour',
    locationLabel: 'Cape Peninsula, South Africa',
    description:
      'Follow the coastline past Hout Bay and Chapman’s Peak to Cape Point, the Cape of Good Hope and Boulders Beach.',
    modalDescription:
      'Experience one of the world’s great coastal journeys along the Cape Peninsula, taking in Hout Bay, Chapman’s Peak Drive, Cape Point, the Cape of Good Hope and the penguins at Boulders Beach.',
    categoryId: 'peninsula',
    activityIds: [
      'hout-bay',
      'seal-island',
      'chapmans-peak',
      'noordhoek',
      'cape-point',
      'cape-of-good-hope',
      'flying-dutchman',
      'boulders-beach',
      'simons-town',
      'muizenberg',
    ],
    showOnHomepage: true,
    images: [
      {
        src: IMAGES.suppliedCapePeninsula,
        alt: 'Cape Peninsula Tour primary preview',
      },
      {
        src: IMAGES.capePointCliffs,
        alt: 'Cape Peninsula Tour highlight preview 1',
      },
      {
        src: IMAGES.localBouldersBeach,
        alt: 'Cape Peninsula Tour highlight preview 2',
      },
      {
        src: IMAGES.localCampsBay,
        alt: 'Cape Peninsula Tour highlight preview 3',
      },
    ],
    modalHeroImage: IMAGES.suppliedCapePeninsula,
    modalHeroAlt: 'Cape Peninsula Tour preview',
    attractions: [
      'Hout Bay Harbour & Mariner’s Wharf',
      'Seal Island Boat Cruise (Duiker Island)',
      'Chapman’s Peak Scenic Drive',
      'Noordhoek Panorama & Farm Village',
      'Cape Point Nature Reserve (Table Mountain National Park)',
      'Cape of Good Hope Landmark Sign',
      'Flying Dutchman Funicular to Upper Lighthouse',
      'Boulders Beach Penguin Colony',
      'Simon’s Town Historic Naval Mile',
      'Muizenberg Colourful Beach Huts',
    ],
    enquiryDestinationValue: 'Cape Peninsula',
    enquiryExperienceValue: 'Cape Peninsula',
  },
  {
    id: 'tour-cape-winelands',
    title: 'Cape Winelands Tour',
    locationLabel: 'Cape Winelands, South Africa',
    description:
      'Explore Stellenbosch, Franschhoek and Paarl with cellar tours, wine and food pairings, vineyard lunches and country markets.',
    modalDescription:
      'Spend a relaxed day in the Cape Winelands exploring historic Stellenbosch, Franschhoek and Paarl with curated wine tastings, cellar tours, vineyard lunches and local sanctuaries.',
    categoryId: 'winelands',
    activityIds: [
      'stellenbosch',
      'franschhoek',
      'paarl',
      'wine-tasting',
      'cellar-tours',
      'wine-food-pairing',
      'vineyard-lunch',
      'franschhoek-wine-tram',
      'historical-stellenbosch',
      'local-markets',
      'drakenstein-lion-park',
      'wildlife-sanctuaries',
    ],
    showOnHomepage: true,
    images: [
      {
        src: IMAGES.romanticWinelands,
        alt: 'Cape Winelands Tour primary preview',
      },
      {
        src: IMAGES.capeWinelands,
        alt: 'Cape Winelands Tour highlight preview 1',
      },
      {
        src: IMAGES.franschhoekTram,
        alt: 'Cape Winelands Tour highlight preview 2',
      },
      {
        src: 'https://images.pexels.com/photos/15578781/pexels-photo-15578781.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Cape Winelands Tour highlight preview 3',
      },
    ],
    modalHeroImage: IMAGES.romanticWinelands,
    modalHeroAlt: 'Cape Winelands Tour preview',
    attractions: [
      'Stellenbosch Wine Valley Drive',
      'Franschhoek French Huguenot Village',
      'Paarl Valley & Granite Domes Route',
      'Signature Estate Wine Tasting',
      'Guided Working Wine Cellar & Barrel Tour',
      'Artisanal Cheese, Chocolate & Wine Pairing',
      'Vineyard Estate Restaurant Lunch Experience',
      'Franschhoek Wine Tram Hop-On Experience',
      'Historical Stellenbosch Oak-Lined Walking Tour',
      'Winelands Farm & Craft Market Visit',
      'Drakenstein Lion Park Sanctuary',
      'Winelands Cheetah Outreach & Raptor Sanctuary',
    ],
    enquiryDestinationValue: 'Cape Winelands',
    enquiryExperienceValue: 'Wine & Culinary',
  },
  {
    id: 'tour-wildlife-safari',
    title: 'Safari & Wildlife Tour',
    locationLabel: 'Western Cape & Karoo, South Africa',
    description:
      'Experience guided Big Five game drives, quad bike or horseback safaris and private reserve transfers from Cape Town.',
    modalDescription:
      'Venture into South Africa’s private game reserves for authentic Big Five wildlife sightings, guided open-vehicle game drives, safari lunches and optional overnight bush lodge stays.',
    categoryId: 'safari',
    activityIds: [
      'aquila-half-day',
      'aquila-full-day',
      'big-five-game-drive',
      'quad-bike-safari',
      'horseback-safari',
      'safari-lunch',
      'overnight-safari',
      'private-safari-transfers',
    ],
    showOnHomepage: false,
    images: [
      {
        src: IMAGES.suppliedSafari,
        alt: 'Safari & Wildlife Tour primary preview',
      },
      {
        src: IMAGES.aquilaSafari,
        alt: 'Safari & Wildlife Tour highlight preview 1',
      },
      {
        src: IMAGES.wildlifeSavanna,
        alt: 'Safari & Wildlife Tour highlight preview 2',
      },
      {
        src: IMAGES.luxuryLodge,
        alt: 'Safari & Wildlife Tour highlight preview 3',
      },
    ],
    modalHeroImage: IMAGES.suppliedSafari,
    modalHeroAlt: 'Safari & Wildlife Tour preview',
    attractions: [
      'Aquila Private Game Reserve Half-Day Safari',
      'Aquila Private Game Reserve Full-Day Safari',
      'Guided Big Five 4x4 Game Drive',
      'Outback Quad Bike Wildlife Trail',
      'Guided Horseback Bushveld Safari',
      'Safari Boma & Bush Lodge Buffet Lunch',
      'Overnight Luxury Safari Lodge Extension',
      'Long-Distance Private Reserve Road Transfer Supplement',
    ],
    enquiryDestinationValue: 'South African Safari',
    enquiryExperienceValue: 'Wildlife & Safari',
  },
  {
    id: 'tour-rest-of-africa',
    title: 'Rest of Africa Journeys',
    locationLabel: 'Southern & East Africa',
    description:
      'Multi-day journeys connecting the Garden Route, Kruger National Park, Victoria Falls, Namibia, Botswana and East Africa.',
    modalDescription:
      'Combine Cape Town with Southern and East Africa’s most celebrated destinations through custom multi-day itineraries, private transfers, lodges and regional flights.',
    categoryId: 'rest-of-africa',
    activityIds: [
      'garden-route-journey',
      'kruger-greater-safari',
      'victoria-falls-extension',
      'namibia-desert-coast',
      'botswana-okavango-chobe',
      'east-africa-migration',
    ],
    showOnHomepage: false,
    images: [
      {
        src: IMAGES.suppliedRestOfAfrica,
        alt: 'Rest of Africa Journeys primary preview',
      },
      {
        src: IMAGES.coastalCliffs,
        alt: 'Rest of Africa Journeys highlight preview 1',
      },
      {
        src: 'https://images.pexels.com/photos/34175035/pexels-photo-34175035.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Rest of Africa Journeys highlight preview 2',
      },
      {
        src: 'https://images.pexels.com/photos/35301860/pexels-photo-35301860.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Rest of Africa Journeys highlight preview 3',
      },
    ],
    modalHeroImage: IMAGES.suppliedRestOfAfrica,
    modalHeroAlt: 'Rest of Africa Journeys preview',
    attractions: [
      'Garden Route & Tsitsikamma Coastal Journey',
      'Kruger National Park & Private Reserves Safari',
      'Victoria Falls & Zambezi River Extension',
      'Namibia Sossusvlei Dunes & Etosha Safari',
      'Botswana Okavango Delta & Chobe River Safari',
      'East Africa Safari (Kenya & Tanzania)',
    ],
    enquiryDestinationValue: 'Other African Destination',
    enquiryExperienceValue: 'Wildlife & Safari',
  },
];

export interface InspirationCategoryItem {
  id: string;
  title: string;
  shortDesc: string;
  image: string;
  alt: string;
  categoryId: CategoryId;
  activityIds: string[];
  modalDescription: string;
  attractions: string[];
  enquiryDestinationValue: string;
  enquiryExperienceValue: string;
}

export const INSPIRATION_CATEGORIES: InspirationCategoryItem[] = [
  {
    id: 'insp-family',
    title: 'Family Holidays',
    shortDesc:
      'Family-friendly itineraries, memorable destinations, and comfortable travel experiences.',
    image: IMAGES.familyBeach,
    alt: 'Family Holidays travel experience',
    categoryId: 'city',
    activityIds: [
      'table-mountain',
      'va-waterfront',
      'kirstenbosch',
      'boulders-beach',
      'seal-island',
      'flying-dutchman',
      'drakenstein-lion-park',
      'wildlife-sanctuaries',
      'aquila-half-day',
    ],
    modalDescription:
      'Designed for families travelling together, our family holidays balance iconic landmarks, wildlife encounters and relaxed coastal stops at a comfortable pace for all ages.',
    attractions: [
      'Table Mountain Aerial Cableway',
      'V&A Waterfront Harbour Precinct',
      'Kirstenbosch National Botanical Garden',
      'Boulders Beach Penguin Colony',
      'Seal Island Boat Cruise (Duiker Island)',
      'Flying Dutchman Funicular to Upper Lighthouse',
      'Drakenstein Lion Park Sanctuary',
      'Winelands Cheetah Outreach & Raptor Sanctuary',
      'Aquila Private Game Reserve Half-Day Safari',
    ],
    enquiryDestinationValue: 'Cape Town',
    enquiryExperienceValue: 'Family Holiday',
  },
  {
    id: 'insp-business-events',
    title: 'Business & Events',
    shortDesc:
      'Corporate travel, business visits, meetings, conferences, and event arrangements.',
    image: IMAGES.localTableMountain,
    alt: 'Business & Events corporate travel experience',
    categoryId: 'city',
    activityIds: [
      'va-waterfront',
      'table-mountain',
      'camps-bay',
      'chapmans-peak',
      'stellenbosch',
      'franschhoek',
      'wine-tasting',
      'vineyard-lunch',
      'aquila-half-day',
    ],
    modalDescription:
      'Seamless corporate travel, executive transfers, conference logistics, incentive itineraries and private hospitality experiences across Cape Town and Southern Africa.',
    attractions: [
      'V&A Waterfront Harbour Precinct',
      'Table Mountain Aerial Cableway',
      'Camps Bay Promenade & Twelve Apostles',
      'Chapman’s Peak Scenic Drive',
      'Stellenbosch Wine Valley Drive',
      'Franschhoek French Huguenot Village',
      'Signature Estate Wine Tasting',
      'Vineyard Estate Restaurant Lunch Experience',
      'Aquila Private Game Reserve Half-Day Safari',
    ],
    enquiryDestinationValue: 'Cape Town',
    enquiryExperienceValue: 'Business & Events',
  },
  {
    id: 'insp-weddings-honeymoons',
    title: 'Weddings & Honeymoons',
    shortDesc:
      'Romantic experiences, wedding travel, honeymoon arrangements, and special celebrations.',
    image: IMAGES.romanticWinelands,
    alt: 'Weddings & Honeymoons romantic travel experience',
    categoryId: 'winelands',
    activityIds: [
      'franschhoek',
      'stellenbosch',
      'paarl',
      'wine-tasting',
      'wine-food-pairing',
      'vineyard-lunch',
      'franschhoek-wine-tram',
      'camps-bay',
      'chapmans-peak',
      'overnight-safari',
    ],
    modalDescription:
      'Celebrate a wedding, honeymoon or anniversary with private Winelands dining, scenic sunset coastal drives and luxury safari lodge stays tailored around your celebration.',
    attractions: [
      'Franschhoek French Huguenot Village',
      'Stellenbosch Wine Valley Drive',
      'Paarl Valley & Granite Domes Route',
      'Signature Estate Wine Tasting',
      'Artisanal Cheese, Chocolate & Wine Pairing',
      'Vineyard Estate Restaurant Lunch Experience',
      'Franschhoek Wine Tram Hop-On Experience',
      'Camps Bay Promenade & Twelve Apostles',
      'Chapman’s Peak Scenic Drive',
      'Overnight Luxury Safari Lodge Extension',
    ],
    enquiryDestinationValue: 'Cape Winelands',
    enquiryExperienceValue: 'Wedding & Honeymoon',
  },
];
