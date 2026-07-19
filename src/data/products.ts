import { Product } from '@/types';

export const products: Product[] = [
  {
    id: "shearling-aviator",
    slug: "shearling-aviator",
    name: "01 / COMBAT SHEARLING AVIATOR",
    tagline: "Heavyweight shearling tailored for extreme insulation.",
    description: "An uncompromising statement in winter warmth and luxury aesthetics. Cut from dense, top-grain double-faced shearling leather and lined with thick wool pile. Features structural leather welting, double neck buckles, adjustability at the waist, and heavy-gauge polished metal zippers.",
    details: [
      "100% thick double-faced shearling sheepskin",
      "Supple dark mahogany nappa outer finish",
      "Thick plush cream wool interior lining and details",
      "Double collar buckled strap closures in matte black hardware",
      "Heavy-duty silver-tone steel zippers and buckle adjusters",
      "Sartorial raw-edge hem finishings and exposed seams"
    ],
    price: 1850,
    originalPrice: 2200,
    category: "winter",
    categoryLabel: "Winter",
    collection: "winter-archive",
    collectionLabel: "Winter Archive",
    mainImage: "/images/shearling-aviator.png",
    galleryImages: [
      "/images/shearling-aviator.png",
      "/images/leather-trench.png",
      "/images/technical-bomber.png"
    ],
    inStock: true,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Sable Mahogany", hex: "#3B2F2F" },
      { name: "Noir Charcoal", hex: "#1A1A1A" }
    ],
    rating: 4.9,
    reviewsCount: 18,
    featured: true,
    editorialQuote: "AN UNCOMPROMISING DIALOGUE BETWEEN HIGH-ALTITUDE COLD-WEATHER FUNCTIONALITY AND THE TEXTURAL CONTRASTS OF MID-CENTURY FLIGHT JACKETS.",
    material: "100% Shearling Lambskin",
    origin: "Handcrafted in Florence, Italy",
    reviews: [
      {
        id: "rev-1",
        author: "Adrian V.",
        rating: 5,
        date: "2026-02-14",
        title: "Impeccable texture & warmth",
        content: "A masterclass in materials. The shearling feels incredibly dense and heavy, yet drops perfectly on the frame. The leather trim and buckles are heavy duty. Keeps me completely warm in sub-zero alpine conditions."
      },
      {
        id: "rev-2",
        author: "Marcus K.",
        rating: 5,
        date: "2026-01-28",
        title: "Worth every single dollar",
        content: "I was hesitant about the investment but the quality is undeniable. The off-white paper editorial box and presentation was stunning. A lifelong piece."
      }
    ]
  },
  {
    id: "leather-trench",
    slug: "leather-trench",
    name: "02 / RAW BORDER LEATHER TRENCH",
    tagline: "Architectural silhouette carved from ultra-supple calfskin.",
    description: "An imposing, floor-sweeping double-breasted trench coat representing the pinnacle of brutalist tailoring. Finished with raw unfinished borders, unstructured shoulders for a contemporary soft drop, and an oversized belt to choke the waist into a flared drape.",
    details: [
      "100% premium full-grain Italian calfskin leather",
      "Raw edge detailing that will naturally burnish over time",
      "Satin cupro lining for seamless, low-friction layering",
      "Oversized double-breasted storm flap layout",
      "Extra wide matching leather belt with raw-iron buckle",
      "Deep interior utility flask pockets"
    ],
    price: 2400,
    category: "leather",
    categoryLabel: "Leather Jackets",
    collection: "heritage-leather",
    collectionLabel: "Heritage Leather",
    mainImage: "/images/leather-trench.png",
    galleryImages: [
      "/images/leather-trench.png",
      "/images/technical-bomber.png",
      "/images/denim-worker.png"
    ],
    inStock: true,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Obelisk Noir", hex: "#0D0D0D" },
      { name: "Earth Espresso", hex: "#231B1B" }
    ],
    rating: 5.0,
    reviewsCount: 9,
    featured: true,
    editorialQuote: "A DRAMATIC EXPRESSION OF URBAN DEFENSE. A DUST-SWEEPING ARMOR CARVED IN SUPPLE LEATHER.",
    material: "100% Full-grain Calfskin",
    origin: "Tailored in Porto, Portugal",
    reviews: [
      {
        id: "rev-3",
        author: "Elena R.",
        rating: 5,
        date: "2026-03-02",
        title: "A cinematic masterpiece",
        content: "The drape of this leather is unmatched. It moves with a heavy swing. The raw borders look incredibly artistic and modern. I wear it oversized."
      }
    ]
  },
  {
    id: "denim-worker",
    slug: "denim-worker",
    name: "03 / DECONSTRUCTED DISTRESSED DENIM",
    tagline: "15oz Japanese red-selvedge denim, heavily distressed.",
    description: "Inspired by mid-century workwear but reworked through a modern deconstructive lens. Crafted from high-gauge, stiff Japanese selvedge denim that has been stone-washed and manually abraded for a deep, complex textured finish.",
    details: [
      "15oz heavy raw Japanese cotton selvedge denim",
      "Intricate hand-done abrasions and oil-stained patination",
      "Contrast chain-stitch running throughout structural seams",
      "Oxidized copper Shank buttons with brand embossing",
      "Asymmetric double chest utility pocket styling",
      "Selvedge ID detailing exposed on inside wrist cuffs"
    ],
    price: 980,
    originalPrice: 1200,
    category: "denim",
    categoryLabel: "Denim Jackets",
    collection: "utility-denim",
    collectionLabel: "Utility Denim",
    mainImage: "/images/denim-worker.png",
    galleryImages: [
      "/images/denim-worker.png",
      "/images/shearling-aviator.png",
      "/images/technical-bomber.png"
    ],
    inStock: true,
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Indigo Grime", hex: "#324B5C" },
      { name: "Chalk Ecru", hex: "#EDE8DF" }
    ],
    rating: 4.8,
    reviewsCount: 32,
    featured: true,
    editorialQuote: "AN HONEST ENCOUNTER WITH INDUSTRIAL SCRATCHES. FABRIC THAT RECORDS EVERY MOMEN ETCHED IN METAL AND STONE.",
    material: "100% Selvedge Cotton Denim",
    origin: "Woven in Kojima, Kojima Prefecture, Japan",
    reviews: [
      {
        id: "rev-4",
        author: "Takahiro S.",
        rating: 5,
        date: "2026-03-10",
        title: "Incredible fading potential",
        content: "The thickness of this denim is superb. It forms crease marks instantly and the hand-distressing has so much depth. It fits slightly short, boxy, and very brutalist."
      }
    ]
  },
  {
    id: "technical-bomber",
    slug: "technical-bomber",
    name: "04 / MODULAR STRAPPED BOMBER",
    tagline: "Water-repellent resin-coated shell with technical harness.",
    description: "An intellectual take on the classic MA-1 military jacket. Features an integrated internal nylon harness that allows the jacket to be worn off the shoulders like a backpack. Cut from high-density, resin-impregnated technical memory nylon with quilted insulation.",
    details: [
      "High-density water-resistant resin memory nylon outer shell",
      "Fully removable internal heavy-duty tactical webbing harness",
      "Oversized cargo sleeves with modular pen slots",
      "Custom gunmetal zippers with extended leather pulls",
      "Heavy wool-blend ribbing at collar, hem, and cuffs",
      "Diamond-quilted thermal padding inside"
    ],
    price: 1450,
    category: "bomber",
    categoryLabel: "Bomber Jackets",
    collection: "tactical-bomber",
    collectionLabel: "Tactical Bomber Archive",
    mainImage: "/images/technical-bomber.png",
    galleryImages: [
      "/images/technical-bomber.png",
      "/images/leather-trench.png",
      "/images/shearling-aviator.png"
    ],
    inStock: true,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Tactical Matte Black", hex: "#141414" },
      { name: "Vapor Sage", hex: "#55625B" }
    ],
    rating: 4.7,
    reviewsCount: 24,
    featured: true,
    editorialQuote: "DISSOLVING THE BOUNDARY BETWEEN HUMAN MOTION AND OUTDOOR RESILIENCE. APPAREL RECONFIGURED FOR URBAN FLUIDITY.",
    material: "Premium Resin Tech Nylon + Wool Ribs",
    origin: "Engineered in Kyoto, Japan",
    reviews: [
      {
        id: "rev-5",
        author: "Devon L.",
        rating: 4,
        date: "2026-01-20",
        title: "Unique silhouette and utility",
        content: "The harness system is very practical for changing temperatures indoors. The fabric has an interesting memory texture, it holds its shape and bends slightly to give a dramatic volume."
      }
    ]
  },
  {
    id: "archive-puffer",
    slug: "archive-puffer",
    name: "05 / GLOSS BLOCK DUAL PUFFER",
    tagline: "High-gloss down jacket filled with Siberian goose down.",
    description: "A colossal puffer designed to dominate freezing temperatures. It is constructed from a hybrid of matte tech nylon and high-gloss water-resistant lacquer. Stuffed with ultra-lofty 850 fill European goose down to create a sculptural oversized duvet silhouette.",
    details: [
      "High-gloss lacquered nylon ripstop panels combined with matte base",
      "850 FP certified RDS goose down insulation (90/10 down-to-feather ratio)",
      "High-profile stand collar with stowaway hood",
      "Adjustable bungee drawcords at waist for block shaping",
      "Fleece-lined handwarmer pockets with storm flap closures",
      "Adjustable storm-seal elastic wrist cuffs"
    ],
    price: 1650,
    originalPrice: 1900,
    category: "winter",
    categoryLabel: "Winter",
    collection: "winter-archive",
    collectionLabel: "Winter Archive",
    mainImage: "/images/shearling-aviator.png", // Reuse high-quality aviator/clothing color palette
    galleryImages: [
      "/images/shearling-aviator.png",
      "/images/technical-bomber.png"
    ],
    inStock: true,
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Slick Void", hex: "#080808" },
      { name: "Ice Chalk", hex: "#D6D4CD" }
    ],
    rating: 4.9,
    reviewsCount: 15,
    featured: false,
    editorialQuote: "A SCULPTURAL DUVEET WRAPPED AROUND THE BODY. A REJECTION OF MINIMAL THINNESS IN FAVOR OF MAXIMAL PROTECTIVE GEOMETRY.",
    material: "100% Ripstop Nylon Shell, 850 FP Duck Down",
    origin: "Handfilled in Munich, Germany",
    reviews: []
  },
  {
    id: "cropped-biker",
    slug: "cropped-biker",
    name: "06 / BIKER SHRUNK DEER-SUEDE",
    tagline: "Roughout shrunken deerskin cropped biker jacket.",
    description: "An archival rock silhouette reimagined with brutalist proportions. Distinctly short and cropped in the body, with extended pre-curved sleeves. Styled with oversized collar notches, asymmetrical front zipper closure, and rough-out shrukn suede texture that offers incredible depth.",
    details: [
      "100% thick rough-out shrunken heavy deerskin leather",
      "Cropped length lands exactly at top-of-hip",
      "Three front zipper utility pockets plus signature coin pocket",
      "Fully lined in soft herringbone cotton twill",
      "Snap-down lapels and shoulder epaulettes",
      "Pre-curved anatomical sleeves with zippered cuffs"
    ],
    price: 1950,
    category: "leather",
    categoryLabel: "Leather Jackets",
    collection: "heritage-leather",
    collectionLabel: "Heritage Leather",
    mainImage: "/images/leather-trench.png",
    galleryImages: [
      "/images/leather-trench.png",
      "/images/denim-worker.png"
    ],
    inStock: true,
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Rough Cast Charcoal", hex: "#222222" },
      { name: "Earth Umber", hex: "#4E3E37" }
    ],
    rating: 4.9,
    reviewsCount: 7,
    featured: false,
    editorialQuote: "A ROUGH ARCHIVAL SHAPE SHRUNK TO FIT THE SKINDRED MOTIVES OF SUB-CULTURAL ICONOGRAPHY.",
    material: "100% Roughout Deerskin",
    origin: "Handcrafted in Florence, Italy",
    reviews: []
  },
  {
    id: "worker-shirt",
    slug: "worker-shirt",
    name: "07 / UTILITY WORKER SHIRT-JACKET",
    tagline: "Stiff canvas shirt jacket with distressed brass rivets.",
    description: "A heavy-duty transition layer that sits perfectly between a shirt and an outer jacket. Engineered from dense, 18oz cotton canvas duck. Features custom-branded brass rivets at tension points, dual chest pockets, and a vintage garment-washed look.",
    details: [
      "18oz heavy-weight organic cotton canvas duck shell",
      "Distressed brass rivet reinforcement at collar and cuffs",
      "Two large chest pockets with hidden snap closures",
      "Garment washed for a vintage faded look on seams",
      "Chunky canvas internal hanging loop",
      "Flat-felled heavy structural seams"
    ],
    price: 850,
    category: "streetwear",
    categoryLabel: "Streetwear Collection",
    collection: "avant-streetwear",
    collectionLabel: "Avant Streetwear",
    mainImage: "/images/denim-worker.png",
    galleryImages: [
      "/images/denim-worker.png",
      "/images/technical-bomber.png"
    ],
    inStock: true,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Desert Dust", hex: "#C7BCA2" },
      { name: "Industrial Slate", hex: "#4E585E" }
    ],
    rating: 4.6,
    reviewsCount: 11,
    featured: false,
    editorialQuote: "THE CONVERGENCE OF VINTAGE LABOUR APPAREL WITH THE CLEAN GEOMETRICS OF MODERN ARCHITECTURE.",
    material: "100% Thick Cotton Canvas",
    origin: "Manufactured in Okayama, Japan",
    reviews: []
  },
  {
    id: "nylon-overcoat",
    slug: "nylon-overcoat",
    name: "08 / CRINKLE NYLON SHIELD COAT",
    tagline: "Fluid knee-length shelter coat in micro-ripstop.",
    description: "A lightweight, windproof and water-resistant overcoat. Features a crinkle texture that keeps it from clinging to the skin, large sculptural hand pockets, an adjustable hood that rolls into the collar, and double heat-sealed zippers.",
    details: [
      "Superfine crinkle nylon micro-ripstop shell",
      "Fluorocarbon-free DWR water repellent coating",
      "Drawcord adjustment at waist, hem, and hood",
      "Fully taped waterproofing at seams",
      "Two-way high-volume front zipper",
      "Ventilation flaps under the armpit and back yoke"
    ],
    price: 1250,
    originalPrice: 1400,
    category: "streetwear",
    categoryLabel: "Streetwear Collection",
    collection: "avant-streetwear",
    collectionLabel: "Avant Streetwear",
    mainImage: "/images/technical-bomber.png",
    galleryImages: [
      "/images/technical-bomber.png",
      "/images/shearling-aviator.png"
    ],
    inStock: false,
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Void Grey", hex: "#2A2E33" },
      { name: "Chalk White", hex: "#EAEAE0" }
    ],
    rating: 4.8,
    reviewsCount: 14,
    featured: false,
    editorialQuote: "A FLUID SHELTER FROM THE METROPOLITAN WEATHER. FOLDS INTO NOTHINGNESS, STANDS AGAINST WATER.",
    material: "100% Crinkle Micro-Ripstop Nylon",
    origin: "Tailored in Porto, Portugal",
    reviews: []
  }
];

export const collections = [
  {
    id: "winter-archive",
    name: "WINTER ARCHIVE",
    description: "Extreme protective insulation engineered for mountain peaks and sub-zero urban exploration.",
    subTitle: "VOLUME 04 / COLLECTIVE",
    image: "/images/shearling-aviator.png"
  },
  {
    id: "heritage-leather",
    name: "HERITAGE LEATHER",
    description: "Premium hides handcrafted into imposing silhouettes. Tailoring details that mature with age.",
    subTitle: "VOLUME 02 / TRADITION",
    image: "/images/leather-trench.png"
  },
  {
    id: "utility-denim",
    name: "UTILITY DENIM",
    description: "Heavyweight Japanese selvedge denim, stone-washed and abraded into unique industrial artifacts.",
    subTitle: "VOLUME 01 / SELVEDGE",
    image: "/images/denim-worker.png"
  },
  {
    id: "tactical-bomber",
    name: "TACTICAL BOMBER ARCHIVE",
    description: "Reworked military flight templates equipped with technical harness lines and water repellent shields.",
    subTitle: "VOLUME 03 / RESILIENCE",
    image: "/images/technical-bomber.png"
  },
  {
    id: "avant-streetwear",
    name: "AVANT STREETWEAR",
    description: "Relaxed layering shields carrying functional buckles, adjustments, and unique crinkled weaves.",
    subTitle: "VOLUME 05 / URBAN FLUIDITY",
    image: "/images/technical-bomber.png"
  }
];
