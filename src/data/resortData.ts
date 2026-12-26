export type CurrencyCode = "USD" | "EUR" | "GBP";

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  rate: number;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  USD: { code: "USD", symbol: "$", rate: 1 },
  EUR: { code: "EUR", symbol: "€", rate: 0.92 },
  GBP: { code: "GBP", symbol: "£", rate: 0.79 },
};

export function formatConceptPrice(usdAmount: number, currency: CurrencyCode): string {
  const cfg = CURRENCIES[currency];
  const converted = Math.round((usdAmount * cfg.rate) / 10) * 10;
  return `${cfg.symbol}${converted.toLocaleString("en-US")}`;
}

export interface DestinationPin {
  id: string;
  name: string;
  subtitle: string;
  coordinates: string;
  elevation: string;
  description: string;
  xPercent: number;
  yPercent: number;
}

export const DESTINATION_PINS: DestinationPin[] = [
  {
    id: "sanctuary-ridge",
    name: "The Sanctuary Ridge",
    subtitle: "Arrival Pavilion & Cliffside Suites",
    coordinates: "8°42'18\"N · 97°46'04\"E",
    elevation: "42m above sea level",
    description:
      "Carved into ancient coastal limestone, our main architectural ridge frames uninterrupted panoramic views across the Andaman horizon.",
    xPercent: 28,
    yPercent: 34,
  },
  {
    id: "overwater-pier",
    name: "Luminous Lagoon Pier",
    subtitle: "Overwater Private Residences",
    coordinates: "8°42'11\"N · 97°46'22\"E",
    elevation: "Sea level",
    description:
      "A quiet cedar walkway extends above translucent shallow reefs, linking twelve secluded overwater sanctuaries to the open ocean.",
    xPercent: 64,
    yPercent: 52,
  },
  {
    id: "mareia-cove",
    name: "Mareia Coastal Terrace",
    subtitle: "Signature Dining & Cellar",
    coordinates: "8°42'06\"N · 97°45'51\"E",
    elevation: "14m above sea level",
    description:
      "Positioned on western granite boulders where evening sea breezes meet wood-fired coastal gastronomy.",
    xPercent: 42,
    yPercent: 68,
  },
  {
    id: "thermal-grove",
    name: "Basalt Thermal Sanctuary",
    subtitle: "Spa, Hydro-Pools & Yoga Pavilion",
    coordinates: "8°42'24\"N · 97°45'47\"E",
    elevation: "28m canopy level",
    description:
      "Shaded by wild pandanus and tropical palms, mineral-rich spring pools and open-air cedar decks invite stillness.",
    xPercent: 21,
    yPercent: 59,
  },
  {
    id: "private-marina",
    name: "Halcyon Cove Marina",
    subtitle: "Private Yacht Mooring",
    coordinates: "8°42'02\"N · 97°46'35\"E",
    elevation: "Protected deep bay",
    description:
      "Dedicated tender jetty for sunset voyages, coral reef expeditions, and private archipelago crossings.",
    xPercent: 78,
    yPercent: 38,
  },
];

export interface Residence {
  id: string;
  slug: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  architecturalNote: string;
  areaSqm: number;
  guests: string;
  maxGuests: number;
  poolSpec: string;
  viewSpec: string;
  startingPriceUsd: number;
  primaryImage: string;
  secondaryImage: string;
  gallery: { src: string; caption: string }[];
  amenities: string[];
  floorPlanHighlight: string;
  layoutVariant: "wide-editorial" | "vertical-offset" | "garden-split" | "cliffside-monument";
}

export const RESIDENCES: Residence[] = [
  {
    id: "oceanfront-grand-villa",
    slug: "oceanfront-grand-villa",
    name: "Oceanfront Grand Villa",
    category: "Signature Coastal Pavilion",
    tagline: "Cantilevered travertine & cedar suspended over the tide.",
    description:
      "Designed so every threshold dissolves into the sea. Retractable bronze-framed glass walls open the central living salon onto a cantilevered limestone terrace and a heated saltwater infinity pool.",
    architecturalNote:
      "Honed Roman travertine slabs, hand-oiled Burmese teak soffits, and acoustic natural linen drapery.",
    areaSqm: 340,
    guests: "Up to 4 Guests",
    maxGuests: 4,
    poolSpec: "16m Heated Saltwater Infinity Pool",
    viewSpec: "270° Unobstructed Ocean Horizon",
    startingPriceUsd: 2450,
    primaryImage: "/images/villa-oceanfront.webp",
    secondaryImage: "/images/hero-resort.webp",
    gallery: [
      {
        src: "/images/villa-oceanfront.webp",
        caption: "Cantilevered infinity pool terrace catching golden-hour light",
      },
      {
        src: "/images/hero-resort.webp",
        caption: "Sunken architectural courtyard and sea-facing dining loggia",
      },
      {
        src: "/images/destination-sanctuary.webp",
        caption: "Coastal cliff positioning above the protected turquoise cove",
      },
    ],
    amenities: [
      "Private 24-hour Villa Host",
      "16m infinity-edge plunge & lap pool",
      "Sunken outdoor travertine day lounge",
      "Hand-carved monolithic stone soaking tub",
      "Private wine humidor & espresso bar",
      "Direct coastal path to private beach cove",
    ],
    floorPlanHighlight: "Two ocean-facing bedroom wings flanking an open-air dining pavilion",
    layoutVariant: "wide-editorial",
  },
  {
    id: "overwater-private-residence",
    slug: "overwater-private-residence",
    name: "Overwater Private Residence",
    category: "Luminous Lagoon Sanctuary",
    tagline: "Suspended in stillness above translucent coral waters.",
    description:
      "Reached via a lantern-lit timber pier, this residence floats peacefully above the sheltered turquoise reef. Private teak steps descend straight from your sundeck into warm tidal currents.",
    architecturalNote:
      "Weathered Balau timber decks paired with sun-bleached limestone privacy walls and skylight oculi.",
    areaSqm: 295,
    guests: "Up to 3 Guests",
    maxGuests: 3,
    poolSpec: "12m Overwater Infinity Plunge Pool",
    viewSpec: "Crystal Coral Lagoon & Western Sunset",
    startingPriceUsd: 2900,
    primaryImage: "/images/villa-overwater.webp",
    secondaryImage: "/images/exp-ocean.webp",
    gallery: [
      {
        src: "/images/villa-overwater.webp",
        caption: "Stepped timber sun deck with direct turquoise lagoon entry",
      },
      {
        src: "/images/exp-ocean.webp",
        caption: "Protected reef lagoon right beneath the private pier",
      },
      {
        src: "/images/exp-sunset.webp",
        caption: "Lantern-lit twilight terrace overlooking the western horizon",
      },
    ],
    amenities: [
      "Direct private wooden ladder into coral lagoon",
      "Glass-rimmed overwater infinity pool",
      "Complimentary artisan wooden paddleboards",
      "In-residence sunset cocktail service",
      "Outdoor rain shower beneath open sky",
      "Custom sleep-sanctuary acoustic panelling",
    ],
    floorPlanHighlight: "Linear overwater deck connecting master suite, pool, and sea stairs",
    layoutVariant: "vertical-offset",
  },
  {
    id: "tropical-garden-suite",
    slug: "tropical-garden-suite",
    name: "Tropical Garden Suite",
    category: "Botanical Courtyard Retreat",
    tagline: "Framed by dappled jungle canopy and dark reflecting stone.",
    description:
      "Cocooned within terraced palms, wild ferns, and a quiet black-basalt reflecting pond, the Tropical Garden Suite celebrates filtered afternoon sun, fragrant frangipani air, and deep privacy.",
    architecturalNote:
      "Pitched white-oak ceiling planes, raw lime-wash plaster walls, and indoor-outdoor courtyard glazing.",
    areaSqm: 210,
    guests: "Up to 2 Guests",
    maxGuests: 2,
    poolSpec: "10m Shaded Basalt Reflecting Pool",
    viewSpec: "Private Tropical Canopy & Botanical Courtyard",
    startingPriceUsd: 1680,
    primaryImage: "/images/villa-garden.webp",
    secondaryImage: "/images/wellness-spa.webp",
    gallery: [
      {
        src: "/images/villa-garden.webp",
        caption: "Sheer linen curtains and timber rafters opening to the reflecting pond",
      },
      {
        src: "/images/wellness-spa.webp",
        caption: "Private botanical path leading straight to the thermal spa grove",
      },
    ],
    amenities: [
      "Secluded walled tropical courtyard garden",
      "Black-stone tranquil reflecting pool",
      "Private outdoor meditation daybed",
      "Priority access to Basalt Thermal Sanctuary",
      "Bespoke botanical bath apothecary",
      "Curated vinyl & acoustic sound library",
    ],
    floorPlanHighlight: "Courtyard-wrapped sanctuary centered around a tranquil water mirror",
    layoutVariant: "garden-split",
  },
  {
    id: "presidential-cliffside-villa",
    slug: "presidential-cliffside-villa",
    name: "Presidential Cliffside Villa",
    category: "The Crown Residence",
    tagline: "A private architectural compound commanding the peninsula.",
    description:
      "Spanning two dramatic cliffside levels, the Presidential Villa pairs double-height travertine entertaining volumes with three private suites, a private wellness room, and an horizon-spanning pool.",
    architecturalNote:
      "Monolithic board-formed stone walls, floating bronze stairways, and bespoke gallery-grade lighting.",
    areaSqm: 780,
    guests: "Up to 8 Guests",
    maxGuests: 8,
    poolSpec: "24m Wrap-Around Cliffside Infinity Pool",
    viewSpec: "360° Peninsula, Archipelago & Open Sea",
    startingPriceUsd: 5800,
    primaryImage: "/images/villa-presidential.webp",
    secondaryImage: "/images/dining-mareia.webp",
    gallery: [
      {
        src: "/images/villa-presidential.webp",
        caption: "Double-height twilight pavilion crowning the coastal ridge",
      },
      {
        src: "/images/hero-resort.webp",
        caption: "Panoramic infinity terrace with sunken fire & sunset lounge",
      },
      {
        src: "/images/dining-mareia.webp",
        caption: "Private chef's kitchen and twilight oceanfront dining salon",
      },
    ],
    amenities: [
      "Dedicated Executive Butler & Private Chef",
      "Three oceanfront master suites + study",
      "24m wrap-around heated infinity pool",
      "Private spa treatment suite & steam hammam",
      "Complimentary half-day private yacht charter",
      "Private helipad & chauffeured arrival transfer",
    ],
    floorPlanHighlight: "Two-tier estate with independent guest wing, wellness suite, and sunset terrace",
    layoutVariant: "cliffside-monument",
  },
];

export interface ExperienceItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  duration: string;
  description: string;
  highlight: string;
  image: string;
  accentNote: string;
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "ocean-adventures",
    index: "01",
    title: "Ocean & Water Adventures",
    subtitle: "Guided Reef & Lagoon Exploration",
    duration: "Morning & Tide-Led · 3 Hours",
    description:
      "Glide on handcrafted paulownia wood paddleboards over living coral gardens, dive hidden limestone sea caves with our marine biologist, or drift through bioluminescent dusk bays.",
    highlight: "Private marine naturalist · Reef-safe bespoke equipment",
    image: "/images/exp-ocean.webp",
    accentNote: "Crystal Lagoon",
  },
  {
    id: "wellness-spa",
    index: "02",
    title: "Wellness & Spa",
    subtitle: "Hydro-Thermal & Sound Restoration",
    duration: "Half-Day Ritual · 150 Minutes",
    description:
      "Transition between heated basalt plunge pools, herbal cedar steam chambers, and ocean-breeze pavilion massages tailored to restore circadian equilibrium.",
    highlight: "Wild-harvested sea minerals · Tibetan resonance therapy",
    image: "/images/wellness-spa.webp",
    accentNote: "Thermal Grove",
  },
  {
    id: "fine-dining",
    index: "03",
    title: "Fine Dining",
    subtitle: "Mareia Coastal Atelier",
    duration: "Nightly Seatings · 18:30 & 20:45",
    description:
      "An intimate dialogue between sea and fire. Line-caught coastal seafood, heirloom botanicals from our hillside terraced gardens, and aged limestone-cellar vintages.",
    highlight: "Nine-course Chef's Tasting · Live hearth counter",
    image: "/images/dining-mareia.webp",
    accentNote: "Culinary Atelier",
  },
  {
    id: "private-yacht",
    index: "04",
    title: "Private Yacht Experiences",
    subtitle: "Aurelis 68ft Sailing Ketch",
    duration: "Half or Full-Day Charter",
    description:
      "Set sail across uninhabited limestone atolls aboard our private teak-decked sailing yacht. Drop anchor in secluded emerald coves for a chef-prepared lunch on the water.",
    highlight: "Dedicated captain, deckhand & onboard sommelier",
    image: "/images/exp-yacht.webp",
    accentNote: "Open Horizon",
  },
  {
    id: "sunset-destination",
    index: "05",
    title: "Sunset & Destination Experiences",
    subtitle: "Candlelit Headland & Sandbar Evenings",
    duration: "Twilight · 17:30 – 21:30",
    description:
      "As amber twilight settles over the water, gather on a secluded cliffside stone terrace or vanishing tidal sandbar lit solely by recessed brass lanterns and starlight.",
    highlight: "Private acoustic strings or complete coastal silence",
    image: "/images/exp-sunset.webp",
    accentNote: "Golden Hour",
  },
];

export interface DiningCourse {
  courseNumber: string;
  name: string;
  ingredients: string;
  pairing: string;
}

export interface DiningChapter {
  id: string;
  label: string;
  venue: string;
  subtitle: string;
  description: string;
  courses: DiningCourse[];
}

export const DINING_CHAPTERS: DiningChapter[] = [
  {
    id: "tide-reef",
    label: "Tide & Reef",
    venue: "MAREIA — Signature Coastal Atelier",
    subtitle: "Nine-Course Tasting Progression",
    description:
      "Crafted daily from line-caught Andaman shellfish, sea herbs harvested at dawn, and light wood-smoke over olive embers.",
    courses: [
      {
        courseNumber: "I",
        name: "Hand-Dived Hokkaido Scallop Crudo",
        ingredients: "Pressed green pomelo, sea fennel oil, smoked salt crystals",
        pairing: "2018 Puligny-Montrachet 1er Cru",
      },
      {
        courseNumber: "II",
        name: "Charcoal-Kissed Reef Langoustine",
        ingredients: "Champagne saffron emulsion, charred leek ash, Meyer lemon",
        pairing: "2015 Krug Grande Cuvée",
      },
      {
        courseNumber: "III",
        name: "Line-Caught Sea Bass in Salt Crust",
        ingredients: "Wild samphire, roasted fennel jus, cold-pressed olive leaf",
        pairing: "2020 Assyrtiko Wild Ferment, Santorini",
      },
    ],
  },
  {
    id: "botanical-hearth",
    label: "Botanical Hearth",
    venue: "THE LIMESTONE TERRACE — Oceanfront Dining",
    subtitle: "Open-Flame & Terraced Garden Harvest",
    description:
      "Sun-warmed coastal plates served steps from the surf—hand-rolled pastas, ember-roasted root vegetables, and coastal citrus.",
    courses: [
      {
        courseNumber: "I",
        name: "Blistered Heirloom Fig & Burrata",
        ingredients: "Wild coastal honey, toasted pine nuts, aged Modena balsamic",
        pairing: "2022 Vermentino di Sardegna",
      },
      {
        courseNumber: "II",
        name: "Wood-Fired Spiny Lobster Tagliolini",
        ingredients: "Sweet Amalfi zest, fermented chili butter, sea urchin glaze",
        pairing: "2019 Chablis Grand Cru Les Clos",
      },
      {
        courseNumber: "III",
        name: "Wagyu Tenderloin over Coconut Husk Embers",
        ingredients: "Black garlic tare, charred baby artichoke, sea salt flake",
        pairing: "2017 Brunello di Montalcino",
      },
    ],
  },
  {
    id: "cellar-cove",
    label: "Cellar & Private Cove",
    venue: "SUNDOWN COVE — Private Dining",
    subtitle: "Bespoke Table for Two to Eight Guests",
    description:
      "An intimate limestone alcove or tide-washed sandbar lit by recessed amber lanterns, curated with our Head Sommelier.",
    courses: [
      {
        courseNumber: "I",
        name: "Osetra Caviar & Warm Buckwheat Blini",
        ingredients: "Crème fraîche, preserved yuzu peel, chive blossom",
        pairing: "2012 Dom Pérignon Vintage",
      },
      {
        courseNumber: "II",
        name: "Whole Salt-Baked Turbot Tableside",
        ingredients: "Caper leaf beurre blanc, baby sea-salted potatoes",
        pairing: "2018 Meursault Les Narvaux",
      },
      {
        courseNumber: "III",
        name: "Caramelized Jasmine Mille-Feuille",
        ingredients: "Tahitian vanilla bean chantilly, toasted almond praline",
        pairing: "2011 Château d'Yquem Sauternes",
      },
    ],
  },
];

export interface WellnessPillar {
  id: string;
  title: string;
  duration: string;
  focus: string;
  description: string;
  highlights: string[];
  image: string;
}

export const WELLNESS_PILLARS: WellnessPillar[] = [
  {
    id: "hydro-thermal",
    title: "Hydro-Thermal Stone Ritual",
    duration: "120 Minutes",
    focus: "Mineral Immersion & Lymphatic Renewal",
    description:
      "Move unhurriedly between our steaming basalt infinity pool, cool marine plunge, and warm travertine massage tables bathed in filtered forest light.",
    highlights: ["Volcanic basalt stone therapy", "Sea-kelp mineral wrap", "Private thermal circuit"],
    image: "/images/wellness-spa.webp",
  },
  {
    id: "dawn-yoga",
    title: "Overwater Yoga & Breathwork",
    duration: "75 Minutes · Dawn & Dusk",
    focus: "Somatic Alignment & Coastal Stillness",
    description:
      "Guided private sessions inside our open-air cedar pavilion suspended directly above calm morning tides, accompanied only by the rhythm of water.",
    highlights: ["Private master practitioner", "Pranayama breathwork", "Restorative sound bath"],
    image: "/images/wellness-yoga.webp",
  },
  {
    id: "multi-day-residency",
    title: "Aurelis 5-Day Sanctuary Residency",
    duration: "5 or 7 Nights",
    focus: "Complete Circadian & Nervous-System Reset",
    description:
      "A bespoke multidisciplinary programme uniting thermal hydrotherapy, bespoke culinary nutrition, ocean cold-immersion, and sleep-architecture optimization.",
    highlights: ["Personal wellness concierge", "Custom nutritional tasting menu", "Daily private spa ritual"],
    image: "/images/villa-garden.webp",
  },
];

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  category: "Architecture" | "Villas" | "Ocean" | "Dining" | "Wellness";
  aspect: "landscape" | "portrait";
  locationNote: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "gal-1",
    src: "/images/hero-resort.webp",
    title: "Sanctuary Ridge at Golden Hour",
    category: "Architecture",
    aspect: "landscape",
    locationNote: "Main Cliffside Infinity Pool & Lounge",
  },
  {
    id: "gal-2",
    src: "/images/exp-ocean.webp",
    title: "Translucent Coral Lagoon",
    category: "Ocean",
    aspect: "portrait",
    locationNote: "Protected Eastern Reef Sanctuary",
  },
  {
    id: "gal-3",
    src: "/images/villa-overwater.webp",
    title: "Overwater Timber & Limestone Deck",
    category: "Villas",
    aspect: "landscape",
    locationNote: "Luminous Lagoon Pier, Residence 04",
  },
  {
    id: "gal-4",
    src: "/images/dining-tasting.webp",
    title: "Hokkaido Scallop & Saffron Emulsion",
    category: "Dining",
    aspect: "portrait",
    locationNote: "Mareia Coastal Atelier",
  },
  {
    id: "gal-5",
    src: "/images/destination-sanctuary.webp",
    title: "Limestone Headlands & Private Cove",
    category: "Architecture",
    aspect: "landscape",
    locationNote: "Aurelis Peninsula Panorama",
  },
  {
    id: "gal-6",
    src: "/images/wellness-yoga.webp",
    title: "Dawn Overwater Meditation Deck",
    category: "Wellness",
    aspect: "portrait",
    locationNote: "Cedar Horizon Yoga Pavilion",
  },
  {
    id: "gal-7",
    src: "/images/villa-oceanfront.webp",
    title: "Cantilevered Oceanfront Grand Villa",
    category: "Villas",
    aspect: "landscape",
    locationNote: "Western Cliffside Wing",
  },
  {
    id: "gal-8",
    src: "/images/exp-yacht.webp",
    title: "Aurelis 68ft Sailing Ketch",
    category: "Ocean",
    aspect: "portrait",
    locationNote: "Halcyon Cove Anchorage",
  },
  {
    id: "gal-9",
    src: "/images/dining-mareia.webp",
    title: "Blue Hour at Mareia",
    category: "Dining",
    aspect: "landscape",
    locationNote: "Oceanfront Chef's Kitchen",
  },
  {
    id: "gal-10",
    src: "/images/exp-sunset.webp",
    title: "Lantern-Lit Cliffside Twilight",
    category: "Ocean",
    aspect: "portrait",
    locationNote: "Sundown Cove Terrace",
  },
  {
    id: "gal-11",
    src: "/images/wellness-spa.webp",
    title: "Basalt Hydro-Thermal Pool",
    category: "Wellness",
    aspect: "landscape",
    locationNote: "Tropical Canopy Spa Grove",
  },
  {
    id: "gal-12",
    src: "/images/villa-presidential.webp",
    title: "Presidential Cliffside Compound",
    category: "Villas",
    aspect: "landscape",
    locationNote: "Summit Peninsula Estate",
  },
];

export interface IllustrativeReflection {
  id: string;
  quote: string;
  attribution: string;
  stayContext: string;
}

export const ILLUSTRATIVE_REFLECTIONS: IllustrativeReflection[] = [
  {
    id: "ref-1",
    quote:
      "Time loses its urgency the moment the timber doors slide back to the horizon. There is no noise here—only limestone, warm sea light, and architecture that knows how to stay quiet.",
    attribution: "Illustrative Perspective · Architectural Essay",
    stayContext: "Oceanfront Grand Villa Concept Experience",
  },
  {
    id: "ref-2",
    quote:
      "Descending from our sundeck straight into the morning reef, then returning at twilight to a single candlelit table overlooking the cove, felt less like a hotel stay and more like inhabiting a private painting.",
    attribution: "Illustrative Perspective · Coastal Journal",
    stayContext: "Overwater Private Residence Concept Experience",
  },
  {
    id: "ref-3",
    quote:
      "Every proportion—from the height of the cedar eaves to the temperature of the basalt hydro-pool at dawn—reveals an obsession with unhurried sensory calm.",
    attribution: "Illustrative Perspective · Design Monograph",
    stayContext: "Basalt Thermal Sanctuary Concept Experience",
  },
];
