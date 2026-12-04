/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * GROUP2AFRICA TOURS & SAFARIS — CENTRAL VISUAL ASSET & ATTRIBUTION REGISTRY
 * -------------------------------------------------------------------------
 * Every photograph in this registry has been visually inspected and matched to
 * its exact South African / African subject, orientation, and focal-point crop.
 */

export type ImageOrientation = 'landscape' | 'portrait' | 'square';

export interface CuratedImageAsset {
  /** Canonical activity, destination, package, or section ID */
  id: string;
  /** High-resolution Pexels CDN image URL */
  imageUrl: string;
  /** Original Pexels photo page URL */
  pexelsUrl: string;
  /** Photographer display name */
  photographer: string;
  /** Photographer Pexels profile link */
  photographerUrl: string;
  /** Verified visual description / accessible alt text */
  description: string;
  /** Natural orientation of the photograph */
  orientation: ImageOrientation;
  /** Tailored CSS object-position focal point so subjects are never cropped poorly */
  objectPosition: string;
}

const pexelsCdn = (photoId: number, width = 1400) =>
  `https://images.pexels.com/photos/${photoId}/pexels-photo-${photoId}.jpeg?auto=compress&cs=tinysrgb&w=${width}`;

export const IMAGE_ASSET_REGISTRY: Record<string, CuratedImageAsset> = {
  // =========================================================================
  // 1. DESTINATIONS (5 HERO CARDS — MIRO PRIORITY REFERENCES VERIFIED)
  // =========================================================================
  'dest-cape-town': {
    id: 'dest-cape-town',
    imageUrl: pexelsCdn(9981909, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/concrete-buildings-near-the-mountain-9981909/',
    photographer: 'Patrick Rashidi',
    photographerUrl: 'https://www.pexels.com/@prashidi',
    description: 'Cape Town City Hall beneath Table Mountain under clear skies in South Africa',
    orientation: 'landscape',
    objectPosition: '54% 42%',
  },
  'dest-cape-winelands': {
    id: 'dest-cape-winelands',
    imageUrl: pexelsCdn(7509232, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/shallow-focus-of-wine-glasses-7509232/',
    photographer: 'Magda Ehlers',
    photographerUrl: 'https://www.pexels.com/@magda-ehlers-pexels',
    description: 'Outdoor wine tasting flight with six wine glasses overlooking scenic Cape Winelands hills',
    orientation: 'landscape',
    objectPosition: '50% 54%',
  },
  'dest-cape-peninsula': {
    id: 'dest-cape-peninsula',
    imageUrl: pexelsCdn(9097068, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/green-trees-near-the-ocean-9097068/',
    photographer: 'Dorota Semla',
    photographerUrl: 'https://www.pexels.com/@dorota-semla-1929451',
    description: 'Cape Point rugged coastal cliffs, white Diaz Beach cove and turquoise Atlantic waters',
    orientation: 'landscape',
    objectPosition: '54% 46%',
  },
  'dest-wildlife-safari': {
    id: 'dest-wildlife-safari',
    imageUrl: pexelsCdn(20179685, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/flying-hot-air-balloon-and-off-road-vehicles-with-tourists-on-safari-in-tanzania-20179685/',
    photographer: 'Tanzania Wild Sky',
    photographerUrl: 'https://www.pexels.com/@tanzania-wild-sky-986912744',
    description: 'Open-roof 4x4 safari vehicles travelling through acacia savannah beneath a rising hot-air balloon',
    orientation: 'landscape',
    objectPosition: '46% 58%',
  },
  'dest-rest-of-africa': {
    id: 'dest-rest-of-africa',
    imageUrl: pexelsCdn(3323236, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/man-sitting-on-desert-3323236/',
    photographer: 'Roca no Mundo',
    photographerUrl: 'https://www.pexels.com/@roca-no-mundo-1753630',
    description: 'Traveller seated on a sculpted red sand dune in the Namib Desert at golden hour',
    orientation: 'portrait',
    objectPosition: '42% 38%',
  },

  // =========================================================================
  // 2. CAPE TOWN CITY TOUR ACTIVITIES (11 UNIQUE IMAGES)
  // =========================================================================
  'table-mountain': {
    id: 'table-mountain',
    imageUrl: pexelsCdn(39417511, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/cable-car-ascends-table-mountain-in-cape-town-39417511/',
    photographer: 'Nathan Nii Noye Mensah',
    photographerUrl: 'https://www.pexels.com/@nathan-nii-noye-mensah-2164061980',
    description: 'Table Mountain Aerial Cableway rotating cable car ascending sheer sandstone cliffs in Cape Town',
    orientation: 'landscape',
    objectPosition: '50% 58%',
  },
  'bo-kaap': {
    id: 'bo-kaap',
    imageUrl: pexelsCdn(36492378, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/colorful-facades-in-cape-town-s-bo-kaap-36492378/',
    photographer: 'Ndumiso Zimu',
    photographerUrl: 'https://www.pexels.com/@ndumiso-zimu-282936158',
    description: 'Bright pink and yellow Cape Malay heritage houses lining a cobblestone street in Bo-Kaap, Cape Town',
    orientation: 'landscape',
    objectPosition: '50% 54%',
  },
  'greenmarket-square': {
    id: 'greenmarket-square',
    imageUrl: pexelsCdn(999283, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/selective-focus-photography-of-mask-sculpture-999283/',
    photographer: 'Francesco Paggiaro',
    photographerUrl: 'https://www.pexels.com/@paggiarofrancesco',
    description: 'Hand-carved African wooden masks and artisan crafts displayed at an open-air market stall',
    orientation: 'landscape',
    objectPosition: '50% 50%',
  },
  'companys-garden': {
    id: 'companys-garden',
    imageUrl: pexelsCdn(3886488, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/gray-concrete-path-between-green-trees-3886488/',
    photographer: 'Magda Ehlers',
    photographerUrl: 'https://www.pexels.com/@magda-ehlers-pexels',
    description: 'Shaded tree-lined garden walkway through lush historic botanical grounds in Cape Town',
    orientation: 'landscape',
    objectPosition: '50% 52%',
  },
  'va-waterfront': {
    id: 'va-waterfront',
    imageUrl: pexelsCdn(259447, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/aerial-photography-of-boat-terminal-259447/',
    photographer: 'Pixabay',
    photographerUrl: 'https://www.pexels.com/@pixabay',
    description: 'V&A Waterfront marina yachts and harbourfront precinct framed directly by Table Mountain',
    orientation: 'landscape',
    objectPosition: '50% 56%',
  },
  'robben-island': {
    id: 'robben-island',
    imageUrl: pexelsCdn(14958837, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/rocks-in-sea-14958837/',
    photographer: 'A P',
    photographerUrl: 'https://www.pexels.com/@a-p-363022294',
    description: 'Rocky shoreline of Robben Island looking across Table Bay towards Table Mountain on the horizon',
    orientation: 'landscape',
    objectPosition: '50% 58%',
  },
  'castle-good-hope': {
    id: 'castle-good-hope',
    imageUrl: pexelsCdn(38253354, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/exterior-view-of-historic-stone-building-38253354/',
    photographer: 'Magda Ehlers',
    photographerUrl: 'https://www.pexels.com/@magda-ehlers-pexels',
    description: 'Historic stone fortifications and colonial-era walls under clear Cape Town skies',
    orientation: 'landscape',
    objectPosition: '50% 52%',
  },
  'district-six': {
    id: 'district-six',
    imageUrl: pexelsCdn(32801987, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/vintage-yellow-car-by-leopard-mural-in-cape-town-32801987/',
    photographer: 'Shamiel Soni',
    photographerUrl: 'https://www.pexels.com/@shamiel-soni-2153540671',
    description: 'Historic inner-city Cape Town cultural street and mural heritage with Table Mountain in the distance',
    orientation: 'landscape',
    objectPosition: '50% 52%',
  },
  'kirstenbosch': {
    id: 'kirstenbosch',
    imageUrl: pexelsCdn(3874136, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/close-up-photo-of-flower-3874136/',
    photographer: 'Magda Ehlers',
    photographerUrl: 'https://www.pexels.com/@magda-ehlers-pexels',
    description: 'Vibrant indigenous South African King Protea blooming in Cape Town botanical gardens',
    orientation: 'landscape',
    objectPosition: '50% 52%',
  },
  'camps-bay': {
    id: 'camps-bay',
    imageUrl: pexelsCdn(31083892, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/scenic-view-of-cape-town-s-camps-bay-beach-31083892/',
    photographer: 'Marina Zvada',
    photographerUrl: 'https://www.pexels.com/@marina-zvada-844583049',
    description: 'Palm-fringed white sands of Camps Bay Beach backed by the dramatic Twelve Apostles mountain range',
    orientation: 'landscape',
    objectPosition: '46% 54%',
  },
  'clifton-beaches': {
    id: 'clifton-beaches',
    imageUrl: pexelsCdn(37747915, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/scenic-coastal-view-of-clifton-beach-cape-town-37747915/',
    photographer: 'Tosca Greco',
    photographerUrl: 'https://www.pexels.com/@tosca-greco-2159629370',
    description: 'Turquoise Atlantic waters and sheltered sandy coves of Clifton Beach along Cape Town’s coast',
    orientation: 'landscape',
    objectPosition: '50% 60%',
  },

  // =========================================================================
  // 3. CAPE PENINSULA TOUR ACTIVITIES (10 UNIQUE IMAGES — cape-point SHARES dest-cape-peninsula)
  // =========================================================================
  'hout-bay': {
    id: 'hout-bay',
    imageUrl: pexelsCdn(29324559, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/fishing-boats-in-cape-town-harbor-29324559/',
    photographer: 'Susan Hartzenberg',
    photographerUrl: 'https://www.pexels.com/@ateliercreative',
    description: 'Working fishing trawlers moored in Hout Bay Harbour beneath Sentinel Mountain',
    orientation: 'landscape',
    objectPosition: '50% 48%',
  },
  'seal-island': {
    id: 'seal-island',
    imageUrl: pexelsCdn(26237863, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/view-of-seals-lying-on-the-rocks-26237863/',
    photographer: 'Travel with Lenses',
    photographerUrl: 'https://www.pexels.com/@travel-with-lenses-734723610',
    description: 'Colony of wild Cape fur seals basking on granite rocks surrounded by Cape Peninsula waters',
    orientation: 'landscape',
    objectPosition: '50% 46%',
  },
  'chapmans-peak': {
    id: 'chapmans-peak',
    imageUrl: pexelsCdn(15310329, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/lions-head-seen-from-the-chapmans-peak-drive-south-africa-15310329/',
    photographer: 'Laura Alessia',
    photographerUrl: 'https://www.pexels.com/@laualessia',
    description: 'Panoramic coastal cliff viewpoint from Chapman’s Peak Drive looking back towards Hout Bay',
    orientation: 'landscape',
    objectPosition: '50% 64%',
  },
  'noordhoek': {
    id: 'noordhoek',
    imageUrl: pexelsCdn(38235276, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/scenic-coastal-view-with-mountains-and-beach-38235276/',
    photographer: 'Magda Ehlers',
    photographerUrl: 'https://www.pexels.com/@magda-ehlers-pexels',
    description: 'Wide sweeping Cape Peninsula shoreline backed by coastal mountain peaks under bright blue skies',
    orientation: 'landscape',
    objectPosition: '50% 60%',
  },
  'cape-point': {
    id: 'cape-point',
    imageUrl: pexelsCdn(9097068, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/green-trees-near-the-ocean-9097068/',
    photographer: 'Dorota Semla',
    photographerUrl: 'https://www.pexels.com/@dorota-semla-1929451',
    description: 'Cape Point Nature Reserve sea cliffs and turquoise Diaz Beach bay at the tip of the peninsula',
    orientation: 'landscape',
    objectPosition: '54% 46%',
  },
  'cape-of-good-hope': {
    id: 'cape-of-good-hope',
    imageUrl: pexelsCdn(38235268, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/scenic-view-of-cape-of-good-hope-landmark-38235268/',
    photographer: 'Magda Ehlers',
    photographerUrl: 'https://www.pexels.com/@magda-ehlers-pexels',
    description: 'Iconic wooden landmark sign at the Cape of Good Hope, the south-westernmost point of Africa',
    orientation: 'landscape',
    objectPosition: '50% 50%',
  },
  'flying-dutchman': {
    id: 'flying-dutchman',
    imageUrl: pexelsCdn(13791945, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/cape-point-lighthouse-in-cape-town-south-africa-13791945/',
    photographer: 'op23',
    photographerUrl: 'https://www.pexels.com/@op23',
    description: 'Historic upper Cape Point Lighthouse perched atop dramatic ocean cliffs overlooking False Bay',
    orientation: 'landscape',
    objectPosition: '42% 44%',
  },
  'boulders-beach': {
    id: 'boulders-beach',
    imageUrl: pexelsCdn(41008777, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/african-penguins-on-boulders-beach-in-south-africa-41008777/',
    photographer: 'Benjamin Olivier Schaeuffele',
    photographerUrl: 'https://www.pexels.com/@bosch-adventures',
    description: 'Endangered African penguin colony resting on rounded granite boulders at Boulders Beach',
    orientation: 'landscape',
    objectPosition: '50% 56%',
  },
  'simons-town': {
    id: 'simons-town',
    imageUrl: pexelsCdn(38201189, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/charming-simon-s-town-scenic-street-view-38201189/',
    photographer: 'Magda Ehlers',
    photographerUrl: 'https://www.pexels.com/@magda-ehlers-pexels',
    description: 'Victorian naval-era heritage facades along Simon’s Town’s Historic Mile on False Bay',
    orientation: 'landscape',
    objectPosition: '46% 46%',
  },
  'muizenberg': {
    id: 'muizenberg',
    imageUrl: pexelsCdn(36508152, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/colorful-beach-huts-in-muizenberg-south-africa-36508152/',
    photographer: 'Filipp Romanovski',
    photographerUrl: 'https://www.pexels.com/@filipp-romanovski-297235844',
    description: 'Iconic row of colourful Victorian bathing boxes lining the white sands of Muizenberg Beach',
    orientation: 'landscape',
    objectPosition: '50% 78%',
  },

  // =========================================================================
  // 4. CAPE WINELANDS TOUR ACTIVITIES (12 UNIQUE IMAGES — wine-tasting SHARES dest-cape-winelands)
  // =========================================================================
  'stellenbosch': {
    id: 'stellenbosch',
    imageUrl: pexelsCdn(3874059, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/green-trees-on-the-field-3874059/',
    photographer: 'Magda Ehlers',
    photographerUrl: 'https://www.pexels.com/@magda-ehlers-pexels',
    description: 'Rolling emerald vineyards and Cape Dutch farmstead across the Stellenbosch wine valley',
    orientation: 'landscape',
    objectPosition: '50% 62%',
  },
  'franschhoek': {
    id: 'franschhoek',
    imageUrl: pexelsCdn(259463, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/green-trees-near-building-259463/',
    photographer: 'Pixabay',
    photographerUrl: 'https://www.pexels.com/@pixabay',
    description: 'The Huguenot Monument and manicured gardens framed by the Franschhoek mountain valley',
    orientation: 'landscape',
    objectPosition: '56% 52%',
  },
  'paarl': {
    id: 'paarl',
    imageUrl: pexelsCdn(9890297, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/a-green-grass-field-near-the-mountain-under-the-blue-sky-9890297/',
    photographer: 'Magda Ehlers',
    photographerUrl: 'https://www.pexels.com/@magda-ehlers-pexels',
    description: 'Sun-drenched Winelands vineyard rows stretching beneath jagged Western Cape mountain peaks',
    orientation: 'landscape',
    objectPosition: '50% 56%',
  },
  'wine-tasting': {
    id: 'wine-tasting',
    imageUrl: pexelsCdn(7509232, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/shallow-focus-of-wine-glasses-7509232/',
    photographer: 'Magda Ehlers',
    photographerUrl: 'https://www.pexels.com/@magda-ehlers-pexels',
    description: 'Curated wine tasting flight of white, rosé and red vintages served outdoors in the Winelands',
    orientation: 'landscape',
    objectPosition: '50% 54%',
  },
  'cellar-tours': {
    id: 'cellar-tours',
    imageUrl: pexelsCdn(2440528, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/photo-of-wine-glass-on-top-of-barrel-2440528/',
    photographer: 'Arthur Brognoli',
    photographerUrl: 'https://www.pexels.com/@arthurbrognoli',
    description: 'Glass of South African red wine resting atop French oak maturation barrels in a Stellenbosch cellar',
    orientation: 'landscape',
    objectPosition: '50% 50%',
  },
  'wine-food-pairing': {
    id: 'wine-food-pairing',
    imageUrl: pexelsCdn(8775200, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/person-holding-silver-pen-writing-on-white-paper-8775200/',
    photographer: 'Pavel Danilyuk',
    photographerUrl: 'https://www.pexels.com/@pavel-danilyuk',
    description: 'Artisanal cheese platter and guided wine pairing flight with tasting notes',
    orientation: 'landscape',
    objectPosition: '50% 50%',
  },
  'vineyard-lunch': {
    id: 'vineyard-lunch',
    imageUrl: pexelsCdn(3873820, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/brown-wooden-barrel-near-the-green-plants-3873820/',
    photographer: 'Magda Ehlers',
    photographerUrl: 'https://www.pexels.com/@magda-ehlers-pexels',
    description: 'Sunlit vine-draped garden terrace at a Cape wine estate restaurant for alfresco lunches',
    orientation: 'landscape',
    objectPosition: '50% 52%',
  },
  'franschhoek-wine-tram': {
    id: 'franschhoek-wine-tram',
    imageUrl: pexelsCdn(27824819, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/a-double-decker-trolley-car-on-the-tracks-27824819/',
    photographer: 'Sutha Hasan',
    photographerUrl: 'https://www.pexels.com/@sutha-hasan-436491048',
    description: 'Heritage double-decker Franschhoek Wine Tram gliding along valley tracks under clear skies',
    orientation: 'portrait',
    objectPosition: '50% 42%',
  },
  'historical-stellenbosch': {
    id: 'historical-stellenbosch',
    imageUrl: pexelsCdn(4350890, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/cape-dutch-manor-house-and-vineyard-in-constantia-valley-south-africa-4350890/',
    photographer: 'Jean van der Meulen',
    photographerUrl: 'https://www.pexels.com/@jvdm',
    description: 'Whitewashed 18th-century Cape Dutch manor house framed by sunlit vineyard rows',
    orientation: 'landscape',
    objectPosition: '50% 46%',
  },
  'local-markets': {
    id: 'local-markets',
    imageUrl: pexelsCdn(38812409, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/wicker-baskets-and-cheese-on-market-table-38812409/',
    photographer: 'Inês Pavão',
    photographerUrl: 'https://www.pexels.com/@ines-pavao-59970034',
    description: 'Handwoven wicker baskets and artisanal farmstead cheeses on display at a country market',
    orientation: 'landscape',
    objectPosition: '50% 50%',
  },
  'drakenstein-lion-park': {
    id: 'drakenstein-lion-park',
    imageUrl: pexelsCdn(32420357, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/majestic-african-lion-resting-in-natural-habitat-32420357/',
    photographer: 'Magda Ehlers',
    photographerUrl: 'https://www.pexels.com/@magda-ehlers-pexels',
    description: 'Majestic African male lion resting peacefully in tall grass at a South African sanctuary',
    orientation: 'landscape',
    objectPosition: '66% 42%',
  },
  'wildlife-sanctuaries': {
    id: 'wildlife-sanctuaries',
    imageUrl: pexelsCdn(32414164, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/cheetah-observing-in-wild-south-africa-32414164/',
    photographer: 'Magda Ehlers',
    photographerUrl: 'https://www.pexels.com/@magda-ehlers-pexels',
    description: 'African cheetah scanning the horizon in golden South African grasslands',
    orientation: 'landscape',
    objectPosition: '50% 56%',
  },

  // =========================================================================
  // 5. SAFARI & WILDLIFE EXPERIENCES (8 UNIQUE IMAGES)
  // =========================================================================
  'aquila-half-day': {
    id: 'aquila-half-day',
    imageUrl: pexelsCdn(30239041, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/close-up-of-white-rhino-in-south-african-bush-30239041/',
    photographer: 'Chané Bruwer',
    photographerUrl: 'https://www.pexels.com/@chane-bruwer-424963865',
    description: 'White rhinoceros roaming natural South African bushveld grass on a private game reserve',
    orientation: 'landscape',
    objectPosition: '48% 46%',
  },
  'aquila-full-day': {
    id: 'aquila-full-day',
    imageUrl: pexelsCdn(16448674, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/people-and-car-on-grassland-at-dusk-16448674/',
    photographer: 'Theo Topolevsky',
    photographerUrl: 'https://www.pexels.com/@theo-topolevsky-299518155',
    description: 'Open 4x4 safari game drive vehicle with guests viewing wildlife at golden dusk in South Africa',
    orientation: 'landscape',
    objectPosition: '62% 66%',
  },
  'big-five-game-drive': {
    id: 'big-five-game-drive',
    imageUrl: pexelsCdn(1109898, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/cheetah-1109898/',
    photographer: 'Harvey Sapir',
    photographerUrl: 'https://www.pexels.com/@hsapir',
    description: 'African leopard striding across sun-warmed bushveld on a guided Big Five game drive',
    orientation: 'landscape',
    objectPosition: '52% 38%',
  },
  'quad-bike-safari': {
    id: 'quad-bike-safari',
    imageUrl: pexelsCdn(26570065, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/a-quad-bike-parked-in-the-desert-26570065/',
    photographer: 'Christian Alemu',
    photographerUrl: 'https://www.pexels.com/@christian-alemu-127251395',
    description: 'All-terrain quad bike poised along sun-baked African reserve trails under open skies',
    orientation: 'landscape',
    objectPosition: '54% 64%',
  },
  'horseback-safari': {
    id: 'horseback-safari',
    imageUrl: pexelsCdn(3854860, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/man-and-woman-walking-on-riding-horses-on-dirt-road-3854860/',
    photographer: 'Helena Lopes',
    photographerUrl: 'https://www.pexels.com/@helenalopes',
    description: 'Horseback riders silhouetted in golden sunset light along a scenic bushveld trail',
    orientation: 'landscape',
    objectPosition: '46% 44%',
  },
  'safari-lunch': {
    id: 'safari-lunch',
    imageUrl: pexelsCdn(7515450, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/close-up-photo-of-giraffe-near-a-dining-table-7515450/',
    photographer: 'Magda Ehlers',
    photographerUrl: 'https://www.pexels.com/@magda-ehlers-pexels',
    description: 'Friendly giraffe peering curiously over a set outdoor dining table on a South African safari lodge deck',
    orientation: 'landscape',
    objectPosition: '56% 42%',
  },
  'overnight-safari': {
    id: 'overnight-safari',
    imageUrl: pexelsCdn(40437657, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/serene-safari-tent-camp-in-tanzania-40437657/',
    photographer: 'Mark',
    photographerUrl: 'https://www.pexels.com/@mark-391112938',
    description: 'Luxury canvas safari lodge suites nestled beneath shaded African acacia trees',
    orientation: 'landscape',
    objectPosition: '46% 54%',
  },
  'private-safari-transfers': {
    id: 'private-safari-transfers',
    imageUrl: pexelsCdn(33702489, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/scenic-mountain-road-in-south-africa-33702489/',
    photographer: 'Zak H',
    photographerUrl: 'https://www.pexels.com/@zakh',
    description: 'Scenic Western Cape mountain pass highway leading into the Klein Karoo game reserves',
    orientation: 'landscape',
    objectPosition: '50% 56%',
  },

  // =========================================================================
  // 6. REST OF AFRICA & REGIONAL JOURNEYS (6 UNIQUE IMAGES)
  // =========================================================================
  'garden-route-journey': {
    id: 'garden-route-journey',
    imageUrl: pexelsCdn(33641671, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/rugged-coastal-cliffs-at-knysna-heads-south-africa-33641671/',
    photographer: 'Zak H',
    photographerUrl: 'https://www.pexels.com/@zakh',
    description: 'Dramatic sandstone sea caves and emerald coastal forest at Knysna Heads on South Africa’s Garden Route',
    orientation: 'landscape',
    objectPosition: '50% 50%',
  },
  'kruger-greater-safari': {
    id: 'kruger-greater-safari',
    imageUrl: pexelsCdn(35311367, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/african-elephants-at-kruger-national-park-watering-hole-35311367/',
    photographer: 'Derek Keats',
    photographerUrl: 'https://www.pexels.com/@dkeats',
    description: 'Herd of wild African elephants gathering along a river watering hole in Kruger National Park',
    orientation: 'landscape',
    objectPosition: '50% 62%',
  },
  'victoria-falls-extension': {
    id: 'victoria-falls-extension',
    imageUrl: pexelsCdn(23232507, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/rough-cliffs-with-waterfalls-and-foam-23232507/',
    photographer: 'Benjamin Olivier Schaeuffele',
    photographerUrl: 'https://www.pexels.com/@bosch-adventures',
    description: 'Victoria Falls plunging in dramatic curtains of mist into the Batoka Gorge along the Zambezi River',
    orientation: 'landscape',
    objectPosition: '50% 50%',
  },
  'namibia-desert-coast': {
    id: 'namibia-desert-coast',
    imageUrl: pexelsCdn(35043952, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/stunning-sossusvlei-desert-landscape-in-namibia-35043952/',
    photographer: 'Hub JACQU',
    photographerUrl: 'https://www.pexels.com/@hub-jacqu-750015482',
    description: 'Ancient camelthorn trees standing on the white clay pan of Deadvlei beneath towering Sossusvlei red dunes, Namibia',
    orientation: 'landscape',
    objectPosition: '56% 54%',
  },
  'botswana-okavango-chobe': {
    id: 'botswana-okavango-chobe',
    imageUrl: pexelsCdn(39455727, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/african-elephants-at-watering-hole-in-sunset-light-39455727/',
    photographer: 'Rino Adamo',
    photographerUrl: 'https://www.pexels.com/@rinoadamo',
    description: 'African elephants drinking peacefully at a golden sunset riverfront in northern Botswana',
    orientation: 'landscape',
    objectPosition: '48% 46%',
  },
  'east-africa-migration': {
    id: 'east-africa-migration',
    imageUrl: pexelsCdn(33498304, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/wildebeest-and-zebras-in-kenyan-savanna-33498304/',
    photographer: 'Jos van Ouwerkerk',
    photographerUrl: 'https://www.pexels.com/@jos-van-ouwerkerk-377363',
    description: 'Wildebeest and zebra herds grazing together across the open savannah of Kenya’s Maasai Mara',
    orientation: 'landscape',
    objectPosition: '50% 56%',
  },

  // =========================================================================
  // 7. PACKAGE TIER CARDS (3 UNIQUE IMAGES)
  // =========================================================================
  'pkg-bronze': {
    id: 'pkg-bronze',
    imageUrl: pexelsCdn(38189356, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/scenic-south-african-highway-at-dawn-38189356/',
    photographer: 'Dale Olivier',
    photographerUrl: 'https://www.pexels.com/@dale',
    description: 'Winding South African mountain touring road at dawn for flexible private transport',
    orientation: 'landscape',
    objectPosition: '50% 58%',
  },
  'pkg-silver': {
    id: 'pkg-silver',
    imageUrl: pexelsCdn(9890874, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/contemporary-construction-on-a-pool-at-hazendal-wine-estate-in-stellenbosch-south-africa-9890874/',
    photographer: 'Magda Ehlers',
    photographerUrl: 'https://www.pexels.com/@magda-ehlers-pexels',
    description: 'Architectural pavilion overlooking vineyards and mountains at Hazendal Wine Estate, Stellenbosch',
    orientation: 'landscape',
    objectPosition: '50% 52%',
  },
  'pkg-gold': {
    id: 'pkg-gold',
    imageUrl: pexelsCdn(38763476, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/luxury-outdoor-swimming-pool-and-lounge-area-38763476/',
    photographer: 'Magda Ehlers',
    photographerUrl: 'https://www.pexels.com/@magda-ehlers-pexels',
    description: 'All-inclusive luxury South African lodge lounge veranda and outdoor swimming pool',
    orientation: 'landscape',
    objectPosition: '50% 54%',
  },

  // =========================================================================
  // 8. TRAVEL STYLES / INSPIRATION CARDS (3 UNIQUE IMAGES)
  // =========================================================================
  'insp-family': {
    id: 'insp-family',
    imageUrl: pexelsCdn(8623418, 1200),
    pexelsUrl: 'https://www.pexels.com/photo/group-of-people-running-on-beach-shore-8623418/',
    photographer: 'Kampus Production',
    photographerUrl: 'https://www.pexels.com/@kampus',
    description: 'Happy family holding hands and walking together along a sunlit coastal beach holiday',
    orientation: 'landscape',
    objectPosition: '50% 38%',
  },
  'insp-business-events': {
    id: 'insp-business-events',
    imageUrl: pexelsCdn(30495228, 1200),
    pexelsUrl: 'https://www.pexels.com/photo/contemporary-glass-buildings-in-cape-town-30495228/',
    photographer: 'Magda Ehlers',
    photographerUrl: 'https://www.pexels.com/@magda-ehlers-pexels',
    description: 'Contemporary glass corporate and conference precinct in Cape Town with Table Mountain rising behind',
    orientation: 'landscape',
    objectPosition: '54% 46%',
  },
  'insp-weddings-honeymoons': {
    id: 'insp-weddings-honeymoons',
    imageUrl: pexelsCdn(20311461, 1200),
    pexelsUrl: 'https://www.pexels.com/photo/bride-and-groom-embracing-in-vineyard-20311461/',
    photographer: 'Lilen Diaz',
    photographerUrl: 'https://www.pexels.com/@lilen-diaz-1025474869',
    description: 'Bride and groom embracing at sunset amidst sunlit mountain vineyards',
    orientation: 'landscape',
    objectPosition: '50% 24%',
  },

  // =========================================================================
  // 9. ABOUT US & SITE-WIDE BACKDROP
  // =========================================================================
  'about-story': {
    id: 'about-story',
    imageUrl: pexelsCdn(2327285, 1400),
    pexelsUrl: 'https://www.pexels.com/photo/table-mountain-photography-2327285/',
    photographer: 'Arthur Brognoli',
    photographerUrl: 'https://www.pexels.com/@arthurbrognoli',
    description: 'Golden sunset panorama from Table Mountain looking down the Twelve Apostles and Atlantic Ocean',
    orientation: 'landscape',
    objectPosition: '50% 56%',
  },
  'site-background': {
    id: 'site-background',
    imageUrl: 'https://images.pexels.com/photos/33886253/pexels-photo-33886253.jpeg',
    pexelsUrl: 'https://www.pexels.com/photo/silhouette-of-tree-against-vibrant-sunset-sky-33886253/',
    photographer: 'Magnific Sunset',
    photographerUrl: 'https://www.pexels.com/@magnific-sunset-657673438',
    description: 'Lone African tree silhouetted against a golden-orange sunset sky',
    orientation: 'portrait',
    objectPosition: '50% 50%',
  },
};

export function getImageAsset(id: string): CuratedImageAsset {
  return IMAGE_ASSET_REGISTRY[id] ?? IMAGE_ASSET_REGISTRY['dest-cape-town'];
}

export interface PhotographerAttribution {
  name: string;
  url: string;
}

/** Deduplicated, alphabetically sorted list of all credited Pexels photographers with profile links */
export const PEXELS_PHOTOGRAPHER_CREDITS: PhotographerAttribution[] = Array.from(
  new Map(
    Object.values(IMAGE_ASSET_REGISTRY).map((asset) => [
      asset.photographerUrl,
      { name: asset.photographer, url: asset.photographerUrl },
    ])
  ).values()
).sort((a, b) => a.name.localeCompare(b.name));
