/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PackageTier = 'Gold' | 'Silver' | 'Bronze';

export interface PackageOption {
  tier: PackageTier;
  image: string;
  alt: string;
  badgeTitle: string;
  description: string;
  includes: string[];
  excludes?: string[];
}

export interface UnifiedModalItem {
  id: string;
  title: string;
  categoryLabel: string;
  description: string;
  image: string;
  alt: string;
  attractions: string[];
  enquiryDestinationValue: string;
  enquiryExperienceValue: string;
}

export interface DestinationItem {
  id: string;
  name: string;
  shortDesc: string;
  modalDescription: string;
  image: string;
  alt: string;
  attractions: string[];
  enquiryDestinationValue: string;
  enquiryExperienceValue: string;
}

export interface FeaturedExperienceCard {
  id: string;
  title: string;
  shortDesc: string;
  modalDescription: string;
  image: string;
  alt: string;
  categoryLabel: string;
  attractions: string[];
  enquiryDestinationValue: string;
  enquiryExperienceValue: string;
}

export interface TourCategoryCard {
  id: string;
  title: string;
  description: string;
  modalDescription: string;
  images: { src: string; alt: string }[];
  modalHeroImage: string;
  modalHeroAlt: string;
  attractions: string[];
  enquiryDestinationValue: string;
  enquiryExperienceValue: string;
}

export interface InspirationCategoryItem {
  id: string;
  title: string;
  shortDesc: string;
  modalDescription: string;
  image: string;
  alt: string;
  attractions: string[];
  enquiryDestinationValue: string;
  enquiryExperienceValue: string;
}

// Verified Local Cape Town Images (/src/assets/images/) + Verified South African Reference Assets
export const IMAGES = {
  // Local verified Cape Town & Cape Peninsula photographic assets
  localHeroCapeTown: new URL('../assets/images/hero_cape_town_1796209522540.jpg', import.meta.url).href,
  localTableMountain: new URL('../assets/images/table_mountain_1796209522887.jpg', import.meta.url).href,
  localCampsBay: new URL('../assets/images/camps_bay_1796209524086.jpg', import.meta.url).href,
  localBouldersBeach: new URL('../assets/images/boulders_beach_1796209524053.jpg', import.meta.url).href,
  localCapePointCoastalRoad: new URL('../assets/images/cape_point_1796209524749.jpg', import.meta.url).href,
  localBoKaapHouses: new URL('../assets/images/bokaap_houses_1796209525510.jpg', import.meta.url).href,

  // Primary verified external reference images from brief
  campsBay:
    'https://res.cloudinary.com/worldpackers/image/upload/c_limit%2Cf_auto%2Cq_auto%2Cw_1140/l8rtprlwnojicmqkakcz',
  boKaap:
    'https://gangwaze.supabase.co/storage/v1/object/public/system/cruise-excursions/cape-town-south-africa-table-mountain-signal-hill-bo-kaap-and-robben-island-luxury-private-tour-0f115.jpg',
  franschhoekTram:
    'https://www.franschhoekboutiquehotel.co.za/system/refinery/images/W1siZiIsIjIwMjUvMDQvMDIvMDkvMDMvMDIvZjFiNGQwNmQtYzNmZS00NzMwLTgwOWItM2I3NWUyZTRmMWQ2L0ZSQU5TQ0hIT0VLIEJPVVRJUVVFIEhPVEVMIExJT04gUk9BUlNfV0lORSBUUkFNLSBIT0xERVIuanBnIl0sWyJwIiwidGh1bWIiLCI4NTB4NTY3I2MiXV0/FRANSCHHOEK%20BOUTIQUE%20HOTEL%20LION%20ROARS_WINE%20TRAM-%20HOLDER.jpg',
  capeWinelands:
    'https://specials-images.forbesimg.com/imageserve/617d40897e4a13fb0c06fdde/Cape-winelands--South-Africa/960x0.jpg?fit=scale',
  capePoint:
    'https://humbo.s3.eu-north-1.amazonaws.com/place-photo/65926fe57761021efd37e586/zleS-i2Ws2.jpeg',
  aquilaSafari:
    'https://www.mycapetownstay.com/uploads/1/4/0/8/1408331/aquila-safari-game-drive-2_orig.jpg',

  // Verified Stitch CDN South African & African nature, culinary & coastal visuals (excluding the mismatched Dolomites image)
  wildlifeSavanna:
    'https://lh3.googleusercontent.com/aida/ALJJyrDDfUC07ci8YViqQYVaAVH5GKTezhYIE4siwA9c315RvYgRyV6T-9j9hvfvrNKg6NuU1cVMX5ZqoStbujOuYSt2sTefcrcGsr_KRar1nsFlDjvDAMn-21zynZuYs9r8H3QRkV6V9SCyXCc2K29IfyUoARiRXRljm6oif0wSHAuHzkhtjKxeEBpPdIzR2kiTM7vb1l4WmmihrehsZvOYPmUgtpTZMtB0yZgZubc3wl7jWCi52h-f',
  coastalCliffs:
    'https://lh3.googleusercontent.com/aida/ALJJyrCyLNTGUdGGuY_jWm4FKTIaeLY8NqhiJ91Jh1fS0B2SoxzdIEap5Nq7rj6y371bUMxIUb2uONbHRYBPOwv2JaIWNcXL8eJxTQQTreXfZLQ2PLFlLR4F8_awLj8lUYbKEh_e2sdOcESVD7kz2f61utntEnh2Q7z13nN4phJ9iZLj39zi1tavtVwmwR4N-YvhyQbDFMgru1HRrMo-M8h054pXcAkA3dpZGcToc_iijbv9tCnefLk',
  mountainAdventure:
    'https://lh3.googleusercontent.com/aida/ALJJyrBmTirHZZx7lHZ59mQMmfxtSeYDlL6rNvA9MbPFE9SxvWfaUuCQfz5NAk_-jDXaYVUSwAuR07JYFgL-Cv62EOs0C11egk4T5uP3Q4gdMXl-bQtGfAWv_uJqBOviVM3b9Wt0WqCESbmTeWHxmVbUrUw40zZry56Vze2JfESrhzMz_WsseO5bzn2zyqYBCY8OXl1PRhcmB9ZFirvBSy1xmjyB1POr2ZjMTt69Js8iLLoFHmUw3fJs5g',
  culinaryGastronomy:
    'https://lh3.googleusercontent.com/aida/ALJJyrAYMo5-QDdoBmEvzNPc8hrvYzXbKU7kxgk6PO2DWPDCpNHDVHb3jlaHHJKDOfoTcLGwpcesO9KxhvDd1ebXigDZAs6HxOWYNWHJBbTl9AYoyt7qv9Uc33X2Cvw0AQoG-FkAMNX4G5wdcTbLFahvoBBEERmFDnXChyMrj1ZJbwTvgTz2NxxawFqkQsj_Pn43R4n0-IUB7RMtdeS55vtAN5sBaTC5Qj-29V62cGzN7Gxfi9Vxdw',
  romanticWinelands:
    'https://lh3.googleusercontent.com/aida/ALJJyrDB8qUBIaU0CvqdXN0mH4eRvoz_85Bvt0ogqk0TShmi9L-7gjwuistBwGuY2gnvO-8_yQUYu2EZVRuwwh3ToK9q95c2CulKsDGeqM6ZJxT2_wgjnBzHBTB5fkH86vJjO5a73FMW-hUCxzW1eXSNh3KD9McikQVZ3EXfYxOsn9cvG5VT8fUjX36xoWZep0iz1NA20zSbuVgAaKmD9v9L0mquPNjGA6yckokIv6sujVW1ON7ojTY',
};

// Package Options for Right Column of the Two-Column Details Modal (Section 4 of brief)
export const PACKAGE_OPTIONS: PackageOption[] = [
  {
    tier: 'Gold',
    image: IMAGES.aquilaSafari,
    alt: 'Premium safari experience in a South African private game reserve',
    badgeTitle: 'GOLD — PREMIUM EXPERIENCE',
    description:
      'Private return collection and drop-off, water and non-alcoholic refreshments in the vehicle for both journeys and while touring, standard admission for selected attractions, lunch, and priority entry where the venue offers it. Selected premium experiences are covered only when listed as included in the confirmed itinerary; specialist add-ons may cost extra.',
    includes: [
      'Private return transport: collection from your hotel, accommodation or agreed address, travel between selected stops, and drop-off at the end of the tour.',
      'Bottled water and non-alcoholic refreshments in the vehicle for the outbound journey, return journey and during the tour.',
      'Standard admission tickets for the attractions selected in your itinerary.',
      'Selected premium experiences specifically listed as included in your confirmed itinerary. Specialist add-ons may carry an additional charge.',
      'Lunch during the tour.',
      'Priority or fast-track admission where the attraction offers it and availability is confirmed.',
    ],
  },
  {
    tier: 'Silver',
    image: IMAGES.franschhoekTram,
    alt: 'Franschhoek Wine Tram passing through Cape Winelands vineyards',
    badgeTitle: 'SILVER — COMFORT EXPERIENCE',
    description:
      'Private return transport with collection and drop-off at your accommodation or agreed meeting point. Bottled water and non-alcoholic refreshments are provided in the vehicle on the way to and from attractions and while touring. Standard admission tickets for the attractions selected in your itinerary are included.',
    includes: [
      'Private return transport: collection from your hotel, accommodation or agreed address, travel between selected stops, and drop-off at the end of the tour.',
      'Bottled water and non-alcoholic refreshments in the vehicle for the outbound journey, return journey and while touring.',
      'Standard admission tickets for the attractions selected in your itinerary.',
    ],
    excludes: ['Lunch and meals (you may stop at a restaurant at your own cost).', 'Priority / fast-track admission.', 'Premium activities and specialist experiences not listed as standard admission.'],
  },
  {
    tier: 'Bronze',
    image: IMAGES.localTableMountain,
    alt: 'Table Mountain overlooking Cape Town',
    badgeTitle: 'BRONZE — ESSENTIAL EXPERIENCE',
    description:
      'Private return transport with collection and drop-off at your accommodation or agreed meeting point, plus travel between the places on your agreed route. This is a transport-only option: you pay each attraction directly for entry, activities, food and drinks.',
    includes: [
      'Private return transport with a professional driver.',
      'Collection from your hotel, accommodation or agreed address and drop-off at the end of the tour.',
      'Travel between the destinations on the agreed itinerary.',
    ],
    excludes: ['Bottled water and refreshments in the vehicle.', 'All attraction entrance tickets and activity fees.', 'Lunch, meals and drinks.'],
  },
];

// 5 Main Destination Cards (#popular-destinations)
export const DESTINATIONS: DestinationItem[] = [
  {
    id: 'dest-cape-town',
    name: 'Cape Town',
    shortDesc:
      'Discover a vibrant city surrounded by mountains, beaches and unforgettable attractions.',
    modalDescription:
      "Discover Cape Town's iconic landmarks, rich history and vibrant neighbourhoods through a personalised sightseeing experience.",
    image: IMAGES.localBoKaapHouses,
    alt: 'Colourful heritage houses of Bo-Kaap beneath Table Mountain in Cape Town',
    attractions: [
      'Table Mountain',
      'Bo-Kaap',
      'Greenmarket Square',
      "Company's Garden",
      'V&A Waterfront',
      'Robben Island',
      'Castle of Good Hope',
      'District Six Museum',
      'Kirstenbosch Botanical Gardens',
    ],
    enquiryDestinationValue: 'Cape Town',
    enquiryExperienceValue: 'City & Sightseeing',
  },
  {
    id: 'dest-cape-winelands',
    name: 'Cape Winelands',
    shortDesc: 'Explore beautiful vineyards, wine estates and memorable culinary experiences.',
    modalDescription:
      'Discover historic wine valleys, celebrated vineyards and curated food and wine pairings across the Cape Winelands.',
    image: IMAGES.franschhoekTram,
    alt: 'Franschhoek Wine Tram travelling through the Cape Winelands vineyards',
    attractions: [
      'Franschhoek Wine Tram',
      'Stellenbosch',
      'Paarl',
      'Wine Tasting',
      'Cellar Tours',
      'Wine & Food Pairing',
      'Vineyard Lunch',
      'Historical Town Tours',
    ],
    enquiryDestinationValue: 'Cape Winelands',
    enquiryExperienceValue: 'Wine & Culinary',
  },
  {
    id: 'dest-cape-peninsula',
    name: 'Cape Peninsula',
    shortDesc: 'Experience scenic coastal roads, beautiful beaches and spectacular ocean views.',
    modalDescription:
      'Explore dramatic coastal cliffs, pristine Atlantic and False Bay beaches, and iconic nature reserves along the Cape Peninsula.',
    image: IMAGES.localCapePointCoastalRoad,
    alt: 'Dramatic coastal road and cliffs at Cape Point on the Cape Peninsula',
    attractions: [
      'Camps Bay',
      'Clifton Beaches',
      'Hout Bay',
      'Seal Island',
      "Chapman's Peak Drive",
      'Noordhoek',
      'Cape Point',
      'Cape of Good Hope',
      'Boulders Beach',
      "Simon's Town",
    ],
    enquiryDestinationValue: 'Cape Peninsula',
    enquiryExperienceValue: 'Cape Peninsula',
  },
  {
    id: 'dest-wildlife-safari',
    name: 'Wildlife & Safari',
    shortDesc: 'Discover African wildlife and experience guided safari adventures.',
    modalDescription:
      'Experience guided game drives, private reserves and ethical wildlife sanctuaries across South Africa.',
    image: IMAGES.aquilaSafari,
    alt: 'Guided open-vehicle wildlife safari game drive in South Africa',
    attractions: [
      'Big Five Safari',
      'Aquila Safari Experience',
      'Guided 4x4 Game Drive',
      'Drakenstein Lion Park',
      'Overnight Safari Lodge Stay',
      'Multi-Day South African Safari',
    ],
    enquiryDestinationValue: 'South African Safari',
    enquiryExperienceValue: 'Wildlife & Safari',
  },
  {
    id: 'dest-rest-of-africa',
    name: 'Rest of Africa',
    shortDesc: 'Extend your journey across iconic destinations throughout Southern and East Africa.',
    modalDescription:
      'Explore extraordinary destinations beyond Cape Town, from the Garden Route and Kruger National Park to premier African landmarks.',
    image: IMAGES.wildlifeSavanna,
    alt: 'African savanna landscape and regional safari touring across Africa',
    attractions: [
      'Garden Route & Overberg Coast',
      'Kruger National Park Safari',
      'Victoria Falls Experience',
      'Okavango Delta & Chobe',
      'Namibia Desert & Dunes',
      'East African Safari Extensions',
      'Multi-Country African Itineraries',
    ],
    enquiryDestinationValue: 'Other African Destination',
    enquiryExperienceValue: 'Wildlife & Safari',
  },
];

// 3 Featured Experiences (#promotions)
export const FEATURED_EXPERIENCES: FeaturedExperienceCard[] = [
  {
    id: 'exp-private-tours',
    title: 'Private Tours & Excursions',
    shortDesc:
      'Discover Cape Town and beyond through personalised private and group tours.',
    modalDescription:
      'Explore Cape Town, the Cape Peninsula and surrounding highlights at your own pace with private transport and tailored guiding.',
    image: IMAGES.localCampsBay,
    alt: 'Camps Bay coastline and Twelve Apostles mountains in Cape Town',
    categoryLabel: 'Private & Group Touring',
    attractions: [
      'Table Mountain',
      'Bo-Kaap',
      'V&A Waterfront',
      'Camps Bay & Clifton Beaches',
      "Chapman's Peak Drive",
      'Cape Point & Cape of Good Hope',
      'Boulders Beach Penguins',
      'Kirstenbosch Botanical Gardens',
    ],
    enquiryDestinationValue: 'Cape Town',
    enquiryExperienceValue: 'City & Sightseeing',
  },
  {
    id: 'exp-wine-culinary',
    title: 'Wine & Culinary Journeys',
    shortDesc:
      'Discover beautiful wine estates, local cuisine and memorable tasting experiences.',
    modalDescription:
      'Experience South Africa’s celebrated wine valleys and culinary heritage across Franschhoek, Stellenbosch and Paarl.',
    image: IMAGES.franschhoekTram,
    alt: 'Franschhoek Wine Tram and lush vineyards in the Cape Winelands',
    categoryLabel: 'Wine & Gastronomy',
    attractions: [
      'Franschhoek Wine Tram',
      'Stellenbosch Wine Estates',
      'Paarl Vineyards',
      'Wine Tasting',
      'Cellar Tours',
      'Wine & Food Pairing',
      'Vineyard Lunch',
      'Historical Town Tours',
    ],
    enquiryDestinationValue: 'Cape Winelands',
    enquiryExperienceValue: 'Wine & Culinary',
  },
  {
    id: 'exp-wildlife-safari',
    title: 'Wildlife & Safari',
    shortDesc: 'Experience African wildlife and unforgettable guided safari adventures.',
    modalDescription:
      'Encounter Africa’s remarkable wildlife through professionally guided reserve game drives, sanctuaries and multi-day safari journeys.',
    image: IMAGES.aquilaSafari,
    alt: 'Safari game viewer vehicle exploring an African wildlife reserve',
    categoryLabel: 'Wildlife & Nature',
    attractions: [
      'Big Five Safari',
      'Aquila Safari Experience',
      'Guided 4x4 Game Drive',
      'Drakenstein Lion Park',
      'Overnight Safari Lodge Stay',
      'Multi-Day South African Safari',
    ],
    enquiryDestinationValue: 'South African Safari',
    enquiryExperienceValue: 'Wildlife & Safari',
  },
];

// 5 Clean Main Tour Cards (#popular-tours)
export const POPULAR_TOUR_CARDS: TourCategoryCard[] = [
  {
    id: 'tour-cape-town-city',
    title: 'Cape Town City Tour',
    description: "Discover Cape Town's landmarks, history and vibrant local culture.",
    modalDescription:
      "Discover Cape Town's iconic landmarks, rich history and vibrant neighbourhoods through a personalised sightseeing experience.",
    images: [
      {
        src: IMAGES.localTableMountain,
        alt: 'Table Mountain aerial cableway and indigenous fynbos in Cape Town',
      },
      {
        src: IMAGES.localBoKaapHouses,
        alt: 'Colourful heritage homes of Bo-Kaap in Cape Town',
      },
      {
        src: IMAGES.localHeroCapeTown,
        alt: 'Cape Town Atlantic coastline and Lion’s Head at sunset',
      },
    ],
    modalHeroImage: IMAGES.localTableMountain,
    modalHeroAlt: 'Table Mountain and cableway in Cape Town',
    attractions: [
      'Table Mountain',
      'Bo-Kaap',
      'Greenmarket Square',
      "Company's Garden",
      'V&A Waterfront',
      'Robben Island',
      'Castle of Good Hope',
      'District Six Museum',
      'Kirstenbosch Botanical Gardens',
    ],
    enquiryDestinationValue: 'Cape Town',
    enquiryExperienceValue: 'City & Sightseeing',
  },
  {
    id: 'tour-cape-peninsula',
    title: 'Cape Peninsula Tour',
    description: 'Explore spectacular coastlines, beautiful beaches and iconic attractions.',
    modalDescription:
      "Explore spectacular coastlines, scenic ocean drives, penguin beaches and iconic landmarks along the Cape Peninsula.",
    images: [
      {
        src: IMAGES.localCampsBay,
        alt: 'Camps Bay beach and Twelve Apostles mountain range',
      },
      {
        src: IMAGES.localCapePointCoastalRoad,
        alt: 'Scenic coastal road and cliffs at Cape Point on the Cape Peninsula',
      },
      {
        src: IMAGES.localBouldersBeach,
        alt: 'African penguin colony at Boulders Beach near Simon’s Town',
      },
    ],
    modalHeroImage: IMAGES.localCapePointCoastalRoad,
    modalHeroAlt: 'Cape Point cliffs and winding coastal road on the Cape Peninsula',
    attractions: [
      'Camps Bay',
      'Clifton Beaches',
      'Hout Bay',
      'Seal Island',
      "Chapman's Peak Drive",
      'Noordhoek',
      'Cape Point',
      'Cape of Good Hope',
      'Boulders Beach',
      "Simon's Town",
    ],
    enquiryDestinationValue: 'Cape Peninsula',
    enquiryExperienceValue: 'Cape Peninsula',
  },
  {
    id: 'tour-cape-winelands',
    title: 'Cape Winelands Tour',
    description: 'Discover beautiful vineyards, historic towns and memorable wine experiences.',
    modalDescription:
      'Discover beautiful vineyards, historic oak-lined towns, cellar tours and memorable wine and culinary experiences.',
    images: [
      {
        src: IMAGES.franschhoekTram,
        alt: 'Franschhoek Wine Tram in the Cape Winelands',
      },
      {
        src: IMAGES.capeWinelands,
        alt: 'Stellenbosch vineyards and mountain backdrop',
      },
      {
        src: IMAGES.culinaryGastronomy,
        alt: 'Wine estate culinary and tasting experience',
      },
    ],
    modalHeroImage: IMAGES.franschhoekTram,
    modalHeroAlt: 'Franschhoek Wine Tram travelling through Cape Winelands vineyards',
    attractions: [
      'Franschhoek Wine Tram',
      'Stellenbosch',
      'Paarl',
      'Wine Tasting',
      'Cellar Tours',
      'Wine & Food Pairing',
      'Vineyard Lunch',
      'Historical Town Tours',
    ],
    enquiryDestinationValue: 'Cape Winelands',
    enquiryExperienceValue: 'Wine & Culinary',
  },
  {
    id: 'tour-wildlife-safari',
    title: 'Wildlife & Safari Tour',
    description: 'Experience guided game drives, wildlife reserves and authentic African safaris.',
    modalDescription:
      'Experience guided open-vehicle game drives, ethical wildlife sanctuaries and unforgettable safari reserves within reach of Cape Town and across South Africa.',
    images: [
      {
        src: IMAGES.aquilaSafari,
        alt: 'Guided open-vehicle safari game drive at Aquila Private Game Reserve',
      },
      {
        src: IMAGES.wildlifeSavanna,
        alt: 'African wildlife in natural savanna habitat',
      },
      {
        src: IMAGES.mountainAdventure,
        alt: 'Scenic Karoo and South African reserve mountain landscape',
      },
    ],
    modalHeroImage: IMAGES.aquilaSafari,
    modalHeroAlt: 'Guided open-vehicle safari game drive in South Africa',
    attractions: [
      'Big Five Safari',
      'Aquila Safari Experience',
      'Guided 4x4 Game Drive',
      'Drakenstein Lion Park',
      'Overnight Safari Lodge Stay',
      'Multi-Day South African Safari',
    ],
    enquiryDestinationValue: 'South African Safari',
    enquiryExperienceValue: 'Wildlife & Safari',
  },
  {
    id: 'tour-rest-of-africa',
    title: 'Rest of Africa Tour',
    description: 'Explore multi-day journeys across South Africa and iconic African destinations.',
    modalDescription:
      'Extend your travels with custom multi-day itineraries connecting Cape Town, the Garden Route, Kruger National Park and premier destinations across Africa.',
    images: [
      {
        src: IMAGES.wildlifeSavanna,
        alt: 'African wildlife safari across regional African reserves',
      },
      {
        src: IMAGES.coastalCliffs,
        alt: 'Spectacular Southern African coastline and Garden Route scenery',
      },
      {
        src: IMAGES.romanticWinelands,
        alt: 'Sunset over African mountains and valleys',
      },
    ],
    modalHeroImage: IMAGES.wildlifeSavanna,
    modalHeroAlt: 'African safari and multi-country regional travel experience',
    attractions: [
      'Garden Route & Overberg Coast',
      'Kruger National Park Safari',
      'Victoria Falls Experience',
      'Okavango Delta & Chobe',
      'Namibia Desert & Dunes',
      'East African Safari Extensions',
      'Multi-Country African Itineraries',
    ],
    enquiryDestinationValue: 'Other African Destination',
    enquiryExperienceValue: 'Wildlife & Safari',
  },
];

// 5 Inspiration Categories (#inspiration)
export const INSPIRATION_CATEGORIES: InspirationCategoryItem[] = [
  {
    id: 'insp-family',
    title: 'Family Holidays',
    shortDesc: 'Create memorable family experiences across Cape Town and beyond.',
    modalDescription:
      'Plan a relaxed, family-friendly journey featuring wildlife encounters, penguins, cableway rides and spacious private transport.',
    image: IMAGES.localBouldersBeach,
    alt: 'African penguins at Boulders Beach in Cape Town',
    attractions: [
      'Boulders Beach Penguin Colony',
      'Table Mountain Aerial Cableway',
      'V&A Waterfront & Aquarium',
      'Drakenstein Lion Park Sanctuary',
      'Aquila Family Safari Drive',
      "Company's Garden & Kirstenbosch",
      'Camps Bay & Coastal Beaches',
    ],
    enquiryDestinationValue: 'Cape Town',
    enquiryExperienceValue: 'Family Holiday',
  },
  {
    id: 'insp-weddings-honeymoons',
    title: 'Weddings & Honeymoons',
    shortDesc:
      'Celebrate special moments with beautiful destinations and tailored travel experiences.',
    modalDescription:
      'Celebrate your honeymoon, anniversary or destination wedding with romantic Winelands estates, scenic coastal drives and luxury safari lodges.',
    image: IMAGES.romanticWinelands,
    alt: 'Romantic sunset view for weddings and honeymoons in South Africa',
    attractions: [
      'Franschhoek Wine Tram & Private Estates',
      'Romantic Vineyard Lunch & Pairing',
      "Chapman's Peak Sunset Coastal Drive",
      'Camps Bay & Clifton Beaches',
      'Luxury Overnight Safari Lodge Stay',
      'Wedding Guest Private Transport',
    ],
    enquiryDestinationValue: 'Cape Winelands',
    enquiryExperienceValue: 'Wedding & Honeymoon',
  },
  {
    id: 'insp-adventure-outdoors',
    title: 'Adventure & Outdoors',
    shortDesc:
      'Discover exciting outdoor activities, scenic routes and unforgettable adventures.',
    modalDescription:
      'Explore dramatic mountain trails, coastal cliffs, marine excursions and nature reserves across the Cape and Southern Africa.',
    image: IMAGES.mountainAdventure,
    alt: 'Scenic mountain trails and outdoor adventure in South Africa',
    attractions: [
      'Table Mountain National Park',
      'Cape Point & Cape of Good Hope Nature Reserve',
      "Chapman's Peak Coastal Route",
      'Hout Bay & Seal Island Boat Excursion',
      'Kirstenbosch Tree Canopy Walkway',
      'Garden Route Outdoor Extensions',
    ],
    enquiryDestinationValue: 'Cape Peninsula',
    enquiryExperienceValue: 'Adventure',
  },
  {
    id: 'insp-wildlife-safari',
    title: 'Wildlife & Safari',
    shortDesc: 'Experience African wildlife through guided safari and nature experiences.',
    modalDescription:
      'Observe Africa’s iconic wildlife on guided open-vehicle game drives, sanctuary visits and regional safari journeys.',
    image: IMAGES.aquilaSafari,
    alt: 'Guided safari game viewer and African wildlife experience',
    attractions: [
      'Big Five Safari',
      'Aquila Safari Experience',
      'Guided 4x4 Game Drive',
      'Drakenstein Lion Park',
      'Boulders Beach Penguin Colony',
      'Multi-Day South African Safari',
    ],
    enquiryDestinationValue: 'South African Safari',
    enquiryExperienceValue: 'Wildlife & Safari',
  },
  {
    id: 'insp-culture-gastronomy',
    title: 'Culture & Gastronomy',
    shortDesc: 'Explore local heritage, authentic cuisine and the diversity of African culture.',
    modalDescription:
      'Immerse yourself in Cape Town’s living history, heritage neighbourhoods, museum landmarks and acclaimed Winelands gastronomy.',
    image: IMAGES.localBoKaapHouses,
    alt: 'Colourful Bo-Kaap street and cultural heritage in Cape Town',
    attractions: [
      'Bo-Kaap Heritage Quarter',
      'Robben Island Museum',
      'District Six Museum',
      'Castle of Good Hope',
      'Greenmarket Square & Company’s Garden',
      'Stellenbosch & Franschhoek Wine & Food Pairing',
      'Vineyard Lunch Experience',
    ],
    enquiryDestinationValue: 'Cape Town',
    enquiryExperienceValue: 'Cultural Experiences',
  },
];
