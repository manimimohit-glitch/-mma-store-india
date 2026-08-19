export const PRODUCTS = [
  // --- FIGHTER SIGNATURE COLLECTION ---
  {
    id: "prod-jon-jones",
    title: "Jon Jones Signature Fight Shorts",
    category: "fighter-collection",
    subCategory: "mma-shorts",
    fighterId: "jon-jones",
    fighterName: "Jon Jones",
    price: 1300,
    originalPrice: 1799,
    rating: 4.9,
    reviewsCount: 142,
    isFeatured: true,
    isBestSeller: true,
    isNew: false,
    inStock: true,
    badge: "Bestseller",
    images: [
      "/images/products/jon-jones-front.jpg",
      "/images/products/jon-jones-back.jpg"
    ],
    sizes: ["S", "M", "L", "XL", "2XL"],
    colors: ["Black / Cyan Lion", "Stealth Carbon"],
    description: "Official tribute fight shorts dedicated to Jon 'Bones' Jones. Features lightweight 4-way stretch fabric with side slits for maximum kicking mobility and wrestling defense.",
    features: [
      "Sublimated lion and tribute typography that never peels or fades",
      "Reinforced 4-way stretch crotch gusset for high kicks",
      "Dual hook-and-loop velcro waistband with internal drawcord",
      "Quick-drying moisture management fabric"
    ],
    specs: {
      material: "92% Micro-Polyester, 8% Spandex",
      fit: "Athletic Combat Fit (Above Knee)",
      waist: "Velcro Lock + Drawstring",
      care: "Machine wash cold, air dry"
    }
  },
  {
    id: "prod-merab-shorts",
    title: "Merab Dvalishvili Custom Fight Shorts",
    category: "fighter-collection",
    subCategory: "mma-shorts",
    fighterId: "merab-dvalishvili",
    fighterName: "Merab Dvalishvili",
    price: 1300,
    originalPrice: 1799,
    rating: 4.88,
    reviewsCount: 86,
    isFeatured: true,
    isBestSeller: true,
    isNew: false,
    inStock: true,
    badge: "UFC Champ Edition",
    images: [
      "/images/products/merab-front.jpg",
      "/images/products/merab-back.jpg"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Georgian Black & White", "Classic Black"],
    description: "Engineered for relentless pressure, non-stop level changes, and continuous takedowns. Ultra-short inseam prevents thigh friction during scrambles.",
    features: [
      "Traditional Georgian geometric border graphics",
      "Side slit design for unrestricted hip rotation",
      "Tear-resistant micro-ripstop fabric",
      "Anti-slip inner waistband lining"
    ],
    specs: {
      material: "100% Lightweight Polyester Ripstop",
      fit: "Hybrid Short Cut",
      waist: "Dual-Lock Velcro",
      care: "Cold wash, hang dry"
    }
  },
  {
    id: "prod-pantoja-shorts",
    title: "Alexandre Pantoja Custom Fight Shorts",
    category: "fighter-collection",
    subCategory: "mma-shorts",
    fighterId: "alexandre-pantoja",
    fighterName: "Alexandre Pantoja",
    price: 1300,
    originalPrice: 1799,
    rating: 4.87,
    reviewsCount: 79,
    isFeatured: true,
    isBestSeller: false,
    isNew: false,
    inStock: true,
    badge: "Flyweight King",
    images: [
      "/images/products/pantoja-front.jpg",
      "/images/products/pantoja-back.jpg"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Brazilian Green & Yellow", "Night Stealth"],
    description: "Designed for high-pace flyweight championship scrambles. Lightweight build keeps weight down during fight camp while maximizing durability.",
    features: [
      "Sublimated Brazilian flag crest and combat motifs",
      "Deep side-slits for lightning-fast guard recoveries",
      "Sweat-resistant sublimated ink",
      "Secure velcro fastening"
    ],
    specs: {
      material: "90% Micro-Poly, 10% Elastane",
      fit: "Flyweight Performance Cut",
      waist: "Hook & Loop Closure",
      care: "Hang dry"
    }
  },
  {
    id: "prod-islam-makhachev",
    title: "Islam Makhachev Custom Fight Shorts",
    category: "fighter-collection",
    subCategory: "mma-shorts",
    fighterId: "islam-makhachev",
    fighterName: "Islam Makhachev",
    price: 1300,
    originalPrice: 1899,
    rating: 4.96,
    reviewsCount: 210,
    isFeatured: true,
    isBestSeller: true,
    isNew: false,
    inStock: true,
    badge: "P4P King",
    images: [
      "/images/products/islam-front.jpg",
      "/images/products/islam-back.jpg"
    ],
    sizes: ["S", "M", "L", "XL", "2XL"],
    colors: ["Emerald Dagestan", "Stealth Black"],
    description: "Built for relentless takedowns, wrestling scrambles, and top control. Triple-stitched stress seams ensure zero tears during heavy grappling.",
    features: [
      "Dagestani heritage tribute eagle typography",
      "Zero-chafing flatlock seams for full mat comfort",
      "Reinforced Lycra crotch stretch panel",
      "IBJJF and MMA competition compliant"
    ],
    specs: {
      material: "90% Polyester, 10% Spandex Microfiber",
      fit: "Combat Hybrid Fit",
      waist: "Elasticated Back + Anti-Slip Grip",
      care: "Cold wash, no bleach"
    }
  },
  {
    id: "prod-khamzat-wolf",
    title: "Khamzat Chimaev 'Borz' Wolf Fight Shorts",
    category: "fighter-collection",
    subCategory: "mma-shorts",
    fighterId: "khamzat-chimaev",
    fighterName: "Khamzat Chimaev",
    price: 1300,
    originalPrice: 1899,
    rating: 4.92,
    reviewsCount: 165,
    isFeatured: true,
    isBestSeller: true,
    isNew: true,
    inStock: true,
    badge: "SMESH Series",
    images: [
      "/images/products/khamzat-front.jpg",
      "/images/products/khamzat-back.jpg"
    ],
    sizes: ["S", "M", "L", "XL", "2XL"],
    colors: ["Crimson Wolf", "Charcoal"],
    description: "Aggressive Borz Wolf signature fight shorts built for explosive wrestling shoot-ins, cage pressure, and heavy sparring.",
    features: [
      "Aggressive Wolf head geometric artwork",
      "Extended 4-way Lycra crotch insert",
      "Internal mouthguard pocket on inner waistband",
      "Tear-resistant lightweight fabric"
    ],
    specs: {
      material: "100% High-Grade Combat Ripstop",
      fit: "True to Size Fighter Cut",
      waist: "Silicone Lining",
      care: "Hang dry"
    }
  },
  {
    id: "prod-max-holloway",
    title: "Max Holloway 'Blessed' Signature Fight Shorts",
    category: "fighter-collection",
    subCategory: "mma-shorts",
    fighterId: "max-holloway",
    fighterName: "Max Holloway",
    price: 1300,
    originalPrice: 1899,
    rating: 4.94,
    reviewsCount: 134,
    isFeatured: true,
    isBestSeller: true,
    isNew: false,
    inStock: true,
    badge: "BMF Edition",
    images: [
      "/images/products/max-front.jpg",
      "/images/products/max-back.jpg"
    ],
    sizes: ["S", "M", "L", "XL", "2XL"],
    colors: ["Hawaiian Floral Black", "Island Red"],
    description: "Official BMF tribute shorts inspired by Max Holloway's legendary stand-and-bang style. Cut for maximum kicking flexibility.",
    features: [
      "Hawaiian tribal floral sublimated pattern",
      "Ultra-breathable dry-fit polyester weave",
      "Wide waistband with heavy-duty velcro lock",
      "Curved side splits for head kicks"
    ],
    specs: {
      material: "92% Polyester, 8% Elastane",
      fit: "Athletic Fight Cut",
      waist: "Dual-Lock Velcro",
      care: "Machine wash cold"
    }
  },
  {
    id: "prod-alex-pereira",
    title: "Alex Pereira 'Poatan' Signature Collection",
    category: "fighter-collection",
    subCategory: "mma-shorts",
    fighterId: "alex-pereira",
    fighterName: "Alex Pereira",
    price: 1300,
    originalPrice: 1899,
    rating: 4.95,
    reviewsCount: 198,
    isFeatured: true,
    isBestSeller: true,
    isNew: false,
    inStock: true,
    badge: "CHAMA Edition",
    images: [
      "/images/products/alex-pereira-front.png",
      "/images/products/alex-pereira-back.jpg"
    ],
    sizes: ["S", "M", "L", "XL", "2XL"],
    colors: ["Brazilian Tribal Amber", "Stealth Carbon"],
    description: "Inspired by 2-division UFC champion Alex 'Poatan' Pereira. Engineered with micro-ripstop fabric and deep side slits for stone-cold striking.",
    features: [
      "Indigenous Pataxo tribal graphics that never fade",
      "4-way stretch flex zone for powerful calf and high kicks",
      "Double velcro closure with inner drawstring",
      "Quick-dry moisture management"
    ],
    specs: {
      material: "92% Micro-Poly, 8% Elastane",
      fit: "Athletic Combat Cut",
      waist: "Velcro Lock + Drawcord",
      care: "Cold wash, air dry"
    }
  },
  {
    id: "prod-ilia-topuria",
    title: "Ilia Topuria 'El Matador' Compression Shorts",
    category: "fighter-collection",
    subCategory: "mma-shorts",
    fighterId: "ilia-topuria",
    fighterName: "Ilia Topuria",
    price: 1300,
    originalPrice: 1799,
    rating: 4.91,
    reviewsCount: 92,
    isFeatured: true,
    isBestSeller: false,
    isNew: true,
    inStock: true,
    badge: "Matador Edition",
    images: [
      "/images/products/ilia-front.jpg",
      "/images/products/ilia-back.jpg"
    ],
    sizes: ["S", "M", "L", "XL", "2XL"],
    colors: ["Matador Crimson & Gold", "Matte Black"],
    description: "Sleek Vale Tudo style compression shorts with double-layer pelvic support and built-in cup pocket.",
    features: [
      "Integrated cup pocket fits standard MMA groin guards",
      "Dense 280 GSM compression fabric supports hamstrings",
      "Thick jacquard elastic waistband with silicone anti-slip grip",
      "Perfect for No-Gi grappling and cage fighting"
    ],
    specs: {
      material: "82% Nylon, 18% Spandex",
      fit: "Form-Fit Compression",
      waist: "2-inch Heavy Jacquard Band",
      care: "Machine wash cold"
    }
  },

  // --- RASHGUARDS ---
  {
    id: "prod-training-rashguard-black",
    title: "Training Rashguard (BLACK)",
    category: "rashguards",
    subCategory: "rashguards",
    fighterId: null,
    price: 1300,
    originalPrice: 1800,
    rating: 4.97,
    reviewsCount: 380,
    isFeatured: true,
    isBestSeller: true,
    isNew: false,
    inStock: true,
    badge: "Top Seller",
    images: [
      "/images/products/rashguard-black-front.jpg",
      "/images/products/rashguard-black-back.jpg"
    ],
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
    sleeve: "long",
    colors: ["Stealth Black", "Carbon Gray"],
    description: "The gold standard everyday training rashguard for Indian martial artists. Built to withstand daily grinding sessions on tatami mats without pilling or tears.",
    features: [
      "High-density 240 GSM thermo-regulating poly-elastane",
      "Flatlock 6-needle seam construction for ultra-smooth skin feel",
      "Rubberized silicone hem keeps rashguard anchored inside shorts",
      "Antibacterial silver-ion infusion neutralizes odor microbes"
    ],
    specs: {
      material: "88% Polyester, 12% Spandex",
      fit: "Performance Compression",
      sleeve: "Long Sleeve",
      care: "Cold gentle wash, do not iron"
    }
  },
  {
    id: "prod-training-rashguard-white",
    title: "Pro Series Training Rashguard",
    category: "rashguards",
    subCategory: "rashguards",
    fighterId: null,
    price: 1300,
    originalPrice: 1800,
    rating: 4.93,
    reviewsCount: 195,
    isFeatured: true,
    isBestSeller: true,
    isNew: false,
    inStock: true,
    badge: "Pro Series",
    images: [
      "/images/products/rashguard-white-front.jpg",
      "/images/products/rashguard-white-back.jpg"
    ],
    sizes: ["S", "M", "L", "XL", "2XL"],
    sleeve: "long",
    colors: ["Classic Monochrome", "Onyx"],
    description: "High-performance compression rashguard engineered for BJJ rolling, MMA sparring, and wrestling conditioning.",
    features: [
      "Smooth glide fabric prevents mat friction and burns",
      "Reinforced collar ribbing that resists gi pulls",
      "Moisture-wicking dry-fit yarn keeps you cool",
      "Full range of motion shoulder cut"
    ],
    specs: {
      material: "85% Poly, 15% Spandex Blend",
      fit: "Snug Compression",
      sleeve: "Long Sleeve",
      care: "Machine wash cold"
    }
  },

  // --- FIGHT NIGHT KITS & WALKOUT APPAREL ---
  {
    id: "prod-fusion-walkout-tshirt",
    title: "Fusion Walkout T-Shirt",
    category: "fight-night-kits",
    subCategory: "training-apparel",
    fighterId: null,
    price: 899,
    originalPrice: 1299,
    rating: 4.89,
    reviewsCount: 245,
    isFeatured: true,
    isBestSeller: true,
    isNew: false,
    inStock: true,
    badge: "Official Walkout",
    images: [
      "/images/products/fusion-front.jpg",
      "/images/products/fusion-back.jpg"
    ],
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
    colors: ["Fusion Black", "Charcoal Gray"],
    description: "240 GSM premium combed cotton walkout t-shirt with heavy drape and athletic boxy cut. High-density screen print designed to withstand repeated washings.",
    features: [
      "240 GSM bio-washed 100% combed cotton",
      "Drop shoulder boxy street cut for athletic builds",
      "Reinforced ribbed crew neck that won't sag",
      "Breathable high-density screen print"
    ],
    specs: {
      material: "100% Bio-Washed Cotton (240 GSM)",
      fit: "Oversized Combat Fit",
      collar: "Lycra Ribbed Crew Neck",
      care: "Cold wash inside out"
    }
  },
  {
    id: "prod-zenith-walkout-tshirt",
    title: "ZENITH Champions Walkout T-Shirt",
    category: "fight-night-kits",
    subCategory: "training-apparel",
    fighterId: null,
    price: 899,
    originalPrice: 1299,
    rating: 4.91,
    reviewsCount: 180,
    isFeatured: true,
    isBestSeller: true,
    isNew: false,
    inStock: true,
    badge: "Champions Edition",
    images: [
      "/images/products/zenith-tshirt-front.jpg",
      "/images/products/islam-back.jpg"
    ],
    sizes: ["S", "M", "L", "XL", "2XL"],
    colors: ["Zenith Black & Gold", "White & Gold"],
    description: "The official fighter podium t-shirt. Designed for athletes walking out under the arena lights and training with champion mindset.",
    features: [
      "Gold foil and metallic print accents",
      "Breathable ring-spun cotton",
      "Tailored athletic taper through chest and arms",
      "Pre-shrunk fabric retains size"
    ],
    specs: {
      material: "100% Ring-Spun Cotton",
      fit: "Athletic Fit",
      collar: "Ribbed Crew Neck",
      care: "Wash inside out"
    }
  },
  {
    id: "prod-adrenaline-walkout-jacket",
    title: "Adrenaline Walkout Jacket",
    category: "fight-night-kits",
    subCategory: "walkout",
    fighterId: null,
    price: 2199,
    originalPrice: 2999,
    rating: 4.94,
    reviewsCount: 112,
    isFeatured: true,
    isBestSeller: true,
    isNew: false,
    inStock: true,
    badge: "Fighter Warmup",
    images: [
      "/images/products/adrenaline-jacket-front.jpg",
      "/images/products/adrenaline-jacket-back.jpg"
    ],
    sizes: ["S", "M", "L", "XL", "2XL"],
    colors: ["Onyx Black & Red", "Stealth Gray"],
    description: "Warm-up zip jacket designed to keep muscles primed before entering the cage. Roomy through sleeves to easily slip on over hand wraps and 8oz gloves.",
    features: [
      "Full heavy-duty front zip with chin protector",
      "Secure zippered hand pockets for mouthguard and keys",
      "Brushed interior lining retains core body heat",
      "Elasticated windproof cuffs"
    ],
    specs: {
      material: "300 GSM Poly-Fleece Blend",
      fit: "Athletic Tapered",
      closure: "Full YKK Zip",
      care: "Machine wash cold"
    }
  },
  {
    id: "prod-zenith-walkout-jacket",
    title: "Zenith Walkout Jacket",
    category: "fight-night-kits",
    subCategory: "walkout",
    fighterId: null,
    price: 2199,
    originalPrice: 2999,
    rating: 4.96,
    reviewsCount: 125,
    isFeatured: true,
    isBestSeller: true,
    isNew: false,
    inStock: true,
    badge: "Official Podium",
    images: [
      "/images/products/zenith-jacket-front.jpg",
      "/images/products/zenith-jacket-back.jpg"
    ],
    sizes: ["S", "M", "L", "XL", "2XL"],
    colors: ["Black & Championship Gold", "Charcoal"],
    description: "Premium podium walkout track jacket with gold accents and high collar design for pre-fight warmups and corner team uniform.",
    features: [
      "High stand-up collar protects neck against drafts",
      "Breathable moisture-venting underarm panels",
      "Embossed MMA Store India brand insignia",
      "Sublimated championship graphics"
    ],
    specs: {
      material: "100% Performance Poly-Shell with Fleece",
      fit: "Athletic Fit",
      closure: "Full Zip",
      care: "Machine wash cold"
    }
  },
  {
    id: "prod-adrenaline-bw-tshirt",
    title: "Adrenaline Black & White T-Shirt",
    category: "training-apparel",
    subCategory: "training-apparel",
    fighterId: null,
    price: 899,
    originalPrice: 1299,
    rating: 4.87,
    reviewsCount: 156,
    isFeatured: false,
    isBestSeller: true,
    isNew: false,
    inStock: true,
    badge: "Training Essential",
    images: [
      "/images/products/adrenaline-bw-front.jpg",
      "/images/products/adrenaline-bw-back.jpg"
    ],
    sizes: ["S", "M", "L", "XL", "2XL"],
    colors: ["Black / White Contrast", "Pure White"],
    description: "Everyday combat streetwear t-shirt with striking monochrome contrast printing. Cut for comfort during pad work, strength training, and casual wear.",
    features: [
      "100% super-combed cotton",
      "Discharge printing for a soft, breathable feel",
      "Reinforced double-stitch hem",
      "Zero shrinkage after wash"
    ],
    specs: {
      material: "100% Combed Cotton (220 GSM)",
      fit: "Relaxed Athletic",
      collar: "Crew Neck",
      care: "Cold wash"
    }
  },
  {
    id: "prod-adrenaline-fight-shorts",
    title: "Adrenaline Champions Fight Shorts",
    category: "mma-shorts",
    subCategory: "mma-shorts",
    fighterId: null,
    price: 1300,
    originalPrice: 1800,
    rating: 4.93,
    reviewsCount: 178,
    isFeatured: true,
    isBestSeller: true,
    isNew: false,
    inStock: true,
    badge: "Cage Tested",
    images: [
      "/images/products/adrenaline-shorts-front.jpg",
      "/images/products/adrenaline-shorts-back.jpg"
    ],
    sizes: ["S", "M", "L", "XL", "2XL"],
    colors: ["Black / Red Adrenaline", "Carbon Black"],
    description: "The flagship competition fight shorts worn across national MMA and grappling tournaments in India. High side-splits and elastic inner panel for 100% range of motion.",
    features: [
      "Curved high side-slits for unhindered head kicks",
      "Industrial velcro front fly with drawstring lockdown",
      "Double reinforced crotch gusset prevents tears during rubber guard",
      "Water-repellent coating prevents sweat weight build-up"
    ],
    specs: {
      material: "94% Polyester, 6% Spandex Ripstop",
      fit: "Mid-Thigh Fight Cut",
      waist: "Dual-Lock Velcro + Internal Drawstring",
      care: "Wash cold, hang dry"
    }
  }
];
