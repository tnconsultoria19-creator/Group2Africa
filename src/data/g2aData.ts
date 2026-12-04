/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CARD_PLACEHOLDER_IMAGE, type CategoryId } from '../config/pricingConfig';
import { getImageAsset } from './imageAssets';

export { CARD_PLACEHOLDER_IMAGE };

const SITE_BASE_URL = import.meta.env.BASE_URL;

const collagePhoto = (assetId: string) => {
  const asset = getImageAsset(assetId);
  return {
    src: asset.imageUrl,
    alt: asset.description,
    objectPosition: asset.objectPosition,
  };
};

export const IMAGES = {
  // Tightly trimmed transparent Group2Africa Tours & Safaris logo artwork (515×387)
  brandLogo: `${SITE_BASE_URL}images/g2a/group2africa-logo.png`,
  localHeroCapeTown: `${SITE_BASE_URL}images/g2a/hero-cape-town.jpg`,
  aboutStory: getImageAsset('about-story').imageUrl,
  aboutStoryPosition: getImageAsset('about-story').objectPosition,
  cardPlaceholder: getImageAsset('dest-cape-town').imageUrl,
};

export type PackageTier = 'Bronze' | 'Silver' | 'Gold';

export interface PackageOption {
  tier: PackageTier;
  subtitle: string;
  image: string;
  alt: string;
  imagePosition: string;
  description: string;
  includes: string[];
  excludes?: string[];
}

export const PACKAGE_OPTIONS: PackageOption[] = [
  {
    tier: 'Bronze',
    subtitle: 'Transport-Only Flexible',
    image: getImageAsset('pkg-bronze').imageUrl,
    alt: getImageAsset('pkg-bronze').description,
    imagePosition: getImageAsset('pkg-bronze').objectPosition,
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
    image: getImageAsset('pkg-silver').imageUrl,
    alt: getImageAsset('pkg-silver').description,
    imagePosition: getImageAsset('pkg-silver').objectPosition,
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
    image: getImageAsset('pkg-gold').imageUrl,
    alt: getImageAsset('pkg-gold').description,
    imagePosition: getImageAsset('pkg-gold').objectPosition,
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
  imagePosition?: string;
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
  imagePosition: string;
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
    image: getImageAsset('dest-cape-town').imageUrl,
    alt: getImageAsset('dest-cape-town').description,
    imagePosition: getImageAsset('dest-cape-town').objectPosition,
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
    image: getImageAsset('dest-cape-winelands').imageUrl,
    alt: getImageAsset('dest-cape-winelands').description,
    imagePosition: getImageAsset('dest-cape-winelands').objectPosition,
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
    image: getImageAsset('dest-cape-peninsula').imageUrl,
    alt: getImageAsset('dest-cape-peninsula').description,
    imagePosition: getImageAsset('dest-cape-peninsula').objectPosition,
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
    image: getImageAsset('dest-wildlife-safari').imageUrl,
    alt: getImageAsset('dest-wildlife-safari').description,
    imagePosition: getImageAsset('dest-wildlife-safari').objectPosition,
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
    image: getImageAsset('dest-rest-of-africa').imageUrl,
    alt: getImageAsset('dest-rest-of-africa').description,
    imagePosition: getImageAsset('dest-rest-of-africa').objectPosition,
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
  imagePosition: string;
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
    image: getImageAsset('boulders-beach').imageUrl,
    alt: getImageAsset('boulders-beach').description,
    imagePosition: getImageAsset('boulders-beach').objectPosition,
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
    image: getImageAsset('franschhoek-wine-tram').imageUrl,
    alt: getImageAsset('franschhoek-wine-tram').description,
    imagePosition: getImageAsset('franschhoek-wine-tram').objectPosition,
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
    image: getImageAsset('aquila-full-day').imageUrl,
    alt: getImageAsset('aquila-full-day').description,
    imagePosition: getImageAsset('aquila-full-day').objectPosition,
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
  images: { src: string; alt: string; objectPosition: string }[];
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
      collagePhoto('table-mountain'),
      collagePhoto('bo-kaap'),
      collagePhoto('va-waterfront'),
      collagePhoto('camps-bay'),
    ],
    modalHeroImage: getImageAsset('table-mountain').imageUrl,
    modalHeroAlt: getImageAsset('table-mountain').description,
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
      collagePhoto('chapmans-peak'),
      collagePhoto('boulders-beach'),
      collagePhoto('cape-of-good-hope'),
      collagePhoto('muizenberg'),
    ],
    modalHeroImage: getImageAsset('chapmans-peak').imageUrl,
    modalHeroAlt: getImageAsset('chapmans-peak').description,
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
      collagePhoto('stellenbosch'),
      collagePhoto('historical-stellenbosch'),
      collagePhoto('franschhoek-wine-tram'),
      collagePhoto('cellar-tours'),
    ],
    modalHeroImage: getImageAsset('stellenbosch').imageUrl,
    modalHeroAlt: getImageAsset('stellenbosch').description,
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
      collagePhoto('dest-wildlife-safari'),
      collagePhoto('aquila-half-day'),
      collagePhoto('big-five-game-drive'),
      collagePhoto('overnight-safari'),
    ],
    modalHeroImage: getImageAsset('dest-wildlife-safari').imageUrl,
    modalHeroAlt: getImageAsset('dest-wildlife-safari').description,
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
      collagePhoto('garden-route-journey'),
      collagePhoto('victoria-falls-extension'),
      collagePhoto('namibia-desert-coast'),
      collagePhoto('botswana-okavango-chobe'),
    ],
    modalHeroImage: getImageAsset('garden-route-journey').imageUrl,
    modalHeroAlt: getImageAsset('garden-route-journey').description,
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
  imagePosition: string;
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
    image: getImageAsset('insp-family').imageUrl,
    alt: getImageAsset('insp-family').description,
    imagePosition: getImageAsset('insp-family').objectPosition,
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
    image: getImageAsset('insp-business-events').imageUrl,
    alt: getImageAsset('insp-business-events').description,
    imagePosition: getImageAsset('insp-business-events').objectPosition,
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
    image: getImageAsset('insp-weddings-honeymoons').imageUrl,
    alt: getImageAsset('insp-weddings-honeymoons').description,
    imagePosition: getImageAsset('insp-weddings-honeymoons').objectPosition,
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
