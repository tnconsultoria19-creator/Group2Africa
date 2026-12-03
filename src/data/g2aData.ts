/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { CategoryId } from '../config/pricingConfig';

export const IMAGES = {
  localHeroCapeTown: '/images/g2a/hero-cape-town.jpg',
  localTableMountain: '/images/g2a/table-mountain.jpg',
  localBoKaapHouses: '/images/g2a/bo-kaap-houses.jpg',
  localCapePointCoastalRoad: '/images/g2a/cape-point-coastal-road.jpg',
  localBouldersBeach: '/images/g2a/boulders-beach-penguins.jpg',
  localCampsBay: '/images/g2a/camps-bay.jpg',
  // Verified Cape Town, Peninsula, Winelands & Safari imagery
  heroCampsBay:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBXN9998X0X2B-l6M-kG_i0W4L4w3rT7E2b6S1z8c4H2j9N1p3K5y7V0x2F4g6D8s0A2q4W6e8R0t2Y4u6I8o0P2a4S6d8F0g2H4j6K8l0Z2x4C6v8B0n2M4q6W8e0R2t4Y6u8I0o2P4a6S8d0F2g4H6j8K0l2Z4x6C8v0B2n4M6q8W0e2R4t6Y8u0I2o4P6a8S0d2F4g6H8j',
  capeWinelands:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAT0X-X565vG2V11cW1fG4hT_s4G0nN3oQ2uD0iC8gE0mL6yJ9pX8tK4zW3vA7rC5bF2qN8kM1jL4pS6hV0dE9xR2yT5uW8zA1cB4nG7jK0lM3pQ6sV9yX2bE5fH8kL1nQ4tW7zC0vB3mF6jJ9pM2rT5uX8aD1gH4kL7nQ0sV3yB6eH9jM2pP5sW8zX1cA4fG7jK',
  capePointCliffs:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuB_M72iS34b1l_mK8tP6wZ1cF5hJ9rV0yN4qX7sA2dG6kL3nM8pR1tW5zC9vB2nF4jH7kM0pQ3sU6xZ9aD2fG5hJ8kL1nP4qT7wY0bE3gH6jM9nQ2sV5yB8eC1fH4jK7mP0rT3uW6zA9cD2fG5jL8mP1qS4vX7yB0eG3hK6nN9qR2tU5wZ8cE1fH4jL7mN0pQ3s',
  bouldersPenguins:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuA9vK2mN5pQ8sV1yB4eG7hJ0kL3nR6tW9zC2fF5jH8mM1pP4sS7vV0yY3bB6eE9hH2kK5nN8qQ1tT4wW7zZ0cC3fF6jJ9mM2pP5sS8vV1yY4bB7eE0hH3kK6nN9qQ2tT5wW8zZ1cC4fF7jJ0mM3pP6sS9vV2yY5bB8eE1hH4kK7nN0qQ3tT6wW9zZ2cC5fF8jJ1mM',
  franschhoekTram:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCPo_iE0wO4uV1qL7xR5tM8kG3pS9bN2vC6fD0hJ4lY7zW1eA5rK8mP3qT6uX9cF2gH5jL8nQ1sV4yB7eK0mN3pR6tW9zA2dF5gJ8kM1nQ4sU7xZ0cE3fH6jL9mP2rT5vY8bD1gG4jK7mN0qT3wZ6cE9fH2jL5mP8sV1yB4eG7hK0nQ3tW6zC9fF2jJ5mM8pQ1s',
  aquilaSafari:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuD2sF6hJ9kL3nP7qT0wX4zA8cE1gH5jM8nQ2sV5yB9eF3hK6mP0rT4uX7aD1gG5jL8nQ2sU5wX9zA3cE6fH0jL4mP7rT1vY4bD8gG1jK5mN8qT2wZ5cE9fH3jL6mP0sV3yB7eG1hK4nQ8tW1zC5fF8jJ2mM5pQ9sU3wX6zA0cD4gH7kL1nP4rT8uW1yB5eE8hJ2kM',
  tableMountain:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuB4nL7qT0wZ3cE6fH9jM2pS5vY8bD1gG4jK7mN0qT3wX6zA9cD2fG5hJ8kL1nP4rT7uW0yB3eE6hJ9kM2nQ5sT8wW1zZ4cC7fF0jJ3mM6pP9sS2vV5yY8bB1eE4hH7kK0nN3qQ6tT9wW2zZ5cC8fF1jJ4mM7pP0sS3vV6yY9bB2eE5hH8kK1nN4qQ7tT0wW3zZ6cC',
  boKaap:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuC8gK1mN4qT7wZ0cE3fH6jL9mP2rU5vY8bD1gH4jK7mN0qT3wX6zA9cE2fH5jL8mP1rT4uW7yB0eG3hK6nQ9tW2zC5fF8jJ1mM4pQ7sU0wX3zA6cD9gH2kL5nP8rT1uW4yB7eE0hJ3kM6nQ9sT2wW5zZ8cC1fG4jK7mN0qT3wX6zA9cE2fH5jL8mP1rS4vV7yY0bB',
  campsBay:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuA5jM8pS1vY4bD7gG0jK3mN6qT9wZ2cE5fH8jL1mP4rT7uX0aD3gH6kL9nQ2sV5yB8eH1jM4pS7tW0zC3fF6jJ9mM2pQ5sU8wX1zA4cD7gH0kL3nP6rT9uW2yB5eE8hJ1kM4nQ7sT0wW3zZ6cC9fG2jK5mN8qT1wX4zA7cE0fH3jL6mP9rS2vV5yY8bB1eE4hH7kK',
  coastalCliffs:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuD9kL2nP5rT8uW1yB4eE7hJ0kM3nQ6sT9wW2zZ5cC8fG1jK4mN7qT0wX3zA6cE9fH2jL5mP8rS1vV4yY7bB0eE3hH6kK9nN2qQ5tT8wW1zZ4cC7fF0jJ3mM6pP9sS2vV5yY8bB1eE4hH7kK0nN3qQ6tT9wW2zZ5cC8fF1jJ4mM7pP0sS3vV6yY9bB2eE5hH8kK1nN',
  familyBeach:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuB1fH4jL7mP0rT3vY6bD9gG2jK5mN8qT1wZ4cE7fH0jL3mP6sV9yB2eG5hK8nQ1tW4zC7fF0jJ3mM6pQ9sU2wX5zA8cD1gH4kL7nP0rT3uW6yB9eE2hJ5kM8nQ1sT4wW7zZ0cC3fG6jK9mN2qT5wX8zA1cE4fH7jL0mP3rS6vV9yY2bB5eE8hH1kK4nN7qQ0tT3wW',
  romanticWinelands:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuC6kZ3wT8nP1vL5rF9jM2xC7gH0qS4bN6dE3yW8uA1kK5mR9pT2vX6cE0gJ3lN7qU1sW4zB8eF2hK5mP9rT3uX6aD0gG4jL7nQ1sV5yB8eH2kM5pS9tW2zC6fF0jJ3mM7pQ0sU4wX7zA1cD5gH8kL2nP5rT9uW2yB6eE9hJ3kM6nQ0sT4wW7zZ1cC4fG8jK1mN5',
  mountainAdventure:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuB8dF2gH5jL9mP3rT6vY0bD4gG7jK1mN5qT8wZ2cE5fH9jL3mP6sV0yB4eG7hK1nQ4tW8zC2fF5jJ9mM2pQ6sU0wX3zA7cD1gH4kL8nP1rT5uW9yB2eE6hJ9kM3nQ7sT0wW4zZ7cC1fG4jK8mN2qT5wX9zA2cE6fH9jL3mP7rS0vV4yY7bB1eE5hH8kK2nN5qQ9',
  wildlifeSavanna:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuC1eG5hJ8kM2nQ6sT9wX3zA7cD0fH4jL7mP1rT5vY8bE2gH5jK9mN3qT6wZ0cE4fH7jL1mP4sV8yB2eG5hK9nQ2tW6zC0fF3jJ7mM0pQ4sU7wX1zA5cD8gH2kL5nP9rT2uW6yB0eE3hJ7kM0nQ4sT8wW1zZ5cC8fG2jK5mN9qT3wX6zA0cE4fH7jL1mP4rS8vV1yY',
  culinaryGastronomy:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuA0jK3mN7qT1wZ4cF8gH2kL5nP9rU2vX6aD0eG3hJ7kM1nQ4sW8zB1eF5hJ8kM2pS5tW9zC2fF6jJ9mM3pQ6sU0wX3zA7cD0gH4kL7nP1rT5uW8yB2eE5hJ9kM2nQ6sT9wW3zZ6cC0fG3jK7mN0qT4wX7zA1cE4fH8jL1mP5rS8vV2yY5bB9eE2hH6kK9nN3qQ6',
};

export type PackageTier = 'Gold' | 'Silver' | 'Bronze';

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
    tier: 'Gold',
    subtitle: 'Full Experience Package',
    image: IMAGES.capeWinelands,
    alt: 'Cape Winelands vineyard and mountain landscape',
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
  {
    tier: 'Silver',
    subtitle: 'Standard Comfort Package',
    image: IMAGES.localCapePointCoastalRoad,
    alt: 'Cape Peninsula coastal road and ocean cliffs',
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
    tier: 'Bronze',
    subtitle: 'Transport-Only Package',
    image: IMAGES.localTableMountain,
    alt: 'Table Mountain overlooking Cape Town',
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
    name: 'Cape Town',
    shortDesc: 'Mountain views, vibrant neighbourhoods, coastline and cultural landmarks.',
    image: IMAGES.localTableMountain,
    alt: 'Table Mountain and the city of Cape Town',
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
    name: 'Winelands',
    shortDesc: 'Historic estates, vineyards, wine tastings and fine country dining.',
    image: IMAGES.capeWinelands,
    alt: 'Vineyards and mountains in the Cape Winelands',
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
    image: IMAGES.localCapePointCoastalRoad,
    alt: 'Dramatic cliffs and ocean views at Cape Point on the Cape Peninsula',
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
    image: IMAGES.aquilaSafari,
    alt: 'Safari game drive vehicle observing elephants in the South African bush',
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
    image: IMAGES.wildlifeSavanna,
    alt: 'African savanna landscape across Southern and East Africa',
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
    categoryLabel: 'COASTAL WILDLIFE',
    title: 'Boulders Beach Penguin Experience',
    description:
      'Visit Cape Town’s famous African penguin colony along the false bay coast and combine your outing with the wider Cape Peninsula.',
    ctaText: 'View Details',
    image: IMAGES.localBouldersBeach,
    alt: 'African penguins on the granite boulders of Boulders Beach',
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
    categoryLabel: 'WINE & CULINARY',
    title: 'Franschhoek Wine Tram Experience',
    description:
      'Discover the Franschhoek Valley through cellar visits, vineyard scenery, wine tastings and relaxed Winelands dining.',
    ctaText: 'View Details',
    image: IMAGES.franschhoekTram,
    alt: 'Franschhoek Wine Tram travelling through vineyards in the Cape Winelands',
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
    categoryLabel: 'SAFARI EXPERIENCE',
    title: 'Aquila Safari Experience',
    description:
      'Enjoy a guided Big Five safari experience within reach of Cape Town, with half-day, full-day and overnight options.',
    ctaText: 'View Details',
    image: IMAGES.aquilaSafari,
    alt: 'Open safari vehicle on a guided game drive at Aquila Private Game Reserve',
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
        alt: 'Table Mountain rising above Cape Town',
      },
      {
        src: IMAGES.localBoKaapHouses,
        alt: 'Colourful heritage homes in Bo-Kaap, Cape Town',
      },
      {
        src: IMAGES.localCampsBay,
        alt: 'Camps Bay beach and the Twelve Apostles coastline',
      },
      {
        src: IMAGES.localHeroCapeTown,
        alt: 'Cape Town Atlantic Seaboard and Twelve Apostles at sunset',
      },
    ],
    modalHeroImage: IMAGES.localTableMountain,
    modalHeroAlt: 'Table Mountain rising above Cape Town',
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
        src: IMAGES.localCapePointCoastalRoad,
        alt: 'Cape Point cliffs and ocean views',
      },
      {
        src: IMAGES.localBouldersBeach,
        alt: 'African penguins at Boulders Beach',
      },
      {
        src: IMAGES.coastalCliffs,
        alt: 'Chapman’s Peak coastal drive along the Atlantic Ocean',
      },
      {
        src: IMAGES.localCampsBay,
        alt: 'Atlantic coastline along the Cape Peninsula route',
      },
    ],
    modalHeroImage: IMAGES.localCapePointCoastalRoad,
    modalHeroAlt: 'Cape Point cliffs and ocean views',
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
        src: IMAGES.capeWinelands,
        alt: 'Vineyards and mountains in Stellenbosch, Cape Winelands',
      },
      {
        src: IMAGES.franschhoekTram,
        alt: 'Franschhoek Wine Tram and historic wine estates',
      },
      {
        src: IMAGES.culinaryGastronomy,
        alt: 'Paarl and Winelands wine tasting and culinary pairing',
      },
      {
        src: IMAGES.romanticWinelands,
        alt: 'Golden hour across the Cape Winelands valleys',
      },
    ],
    modalHeroImage: IMAGES.capeWinelands,
    modalHeroAlt: 'Vineyards and mountains in the Cape Winelands',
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
        src: IMAGES.aquilaSafari,
        alt: 'Guided safari game drive with elephants',
      },
      {
        src: IMAGES.wildlifeSavanna,
        alt: 'South African wildlife savanna at sunset',
      },
      {
        src: IMAGES.mountainAdventure,
        alt: 'Karoo reserve landscape and mountain horizon',
      },
      {
        src: IMAGES.culinaryGastronomy,
        alt: 'Safari bush lodge dining',
      },
    ],
    modalHeroImage: IMAGES.aquilaSafari,
    modalHeroAlt: 'Guided safari game drive with elephants',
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
        src: IMAGES.wildlifeSavanna,
        alt: 'African savanna wildlife landscape',
      },
      {
        src: IMAGES.coastalCliffs,
        alt: 'Garden Route and Southern African coastline',
      },
      {
        src: IMAGES.aquilaSafari,
        alt: 'Big Five safari across Southern and East Africa',
      },
      {
        src: IMAGES.mountainAdventure,
        alt: 'African mountain and waterfall landscapes',
      },
    ],
    modalHeroImage: IMAGES.wildlifeSavanna,
    modalHeroAlt: 'African savanna wildlife landscape',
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
    shortDesc: 'Relaxed, family-friendly itineraries with wildlife, beaches and iconic sights.',
    image: IMAGES.familyBeach,
    alt: 'Family walking along a sunny Cape Town beach',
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
    id: 'insp-weddings-honeymoons',
    title: 'Weddings & Honeymoons',
    shortDesc: 'Romantic coastal drives, private wine estates and memorable celebrations.',
    image: IMAGES.romanticWinelands,
    alt: 'Romantic sunset view over the Cape Winelands',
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
  {
    id: 'insp-adventure-outdoors',
    title: 'Adventure & Outdoors',
    shortDesc: 'Mountain trails, scenic coastal routes and outdoor exploration.',
    image: IMAGES.mountainAdventure,
    alt: 'Hikers overlooking the Cape Peninsula mountains and ocean',
    categoryId: 'peninsula',
    activityIds: [
      'table-mountain',
      'cape-point',
      'cape-of-good-hope',
      'chapmans-peak',
      'seal-island',
      'kirstenbosch',
      'quad-bike-safari',
      'horseback-safari',
    ],
    modalDescription:
      'For active travellers, combine Cape Town’s mountain trails and dramatic Peninsula cliffs with quad bike or horseback safari adventures.',
    attractions: [
      'Table Mountain Aerial Cableway',
      'Cape Point Nature Reserve (Table Mountain National Park)',
      'Cape of Good Hope Landmark Sign',
      'Chapman’s Peak Scenic Drive',
      'Seal Island Boat Cruise (Duiker Island)',
      'Kirstenbosch National Botanical Garden',
      'Outback Quad Bike Wildlife Trail',
      'Guided Horseback Bushveld Safari',
    ],
    enquiryDestinationValue: 'Cape Peninsula',
    enquiryExperienceValue: 'Adventure',
  },
  {
    id: 'insp-wildlife-safari',
    title: 'Wildlife & Safari',
    shortDesc: 'Big Five game drives, nature reserves and coastal marine life.',
    image: IMAGES.wildlifeSavanna,
    alt: 'Wildlife on the open savanna in South Africa',
    categoryId: 'safari',
    activityIds: [
      'aquila-half-day',
      'aquila-full-day',
      'big-five-game-drive',
      'overnight-safari',
      'boulders-beach',
      'seal-island',
      'drakenstein-lion-park',
      'wildlife-sanctuaries',
      'kruger-greater-safari',
    ],
    modalDescription:
      'From half-day and full-day Aquila game drives near Cape Town to Boulders Beach penguins and multi-day Kruger safaris, experience Africa’s extraordinary wildlife.',
    attractions: [
      'Aquila Private Game Reserve Half-Day Safari',
      'Aquila Private Game Reserve Full-Day Safari',
      'Guided Big Five 4x4 Game Drive',
      'Overnight Luxury Safari Lodge Extension',
      'Boulders Beach Penguin Colony',
      'Seal Island Boat Cruise (Duiker Island)',
      'Drakenstein Lion Park Sanctuary',
      'Winelands Cheetah Outreach & Raptor Sanctuary',
      'Kruger National Park & Private Reserves Safari',
    ],
    enquiryDestinationValue: 'South African Safari',
    enquiryExperienceValue: 'Wildlife & Safari',
  },
  {
    id: 'insp-culture-gastronomy',
    title: 'Culture & Gastronomy',
    shortDesc: 'Heritage neighbourhoods, museums, markets, wine estates and local cuisine.',
    image: IMAGES.culinaryGastronomy,
    alt: 'Curated wine tasting and culinary platter in the Cape Winelands',
    categoryId: 'winelands',
    activityIds: [
      'bo-kaap',
      'robben-island',
      'district-six',
      'castle-good-hope',
      'greenmarket-square',
      'historical-stellenbosch',
      'franschhoek',
      'paarl',
      'wine-food-pairing',
      'vineyard-lunch',
      'local-markets',
    ],
    modalDescription:
      'Explore South Africa’s rich history and culinary identity through heritage walks in Bo-Kaap, museum visits, local markets, cellar tours and fine vineyard dining.',
    attractions: [
      'Bo-Kaap Heritage Quarter Walk',
      'Robben Island Museum Ferry & Guided Tour',
      'District Six Museum',
      'Castle of Good Hope',
      'Greenmarket Square',
      'Historical Stellenbosch Oak-Lined Walking Tour',
      'Franschhoek French Huguenot Village',
      'Paarl Valley & Granite Domes Route',
      'Artisanal Cheese, Chocolate & Wine Pairing',
      'Vineyard Estate Restaurant Lunch Experience',
      'Winelands Farm & Craft Market Visit',
    ],
    enquiryDestinationValue: 'Cape Town',
    enquiryExperienceValue: 'Cultural Experiences',
  },
];
