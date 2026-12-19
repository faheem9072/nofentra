// Editable Product Detail Page configuration (texts under Add to Cart & guides)
window.PDP_CONFIG = {
  brandName: 'nofentra',
  deliveryNote: 'Precision-honed blades. Ships insured worldwide in 3–5 business days.',
  consultationText: 'Book a private cutlery consultation',
  consultationUrl: 'https://wa.me/910000000000?text=Hello%20Nofentra%20Team%2C%20I%20would%20like%20to%20book%20a%20private%20knife%20collection%20consultation.',
  selectSizePrompt: 'Please select a size',
  sizeGuideTitle: 'Blade & Set Size Guide',
  sizeGuideRows: [
    { size: '3" – 5" Blades', ideal: 'Paring, fruit prep, tomato slicing, and serrated steak table knives' },
    { size: '6" – 7" Blades', ideal: 'Everyday utility prep, compact vegetable chopping, and boning' },
    { size: '8" – 10" Blades', ideal: 'Full chef blades, wide cleavers, serrated bread knives, and roast slicers' },
    { size: '3-Pc to 7-Pc Sets', ideal: 'Coordinated kitchen prep blocks, countertop racks, and HORECA table suites' }
  ],
  shippingPolicy:
    'Dispatched in protective blade-sheathed archival packaging within 2 business days. Insured international courier delivery arrives in 3–5 business days across North America, Europe, Middle East, and Asia-Pacific. Unused items in original packaging may be returned within 30 days.'
};

window.PRODUCTS = [
  // ================= CENTURY & CHEF BLADES =================
  {
    id: 'knife-century-block',
    category: 'century',
    kseries: 'century',
    series: 'Century Forged Series',
    shortTitle: 'Century Chef Block',
    title: 'Century 8" Chef Knife & Block Set',
    price: 14990,
    variantLabel: 'Handle',
    variants: [
      { label: 'Obsidian Polycarbonate', color: '#1b1c20', image: 'assets/images/knife-extra-set.webp' },
      { label: 'Full Chef Suite', color: '#4c515c', image: 'assets/images/knives-range.webp' }
    ],
    sizes: ['6" Chef', '8" Chef', '5-Pc Block'],
    gallery: [
      'assets/images/knife-extra-set.webp',
      'assets/images/knives-range.webp',
      'assets/images/knife-plenus-1.webp'
    ],
    desc: 'Forged monoblock high-carbon stainless steel chef knife with ergonomic triple-riveted handle and countertop knife block.',
    spec: 'Forged Full-Tang • Block',
    badge: 'Flagship',
    image: 'assets/images/knife-extra-set.webp',
    studio: false,
    warranty: 'Backed by a 25-year structural warranty against manufacturing defects in blade forging and bolster integrity. NSF certified for commercial and home kitchens.',
    care: 'Hand wash with warm water and mild soap immediately after use, then dry completely with a soft linen towel. Honing regularly with a ceramic rod preserves the factory edge.',
    specs: {
      Series: 'Century Forged Cutlery',
      Blade: 'DIN 1.4110 High-Carbon Steel',
      Treatment: 'Sub-Zero Tempered',
      Warranty: '25-Year Precision Guarantee'
    }
  },
  {
    id: 'knife-century-range',
    category: 'century',
    kseries: 'century',
    series: 'Century Forged Series',
    shortTitle: 'Century Five-Blade Suite',
    title: 'Century Chef, Cleaver & Slicer Suite',
    price: 19990,
    variantLabel: 'Finish',
    variants: [
      { label: 'Forged Satin Steel', color: '#a8aeb7', image: 'assets/images/knives-range.webp' }
    ],
    sizes: ['3-Piece', '5-Piece'],
    gallery: [
      'assets/images/knives-range.webp',
      'assets/images/knife-extra-set.webp',
      'assets/images/knife-plenus-1.webp'
    ],
    desc: 'Complete culinary blade suite featuring heavy cleaver, 8" chef knife, slicing knife, curved boning blade, and utility paring knife.',
    spec: '5-Blade Pro Suite',
    badge: 'Chef Suite',
    image: 'assets/images/knives-range.webp',
    studio: false,
    warranty: '25-year precision guarantee covering blade hardness, full-tang balance, and bolster rivets.',
    care: 'Hand wash and dry promptly. Store inside a countertop block or magnetic wooden strip rather than loose in a drawer.',
    specs: {
      Includes: 'Chef, Cleaver, Slicer, Boning, Utility',
      Bolster: 'Forged Integrated Finger Guard',
      Handle: 'Polycarbonate & Fiberglass',
      NSF: 'Commercial Kitchen Certified'
    }
  },
  {
    id: 'knife-mixed-chef',
    category: 'century',
    kseries: 'century',
    series: 'Chef Blades Collection',
    shortTitle: 'Artisan Chef Collection',
    title: 'Chef & Utility Multi-Handle Collection',
    price: 9990,
    variantLabel: 'Handle',
    variants: [
      { label: 'Multi-Handle Assortment', color: '#6b3e2e', image: 'assets/images/knife-plenus-1.webp' },
      { label: 'Crimson Polywood', color: '#8f302b', image: 'assets/images/knife-tradicional.webp' },
      { label: 'Natural Hardwood', color: '#9c734c', image: 'assets/images/knife-ultracorte.webp' }
    ],
    sizes: ['7"', '8"', '5-Pc Set'],
    gallery: [
      'assets/images/knife-plenus-1.webp',
      'assets/images/knife-tradicional.webp',
      'assets/images/knife-ultracorte.webp'
    ],
    desc: 'Five signature handle finishes — Century forged, Polywood walnut, crimson cured wood, and textured grip polymer — all honed to razor sharpness.',
    spec: '5 Handle Series • Stainless',
    badge: 'Most Popular',
    image: 'assets/images/knife-plenus-1.webp',
    studio: false,
    warranty: '10-year craftsmanship warranty across blade geometry and handle fastening.',
    care: 'Hand wash recommended to preserve natural wood grain and edge longevity.',
    specs: {
      Blades: 'Heat-Treated Stainless Steel',
      Handles: 'Forged / Polywood / Polymer',
      Use: 'Chop, Dice, Mince & Fillet',
      Care: 'Hand Wash Recommended'
    }
  },

  // ================= POLYWOOD & NATURAL WOOD =================
  {
    id: 'knife-tradicional-wood',
    category: 'wood',
    kseries: 'wood',
    series: 'Tradicional Hardwood',
    shortTitle: 'Tradicional Walnut Set',
    title: 'Tradicional 6-Piece Natural Walnut Set',
    price: 6490,
    variantLabel: 'Wood',
    variants: [
      { label: 'Natural Walnut', color: '#7a5436', image: 'assets/images/knife-ultracorte.webp' },
      { label: 'Crimson Wood', color: '#8b2f29', image: 'assets/images/knife-tradicional.webp' }
    ],
    sizes: ['4-Piece', '6-Piece'],
    gallery: [
      'assets/images/knife-ultracorte.webp',
      'assets/images/knife-tradicional.webp',
      'assets/images/knife-pro-22399-068.webp'
    ],
    desc: 'Classic natural hardwood handles with aluminum rivets — cleaver, bread knife, chef knife, slicing knife, steak & paring blades.',
    spec: '6-Piece • Natural Wood',
    badge: 'Heritage',
    image: 'assets/images/knife-ultracorte.webp',
    studio: false,
    warranty: '5-year warranty against blade or rivet failure under normal residential kitchen prep.',
    care: 'Wipe blades clean after slicing acidic produce and towel dry immediately. Condition wooden scales occasionally with food-safe mineral oil.',
    specs: {
      Series: 'Tradicional Wood Series',
      Includes: 'Cleaver, Chef, Bread, Utility, Paring',
      Handle: 'Natural Rustic Hardwood',
      Rivets: 'Dual & Triple Riveted Tang'
    }
  },
  {
    id: 'knife-polywood-red',
    category: 'wood',
    kseries: 'wood',
    series: 'Polywood Treated Wood',
    shortTitle: 'Polywood Crimson Set',
    title: 'Polywood Crimson 6-Piece Kitchen Set',
    price: 7990,
    variantLabel: 'Wood',
    variants: [
      { label: 'Crimson Polywood', color: '#8b2f29', image: 'assets/images/knife-tradicional.webp' },
      { label: 'Walnut Polywood', color: '#6b472f', image: 'assets/images/knife-ultracorte.webp' }
    ],
    sizes: ['4-Piece', '6-Piece'],
    gallery: [
      'assets/images/knife-tradicional.webp',
      'assets/images/knife-ultracorte.webp'
    ],
    desc: 'High-temperature cured crimson Polywood handles engineered to resist moisture and dishwasher heat, paired with heavy cleaver & chef blades.',
    spec: 'Dishwasher-Safe Wood',
    badge: 'Polywood',
    image: 'assets/images/knife-tradicional.webp',
    studio: false,
    warranty: '5-year warranty including moisture and thermal resistance of cured Polywood scales.',
    care: 'Dishwasher safe on top rack, though hand drying preserves the mirror edge longer.',
    specs: {
      Series: 'Polywood Crimson Wood',
      Material: 'Treated Laminated Wood',
      Durability: 'Impact & Moisture Resistant',
      Dishwasher: 'Yes (Polywood Rated)'
    }
  },
  {
    id: 'knife-dynamic-prep-flat',
    category: 'wood',
    kseries: 'wood',
    series: 'Dynamic Wood Line',
    shortTitle: 'Dynamic Light Wood Quartet',
    title: 'Dynamic 4-Piece Light Wood Kitchen Quartet',
    price: 3690,
    variantLabel: 'Wood',
    variants: [
      { label: 'Natural Beechwood', color: '#b48a62', image: 'assets/images/knife-pro-22399-068.webp' }
    ],
    sizes: ['4-Piece'],
    gallery: [
      'assets/images/knife-pro-22399-068.webp',
      'assets/images/knife-pro-8631.webp'
    ],
    desc: 'Curated prep quartet combining serrated bread knife, 8" chef blade, scalloped tomato knife, and paring knife with natural beechwood grips.',
    spec: '4-Piece • Beechwood',
    badge: 'Prep Quartet',
    image: 'assets/images/knife-pro-22399-068.webp',
    studio: false,
    warranty: '5-year structural warranty on stainless steel blades and wood handle rivets.',
    care: 'Hand wash with warm water and wipe dry with a linen cloth.',
    specs: {
      Includes: 'Bread, 8" Chef, Tomato & Paring',
      Handle: 'Natural Riveted Beechwood',
      Edge: 'Precision Taper + Micro-Serrated',
      Style: 'Everyday Home Prep'
    }
  },
  {
    id: 'knife-pro-dynamic-slicer',
    category: 'wood',
    kseries: 'wood',
    series: 'Dynamic Wood Line',
    shortTitle: 'Dynamic Chef Knife',
    title: '8" Dynamic Wood Chef Knife',
    price: 1990,
    variantLabel: 'Handle',
    variants: [
      { label: 'Natural Beechwood', color: '#a57952', image: 'assets/images/knife-pro-dynamic-1.webp' },
      { label: 'Slicer Profile', color: '#8f6440', image: 'assets/images/knife-pro-22902.webp' }
    ],
    sizes: ['7"', '8"', '10"'],
    gallery: [
      'assets/images/knife-pro-dynamic-1.webp',
      'assets/images/knife-pro-22902.webp'
    ],
    desc: 'Balanced chef blade with deep knuckle clearance and natural wood grip for daily chopping, slicing, and fine herb mincing.',
    spec: '8" Chef • Taper Ground',
    badge: 'Essential',
    image: 'assets/images/knife-pro-dynamic-1.webp',
    studio: false,
    warranty: '5-year manufacturing guarantee on blade edge and triple-rivet assembly.',
    care: 'Wash by hand with gentle detergent and avoid soaking wood handles.',
    specs: {
      Length: '8 inch (20 cm) Blade',
      Edge: 'Plain Taper-Ground Edge',
      Handle: 'Contoured Natural Wood',
      Rivets: 'Triple Aluminum Rivets'
    }
  },
  {
    id: 'knife-pro-butcher-slicer',
    category: 'wood',
    kseries: 'wood',
    series: 'Dynamic Wood Line',
    shortTitle: 'Dynamic Kitchen Slicer',
    title: '8" Classic Wood Slicing Knife',
    price: 1890,
    variantLabel: 'Handle',
    variants: [
      { label: 'Natural Beechwood', color: '#a57952', image: 'assets/images/knife-pro-22902.webp' }
    ],
    sizes: ['7"', '8"', '9"'],
    gallery: [
      'assets/images/knife-pro-22902.webp',
      'assets/images/knife-pro-dynamic-1.webp'
    ],
    desc: 'Wide-belly stainless steel slicing blade with contoured wood handle built for clean vegetable, fruit, and boneless protein cuts.',
    spec: '8" Slicer • Hardwood',
    badge: 'Prep Pro',
    image: 'assets/images/knife-pro-22902.webp',
    studio: false,
    warranty: '5-year craftsmanship warranty.',
    care: 'Hand wash and dry immediately; hone periodically for smooth prep.',
    specs: {
      Length: '8 inch (20 cm)',
      Steel: 'Tempered Stainless Steel',
      Handle: 'Natural Wood + Dual Rivets',
      Weight: 'Balanced Featherweight Feel'
    }
  },
  {
    id: 'knife-pro-slate-set',
    category: 'wood',
    kseries: 'wood',
    series: 'Dynamic Wood Line',
    shortTitle: 'Dynamic Slate Prep Set',
    title: '4-Piece Dynamic Wood Prep Knives',
    price: 3490,
    variantLabel: 'Wood',
    variants: [
      { label: 'Beechwood', color: '#b0865d', image: 'assets/images/knife-pro-8631.webp' },
      { label: 'Pale Ash', color: '#c4a47c', image: 'assets/images/knife-pro-22399-068.webp' }
    ],
    sizes: ['4-Piece'],
    gallery: [
      'assets/images/knife-pro-8631.webp',
      'assets/images/knife-pro-22399-068.webp'
    ],
    desc: 'Bread knife, chef knife, serrated tomato/utility knife, and vegetable paring knife — every daily kitchen cut covered.',
    spec: '4-Piece Kitchen Set',
    badge: 'Daily Set',
    image: 'assets/images/knife-pro-8631.webp',
    studio: false,
    warranty: '5-year warranty covering steel tempering and wood handle attachment.',
    care: 'Hand wash only; store dry on a wooden block or tray.',
    specs: {
      Pieces: 'Bread, Chef, Serrated & Paring',
      Handle: 'Treated Beechwood',
      EdgeTypes: 'Plain + Micro-Serrated',
      Packaging: 'Gift & Retail Ready'
    }
  },

  // ================= PLENUS & EVERYDAY PREP =================
  {
    id: 'knife-plenus-full',
    category: 'daily',
    kseries: 'daily',
    series: 'Plenus Everyday Series',
    shortTitle: 'Plenus Seven-Piece',
    title: 'Plenus 7-Piece Cleaver & Prep Collection',
    price: 4990,
    variantLabel: 'Grip',
    variants: [
      { label: 'Matte Onyx Polymer', color: '#1f2126', image: 'assets/images/knives-polywood.webp' }
    ],
    sizes: ['5-Piece', '7-Piece'],
    gallery: [
      'assets/images/knives-polywood.webp',
      'assets/images/knife-plenus-2.webp'
    ],
    desc: 'Lightweight ergonomic black polypropylene handles paired with precision-ground cleaver, chef, bread, utility, and fruit knives.',
    spec: '7-Piece • Polymer Grip',
    badge: 'Daily Prep',
    image: 'assets/images/knives-polywood.webp',
    studio: false,
    warranty: '5-year warranty on heat-treated blades and hygienic molded handles.',
    care: 'Dishwasher safe; wipe dry immediately after cycle completes.',
    specs: {
      Series: 'Plenus Black Series',
      Count: '7 Essential Blades',
      Handle: 'Hygienic Textured Polymer',
      Care: 'Dishwasher Safe'
    }
  },
  {
    id: 'knife-plenus-trio',
    category: 'daily',
    kseries: 'daily',
    series: 'Plenus Everyday Series',
    shortTitle: 'Plenus Fruit Trio',
    title: 'Plenus 3-Piece Fruit & Tomato Trio',
    price: 1490,
    variantLabel: 'Grip',
    variants: [
      { label: 'Matte Onyx', color: '#22242a', image: 'assets/images/knife-plenus-2.webp' }
    ],
    sizes: ['3-Piece'],
    gallery: [
      'assets/images/knife-plenus-2.webp',
      'assets/images/knives-polywood.webp'
    ],
    desc: 'Compact everyday trio featuring serrated tomato knife, utility knife, and precision paring blade for effortless peeling and slicing.',
    spec: '3-Piece • Everyday',
    badge: 'Compact',
    image: 'assets/images/knife-plenus-2.webp',
    studio: false,
    warranty: '5-year blade and handle warranty.',
    care: 'Dishwasher safe; avoid abrasive scouring pads.',
    specs: {
      Includes: 'Serrated, Utility & Paring',
      Edge: 'Precision Stamped Stainless',
      Handle: 'Ergonomic Matte Black',
      Weight: 'Ultra-Light Maneuverability'
    }
  },
  {
    id: 'knife-ecom-steak',
    category: 'daily',
    kseries: 'daily',
    series: 'Dynamic Multipurpose',
    shortTitle: 'Dynamic Steak Blade',
    title: 'Dynamic 5" Serrated Steak & Utility Knife',
    price: 790,
    variantLabel: 'Handle',
    variants: [
      { label: 'Natural Hardwood', color: '#a87d54', image: 'assets/images/knife-ecom-set.webp' }
    ],
    sizes: ['5" Single', '4-Pc Table'],
    gallery: [
      'assets/images/knife-ecom-set.webp',
      'assets/images/knife-pro-22330.webp'
    ],
    desc: 'Retail blister-packed multipurpose serrated wood-handle knife engineered for crisp table slicing and everyday prep.',
    spec: '5" Serrated • Single Pack',
    badge: 'Retail Pack',
    image: 'assets/images/knife-ecom-set.webp',
    studio: true,
    warranty: '3-year residential warranty.',
    care: 'Hand wash recommended.',
    specs: {
      Blade: '5" Micro-Serrated Stainless',
      Handle: 'Natural Riveted Wood',
      Pack: 'Retail Hang-Card Ready',
      Use: 'Steak, Grill & Table'
    }
  },

  // ================= CARVING & TABLE SETS =================
  {
    id: 'knife-churrasco-board',
    category: 'table',
    kseries: 'table',
    series: 'Churrasco & Carving',
    shortTitle: 'Churrasco Carving Set',
    title: 'Hardwood Carving, Bread & Steak Set',
    price: 5890,
    variantLabel: 'Wood',
    variants: [
      { label: 'Aged Teak', color: '#9c6e49', image: 'assets/images/knives-century.webp' },
      { label: 'Naturholz Ash', color: '#b88e65', image: 'assets/images/knife-pro-naturholz.webp' }
    ],
    sizes: ['4-Piece', '6-Piece'],
    gallery: [
      'assets/images/knives-century.webp',
      'assets/images/knife-pro-naturholz.webp',
      'assets/images/knife-pro-22901.webp'
    ],
    desc: 'Heavy carving knife, serrated bread slicer, paring blade, and steak knife crafted for roast carving and table service.',
    spec: '4-Piece • Carving',
    badge: 'Carving',
    image: 'assets/images/knives-century.webp',
    studio: false,
    warranty: '5-year warranty on stainless blades and riveted hardwood handles.',
    care: 'Rinse gently after carving and dry promptly with a soft cloth.',
    specs: {
      Blades: 'High-Carbon Stainless Steel',
      Handles: 'Treated Hardwood',
      IdealFor: 'Roasts, Steaks & Artisan Bread',
      Origin: 'Global Export Line'
    }
  },
  {
    id: 'knife-pro-naturholz',
    category: 'table',
    kseries: 'table',
    series: 'Naturholz Selection',
    shortTitle: 'Naturholz Carving Suite',
    title: 'Naturholz 4-Piece Roast & Carving Set',
    price: 5490,
    variantLabel: 'Wood',
    variants: [
      { label: 'Natural Ash Wood', color: '#c4a47c', image: 'assets/images/knife-pro-naturholz.webp' }
    ],
    sizes: ['4-Piece'],
    gallery: [
      'assets/images/knife-pro-naturholz.webp',
      'assets/images/knives-century.webp'
    ],
    desc: 'Satin stainless steel carving, bread, paring, and serrated steak blades with sustainably sourced natural hardwood handles.',
    spec: '4-Piece • Naturholz',
    badge: 'Export Hit',
    image: 'assets/images/knife-pro-naturholz.webp',
    studio: false,
    warranty: '5-year residential and hospitality warranty.',
    care: 'Hand wash and dry immediately after use.',
    specs: {
      Series: 'Naturholz Edition',
      Includes: 'Carving, Bread, Utility, Paring',
      Finish: 'Satin Brushed Blade',
      Handle: 'Natural Light Wood'
    }
  },
  {
    id: 'knife-carving-duo',
    category: 'table',
    kseries: 'table',
    series: 'Churrasco Carving',
    shortTitle: 'Acacia Carving Suite',
    title: '4-Piece Roast Carving & Steak Suite',
    price: 4290,
    variantLabel: 'Handle',
    variants: [
      { label: 'Natural Beechwood', color: '#a5764c', image: 'assets/images/knife-pro-22901.webp' }
    ],
    sizes: ['4-Piece'],
    gallery: [
      'assets/images/knife-pro-22901.webp',
      'assets/images/knife-pro-22399-003.webp'
    ],
    desc: 'Two-prong carving fork paired with wide roast slicer and matching steak knives for elevated tableside carving.',
    spec: 'Fork + Slicer + 2 Knives',
    badge: 'Host Set',
    image: 'assets/images/knife-pro-22901.webp',
    studio: false,
    warranty: '5-year structural guarantee.',
    care: 'Hand wash and towel dry.',
    specs: {
      Includes: 'Carving Fork, Roast Knife & 2 Steak Knives',
      Steel: 'Taper-Ground Stainless Steel',
      Handles: 'Dual-Riveted Natural Wood',
      Use: 'Roasts, Brisket & Table Carving'
    }
  },
  {
    id: 'knife-carving-fork',
    category: 'table',
    kseries: 'table',
    series: 'Churrasco Carving',
    shortTitle: 'Stainless Carving Fork',
    title: 'Two-Prong Hardwood Carving Fork',
    price: 1290,
    variantLabel: 'Handle',
    variants: [
      { label: 'Natural Hardwood', color: '#a5764c', image: 'assets/images/knife-pro-22399-003.webp' }
    ],
    sizes: ['30 cm'],
    gallery: [
      'assets/images/knife-pro-22399-003.webp',
      'assets/images/knife-pro-22901.webp'
    ],
    desc: 'Rigid two-tine stainless steel carving fork with contoured wood handle for steady roast holding and grill plating.',
    spec: '30 cm • Hardwood',
    badge: 'BBQ & Roast',
    image: 'assets/images/knife-pro-22399-003.webp',
    studio: false,
    warranty: '5-year structural guarantee.',
    care: 'Hand wash and towel dry.',
    specs: {
      Tines: 'Heavy-Gauge Stainless Steel',
      Handle: 'Triple-Riveted Hardwood',
      Length: '30 cm Full Reach',
      Use: 'Roasts, Steaks & Grill'
    }
  },
  {
    id: 'knife-steak-plate',
    category: 'table',
    kseries: 'table',
    series: 'Tableware Cutlery',
    shortTitle: 'Serrated Table Steak Knife',
    title: 'Artisanal Wood-Handle Steak Knife',
    price: 990,
    variantLabel: 'Handle',
    variants: [
      { label: 'Natural Hardwood', color: '#b48a62', image: 'assets/images/knife-pro-22330.webp' }
    ],
    sizes: ['Single 5"', '4-Pc Set', '6-Pc Set'],
    gallery: [
      'assets/images/knife-pro-22330.webp',
      'assets/images/knife-pro-22399-018.webp'
    ],
    desc: 'Micro-serrated stainless table blade with warm riveted wood grip crafted for steakhouse dining and refined home entertaining.',
    spec: '5" Serrated • Tableware',
    badge: 'Steakhouse',
    image: 'assets/images/knife-pro-22330.webp',
    studio: false,
    warranty: '5-year tableware finish warranty.',
    care: 'Hand wash gently and dry immediately.',
    specs: {
      Blade: '5" Micro-Serrated Stainless',
      Handle: 'Natural Wood + Twin Rivets',
      Grade: 'Fine Dining & Home Table',
      Care: 'Easy Wipe & Dry'
    }
  },
  {
    id: 'knife-table-cutlery',
    category: 'table',
    kseries: 'table',
    series: 'Tableware Cutlery',
    shortTitle: 'Wood Table Cutlery Set',
    title: '4-Piece Wood-Handle Dining Cutlery',
    price: 2490,
    variantLabel: 'Handle',
    variants: [
      { label: 'Natural Beechwood', color: '#b48a62', image: 'assets/images/knife-pro-22399-018.webp' }
    ],
    sizes: ['4-Pc Setting', '16-Pc Host'],
    gallery: [
      'assets/images/knife-pro-22399-018.webp',
      'assets/images/knife-pro-7100.webp',
      'assets/images/knife-pro-montagem.webp'
    ],
    desc: 'Matching serrated table knife, dinner fork, soup spoon, and dessert spoon with warm riveted wood handles.',
    spec: 'Knife, Fork & 2 Spoons',
    badge: 'Tableware',
    image: 'assets/images/knife-pro-22399-018.webp',
    studio: false,
    warranty: '5-year tableware finish warranty.',
    care: 'Hand wash gently and dry immediately to keep wood luster rich.',
    specs: {
      Set: 'Dinner Knife, Fork, Spoon, Teaspoon',
      Steel: 'Mirror-Polished Stainless',
      Handle: 'Natural Wood + Twin Rivets',
      Style: 'Casual & Artisanal Dining'
    }
  },
  {
    id: 'knife-linen-cutlery',
    category: 'table',
    kseries: 'table',
    series: 'Tableware Cutlery',
    shortTitle: 'Tableware Linen Setting',
    title: 'Linen Service Knife & Cutlery Suite',
    price: 2690,
    variantLabel: 'Finish',
    variants: [
      { label: 'Natural Hardwood', color: '#b48a62', image: 'assets/images/knife-pro-7100.webp' }
    ],
    sizes: ['4-Piece', '12-Piece'],
    gallery: [
      'assets/images/knife-pro-7100.webp',
      'assets/images/knife-pro-22399-018.webp'
    ],
    desc: 'Coordinated serrated steak knife, dinner fork, tablespoon, and teaspoon designed for boutique hospitality and modern dining tables.',
    spec: '4-Pc Hospitality Set',
    badge: 'Hospitality',
    image: 'assets/images/knife-pro-7100.webp',
    studio: false,
    warranty: '5-year commercial and home dining warranty.',
    care: 'Hand wash and towel dry promptly.',
    specs: {
      Grade: 'Boutique Hospitality & Home',
      Steel: 'Tempered Stainless Steel',
      Handles: 'Riveted Natural Hardwood',
      Finish: 'Mirror Polish'
    }
  },
  {
    id: 'knife-botanical-table',
    category: 'table',
    kseries: 'table',
    series: 'Tableware Cutlery',
    shortTitle: 'Botanical Steak Setting',
    title: 'Botanical Dining & Steak Set',
    price: 2890,
    variantLabel: 'Finish',
    variants: [
      { label: 'Wood & Mirror Steel', color: '#b48a62', image: 'assets/images/knife-pro-montagem.webp' }
    ],
    sizes: ['4-Piece', '8-Piece'],
    gallery: [
      'assets/images/knife-pro-montagem.webp',
      'assets/images/knife-pro-22399-018.webp'
    ],
    desc: 'Serrated wood-handle steak knives and matching tableware paired for indoor dining, patio entertaining, and boutique hospitality.',
    spec: 'Dining & Hospitality Set',
    badge: 'Patio & Table',
    image: 'assets/images/knife-pro-montagem.webp',
    studio: false,
    warranty: '5-year dining service guarantee.',
    care: 'Hand wash after dining and wipe dry.',
    specs: {
      Grade: 'Home & Restaurant Table',
      Handles: 'Natural Wood Riveted',
      Blades: 'Stay-Sharp Serrated Steel',
      Pairing: 'Ideal for Porcelain & Wood Boards'
    }
  }
];

// Shared Cart / Quote Store across index.html and product.html
window.NofentraCart = {
  KEY: 'nofentra_cart_v4',
  get() {
    try {
      const byId = new Map(window.PRODUCTS.map((p) => [p.id, p]));
      const raw = localStorage.getItem(this.KEY);
      if (raw) {
        return JSON.parse(raw)
          .filter((item) => byId.has(item.id))
          .map((item) => ({ ...item, price: byId.get(item.id).price || 0 }));
      }
      const legacy = JSON.parse(localStorage.getItem('nofentra_cart_v3') || '[]');
      if (Array.isArray(legacy) && legacy.length) {
        const migrated = legacy
          .filter((item) => byId.has(item.id))
          .map((item) => ({ ...item, price: byId.get(item.id).price || 0 }));
        this.save(migrated);
        return migrated;
      }
      return [];
    } catch {
      return [];
    }
  },
  save(items) {
    localStorage.setItem(this.KEY, JSON.stringify(items));
    localStorage.setItem('nofentra_quote_ids', JSON.stringify([...new Set(items.map((i) => i.id))]));
  },
  add({ product, variant = '', size = '' }) {
    const items = this.get();
    const key = `${product.id}::${variant}::${size}`;
    const existing = items.find((i) => i.key === key);
    if (existing) {
      existing.qty += 1;
    } else {
      const variantImg = product.variants?.find((v) => v.label === variant)?.image;
      items.push({
        key,
        id: product.id,
        title: product.shortTitle || product.title,
        series: product.series,
        image: variantImg || product.image,
        variant,
        size,
        price: product.price || 0,
        qty: 1
      });
    }
    this.save(items);
    return items;
  },
  remove(key) {
    const items = this.get().filter((i) => i.key !== key);
    this.save(items);
    return items;
  },
  updateQty(key, delta) {
    const items = this.get()
      .map((i) => (i.key === key ? { ...i, qty: (i.qty || 1) + delta } : i))
      .filter((i) => (i.qty || 0) > 0);
    this.save(items);
    return items;
  },
  clear() {
    this.save([]);
    return [];
  },
  count() {
    return this.get().reduce((sum, i) => sum + (i.qty || 1), 0);
  }
};
