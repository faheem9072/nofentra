// Editable Product Detail Page configuration (texts under Add to Cart & guides)
window.PDP_CONFIG = {
  brandName: 'nofentra',
  deliveryNote: 'Crafted for daily mastery. Ships insured worldwide in 3–5 business days.',
  consultationText: 'Book a private consultation',
  consultationUrl: 'https://wa.me/910000000000?text=Hello%20Nofentra%20Team%2C%20I%20would%20like%20to%20book%20a%20private%20product%20consultation.',
  selectSizePrompt: 'Please select a size',
  sizeGuideTitle: 'Size & Capacity Guide',
  sizeGuideRows: [
    { size: '16 cm – 18 cm', ideal: '1–2 servings • Sauces, chai, reductions, daily prep' },
    { size: '20 cm – 24 cm', ideal: '2–4 servings • Everyday sautéing, curries, single skillets' },
    { size: '26 cm – 30 cm', ideal: '4–6+ servings • Family biryanis, dosas, grilling & hosting' },
    { size: '6" – 8" Blades', ideal: 'Precision chef chopping, slicing, bread & meat carving' }
  ],
  shippingPolicy:
    'Dispatched in protective archival packaging within 2 business days. Insured international courier delivery arrives in 3–5 business days across North America, Europe, Middle East, and Asia-Pacific. Unused items in original packaging may be returned within 30 days.'
};

window.PRODUCTS = [
  // ================= KNIVES & CUTLERY =================
  {
    id: 'knife-century-block',
    category: 'cutlery',
    kseries: 'century',
    series: 'Century Forged Series',
    shortTitle: 'Century Chef Block',
    title: 'Century 8" Chef Knife & Block Set',
    price: 340,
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
    category: 'cutlery',
    kseries: 'century',
    series: 'Century Forged Series',
    shortTitle: 'Century Five-Blade Suite',
    title: 'Century Chef, Cleaver & Slicer Suite',
    price: 490,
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
    category: 'cutlery',
    kseries: 'century',
    series: 'Chef Blades Collection',
    shortTitle: 'Artisan Chef Collection',
    title: 'Chef & Utility Handle Comparison Set',
    price: 260,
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
    desc: 'Five signature handle finishes — Century forged, Polywood walnut, rosewood, and textured grip polymer — all honed to razor sharpness.',
    spec: '5 Handle Series • Stainless',
    badge: 'Best Seller',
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
  {
    id: 'knife-tradicional-wood',
    category: 'cutlery',
    kseries: 'wood',
    series: 'Tradicional Hardwood',
    shortTitle: 'Tradicional Wood Set',
    title: 'Tradicional 6-Piece Natural Wood Set',
    price: 175,
    variantLabel: 'Wood',
    variants: [
      { label: 'Natural Walnut', color: '#7a5436', image: 'assets/images/knife-ultracorte.webp' },
      { label: 'Crimson Wood', color: '#8b2f29', image: 'assets/images/knife-tradicional.webp' }
    ],
    sizes: ['4-Piece', '6-Piece'],
    gallery: [
      'assets/images/knife-ultracorte.webp',
      'assets/images/knife-tradicional.webp',
      'assets/images/knife-pro-7100.webp'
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
    category: 'cutlery',
    kseries: 'wood',
    series: 'Polywood Treated Wood',
    shortTitle: 'Polywood Crimson Set',
    title: 'Polywood Red-Wood 6-Piece Kitchen Set',
    price: 210,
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
    desc: 'High-temperature cured red Polywood handles engineered to resist moisture and dishwasher heat, paired with heavy cleaver & chef blades.',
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
    id: 'knife-churrasco-board',
    category: 'cutlery',
    kseries: 'wood',
    series: 'Churrasco & Carving',
    shortTitle: 'Churrasco Carving Set',
    title: 'Hardwood Carving, Bread & Steak Set',
    price: 160,
    variantLabel: 'Wood',
    variants: [
      { label: 'Aged Teak', color: '#9c6e49', image: 'assets/images/knives-century.webp' }
    ],
    sizes: ['4-Piece', '6-Piece'],
    gallery: [
      'assets/images/knives-century.webp',
      'assets/images/knife-pro-22399-018.webp',
      'assets/images/knife-pro-22330.webp'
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
    id: 'knife-pro-dynamic-slicer',
    category: 'cutlery',
    kseries: 'wood',
    series: 'Dynamic Wood Line',
    shortTitle: 'Dynamic Slicing Knife',
    title: '8" Dynamic Wood Slicing Knife',
    price: 68,
    variantLabel: 'Handle',
    variants: [
      { label: 'Natural Beechwood', color: '#a57952', image: 'assets/images/knife-pro-8631.webp' }
    ],
    sizes: ['7"', '8"', '10"'],
    gallery: [
      'assets/images/knife-pro-8631.webp',
      'assets/images/knife-pro-montagem.webp'
    ],
    desc: 'Wide belly stainless slicing blade with ergonomic riveted wood handle for effortless vegetable, meat, and herb prep.',
    spec: '8" Blade • Hardwood',
    badge: 'Prep Pro',
    image: 'assets/images/knife-pro-8631.webp',
    studio: false,
    warranty: '5-year manufacturing guarantee on blade edge and triple-rivet assembly.',
    care: 'Wash by hand with gentle detergent and avoid soaking wood handles.',
    specs: {
      Length: '8 inch (20 cm) Blade',
      Edge: 'Plain Taper-Ground Edge',
      Handle: 'Contoured Natural Wood',
      Rivets: '3 Aluminum Rivets'
    }
  },
  {
    id: 'knife-pro-chef-single',
    category: 'cutlery',
    kseries: 'wood',
    series: 'Dynamic Wood Line',
    shortTitle: 'Dynamic Chef Knife',
    title: '8" Classic Wood Chef Knife',
    price: 72,
    variantLabel: 'Handle',
    variants: [
      { label: 'Natural Beechwood', color: '#a57952', image: 'assets/images/knife-pro-montagem.webp' }
    ],
    sizes: ['6"', '8"'],
    gallery: [
      'assets/images/knife-pro-montagem.webp',
      'assets/images/knife-pro-8631.webp'
    ],
    desc: 'Balanced chef blade with deep knuckle clearance and natural wood grip for daily chopping and fine mincing.',
    spec: '8" Chef • Taper Ground',
    badge: 'Essential',
    image: 'assets/images/knife-pro-montagem.webp',
    studio: false,
    warranty: '5-year craftsmanship warranty.',
    care: 'Hand wash and dry immediately; hone periodically for smooth prep.',
    specs: {
      Length: '8 inch (20 cm)',
      Steel: 'Tempered Stainless Steel',
      Handle: 'Natural Wood + Brass/Alu Rivets',
      Weight: 'Balanced Featherweight Feel'
    }
  },
  {
    id: 'knife-pro-4pc-prep',
    category: 'cutlery',
    kseries: 'wood',
    series: 'Dynamic Wood Line',
    shortTitle: 'Dynamic Prep Quartet',
    title: '4-Piece Dynamic Wood Prep Knives',
    price: 125,
    variantLabel: 'Wood',
    variants: [
      { label: 'Beechwood', color: '#b0865d', image: 'assets/images/knife-pro-7100.webp' },
      { label: 'Light Naturholz', color: '#c4a47c', image: 'assets/images/knife-pro-naturholz.webp' }
    ],
    sizes: ['4-Piece'],
    gallery: [
      'assets/images/knife-pro-7100.webp',
      'assets/images/knife-pro-naturholz.webp'
    ],
    desc: 'Bread knife, chef knife, serrated tomato/utility knife, and vegetable paring knife — every daily kitchen cut covered.',
    spec: '4-Piece Kitchen Set',
    badge: 'Daily Set',
    image: 'assets/images/knife-pro-7100.webp',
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
  {
    id: 'knife-pro-naturholz',
    category: 'cutlery',
    kseries: 'wood',
    series: 'Naturholz Selection',
    shortTitle: 'Naturholz Four-Piece',
    title: 'Naturholz 4-Piece Chef & Utility Set',
    price: 135,
    variantLabel: 'Wood',
    variants: [
      { label: 'Pale Ash Wood', color: '#c4a47c', image: 'assets/images/knife-pro-naturholz.webp' }
    ],
    sizes: ['4-Piece'],
    gallery: [
      'assets/images/knife-pro-naturholz.webp',
      'assets/images/knife-pro-7100.webp'
    ],
    desc: 'Clean satin stainless steel bread, chef, paring, and serrated utility blades with pale sustainably sourced wood handles.',
    spec: '4-Piece • Naturholz',
    badge: 'Export Hit',
    image: 'assets/images/knife-pro-naturholz.webp',
    studio: false,
    warranty: '5-year residential and hospitality warranty.',
    care: 'Hand wash and dry immediately after use.',
    specs: {
      Series: 'Naturholz Edition',
      Includes: 'Bread, Chef, Utility, Paring',
      Finish: 'Satin Brushed Blade',
      Handle: 'Natural Light Wood'
    }
  },
  {
    id: 'knife-plenus-full',
    category: 'cutlery',
    kseries: 'daily',
    series: 'Plenus & Ultracorte',
    shortTitle: 'Plenus Seven-Piece',
    title: 'Plenus 7-Piece Cleaver & Prep Collection',
    price: 145,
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
    category: 'cutlery',
    kseries: 'daily',
    series: 'Plenus Everyday',
    shortTitle: 'Plenus Fruit Trio',
    title: 'Plenus 3-Piece Fruit & Tomato Trio',
    price: 58,
    variantLabel: 'Grip',
    variants: [
      { label: 'Matte Onyx', color: '#22242a', image: 'assets/images/knife-plenus-2.webp' }
    ],
    sizes: ['3-Piece'],
    gallery: [
      'assets/images/knife-plenus-2.webp',
      'assets/images/knives-polywood.webp'
    ],
    desc: 'Compact everyday trio featuring tomato/serrated knife, utility knife, and precision paring blade for effortless peeling and slicing.',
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
    category: 'cutlery',
    kseries: 'daily',
    series: 'Dynamic Multipurpose',
    shortTitle: 'Dynamic Steak Blade',
    title: 'Dynamic Serrated Steak & Utility Knife',
    price: 28,
    variantLabel: 'Handle',
    variants: [
      { label: 'Natural Hardwood', color: '#a87d54', image: 'assets/images/knife-ecom-set.webp' }
    ],
    sizes: ['5" Single', '4-Pc Table'],
    gallery: [
      'assets/images/knife-ecom-set.webp',
      'assets/images/knife-pro-22901.webp'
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
      Pack: 'ECOM Hang-Card Ready',
      Use: 'Steak, Grill & Table'
    }
  },
  {
    id: 'knife-carving-fork',
    category: 'cutlery',
    kseries: 'table',
    series: 'Churrasco Carving',
    shortTitle: 'Churrasco Carving Fork',
    title: 'Stainless Two-Prong Carving Fork',
    price: 48,
    variantLabel: 'Handle',
    variants: [
      { label: 'Natural Hardwood', color: '#a5764c', image: 'assets/images/knife-pro-22330.webp' }
    ],
    sizes: ['30 cm'],
    gallery: [
      'assets/images/knife-pro-22330.webp',
      'assets/images/knife-pro-22399-018.webp'
    ],
    desc: 'Rigid two-tine stainless steel carving fork with long wood handle for steady roast holding and BBQ serving.',
    spec: 'Carving Fork • Wood',
    badge: 'BBQ & Roast',
    image: 'assets/images/knife-pro-22330.webp',
    studio: false,
    warranty: '5-year structural guarantee.',
    care: 'Hand wash and towel dry.',
    specs: {
      Tines: 'Heavy-Gauge Stainless Steel',
      Handle: 'Dual-Riveted Wood',
      Length: 'Full Carving Reach',
      Use: 'Roasts, Brisket & Grill'
    }
  },
  {
    id: 'knife-carving-4pc',
    category: 'cutlery',
    kseries: 'table',
    series: 'Dynamic Carving Suite',
    shortTitle: 'Roast Carving Suite',
    title: '4-Piece Roast Carving & Steak Set',
    price: 115,
    variantLabel: 'Handle',
    variants: [
      { label: 'Aged Hardwood', color: '#a5764c', image: 'assets/images/knife-pro-22399-018.webp' }
    ],
    sizes: ['4-Piece'],
    gallery: [
      'assets/images/knife-pro-22399-018.webp',
      'assets/images/knife-pro-22330.webp'
    ],
    desc: 'Carving fork, chef carving knife, paring knife, and serrated steak blade designed for complete tableside carving.',
    spec: '4-Piece Carving Set',
    badge: 'Host Set',
    image: 'assets/images/knife-pro-22399-018.webp',
    studio: false,
    warranty: '5-year structural and blade warranty.',
    care: 'Hand wash with warm soapy water and dry promptly.',
    specs: {
      Includes: 'Carving Fork, Knife, Paring, Steak',
      Material: 'Stainless Steel + Wood',
      Occasion: 'Dinner & BBQ Hosting',
      Care: 'Easy Wipe & Dry'
    }
  },
  {
    id: 'knife-table-cutlery',
    category: 'cutlery',
    kseries: 'table',
    series: 'Tableware Cutlery',
    shortTitle: 'Artisanal Table Cutlery',
    title: '4-Piece Wood-Handle Dining Cutlery',
    price: 84,
    variantLabel: 'Handle',
    variants: [
      { label: 'Natural Beechwood', color: '#b48a62', image: 'assets/images/knife-pro-22901.webp' }
    ],
    sizes: ['4-Pc Setting', '16-Pc Host'],
    gallery: [
      'assets/images/knife-pro-22901.webp',
      'assets/images/knife-pro-dynamic-1.webp'
    ],
    desc: 'Matching serrated table knife, dinner fork, soup spoon, and dessert spoon with warm riveted wood handles.',
    spec: 'Knife, Fork & 2 Spoons',
    badge: 'Tableware',
    image: 'assets/images/knife-pro-22901.webp',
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
    id: 'knife-table-setting',
    category: 'cutlery',
    kseries: 'table',
    series: 'Tableware Cutlery',
    shortTitle: 'Botanical Steak Setting',
    title: 'Botanical Dining & Steak Set',
    price: 96,
    variantLabel: 'Finish',
    variants: [
      { label: 'Wood & Mirror Steel', color: '#b48a62', image: 'assets/images/knife-pro-dynamic-1.webp' }
    ],
    sizes: ['4-Piece', '8-Piece'],
    gallery: [
      'assets/images/knife-pro-dynamic-1.webp',
      'assets/images/knife-pro-22901.webp'
    ],
    desc: 'Serrated wood-handle steak knives and forks paired for indoor dining, patio entertaining, and boutique hospitality.',
    spec: 'Dining & Hospitality Set',
    badge: 'Hospitality',
    image: 'assets/images/knife-pro-dynamic-1.webp',
    studio: false,
    warranty: '5-year dining service guarantee.',
    care: 'Hand wash after dining and wipe dry.',
    specs: {
      Grade: 'Home & Restaurant Table',
      Handles: 'Natural Wood Riveted',
      Blades: 'Stay-Sharp Serrated Steel',
      Pairing: 'Ideal for Porcelain & Wood Boards'
    }
  },

  // ================= TRI-PLY STAINLESS STEEL (AEION+) =================
  {
    id: 'aeion-saucepan',
    category: 'steel',
    series: 'Aeion+ Tri-Ply',
    shortTitle: 'Mirror Saucepan',
    title: 'Mirror Saucepan with Lid',
    price: 118,
    variantLabel: 'Metal',
    variants: [
      { label: 'Mirror Tri-Ply Steel', color: '#cfd4dc', image: 'assets/images/aeion-saucepan-16.webp' }
    ],
    sizes: ['16 cm', '18 cm', '20 cm'],
    gallery: [
      'assets/images/aeion-saucepan-16.webp',
      'assets/images/aeion-casserole.webp',
      'assets/images/aeion-lifestyle.webp'
    ],
    desc: 'Heavy-gauge tri-ply stainless steel saucepan with mirror finish, stay-cool handle, and precision pouring rim.',
    spec: '16–20 cm • Tri-Ply Steel',
    badge: 'Bestseller',
    image: 'assets/images/hero-steel.webp',
    studio: true,
    warranty: '10-year tri-ply structural warranty covering delamination, warping, and riveted handle welds.',
    care: 'Dishwasher safe. For mirror shine, wash with warm soapy water and polish dry with microfiber.',
    specs: {
      Material: 'Tri-Ply 18/10 Stainless Steel',
      Compatibility: 'Induction, Gas, Electric, Oven',
      Sizes: '16 cm / 18 cm / 20 cm',
      Finish: 'High-Gloss Mirror Steel'
    }
  },
  {
    id: 'aeion-saucepan-16',
    category: 'steel',
    series: 'Aeion+ Tri-Ply',
    shortTitle: 'Milk & Tea Saucepan',
    title: '16 cm Tri-Ply Milk & Tea Saucepan',
    price: 94,
    variantLabel: 'Metal',
    variants: [
      { label: 'Mirror Tri-Ply Steel', color: '#cfd4dc', image: 'assets/images/aeion-saucepan-16.webp' }
    ],
    sizes: ['14 cm', '16 cm', '18 cm'],
    gallery: [
      'assets/images/aeion-saucepan-16.webp',
      'assets/images/aeion-lifestyle.webp'
    ],
    desc: 'Precision graduated 16 cm stainless steel saucepan with riveted cast handle and fitted flat mirror lid.',
    spec: '16 cm • 2.0 L Scale',
    badge: 'Tri-Ply',
    image: 'assets/images/aeion-saucepan-16.webp',
    studio: true,
    warranty: '10-year tri-ply cladding warranty.',
    care: 'Dishwasher safe; remove heat tint easily with a drop of white vinegar.',
    specs: {
      Diameter: '16 cm (2.0 L Max)',
      Material: '3-Layer Bonded Stainless',
      Scale: 'Internal Litre & Quart Marks',
      Compatibility: 'All Cooktops + Induction'
    }
  },
  {
    id: 'aeion-casserole',
    category: 'steel',
    series: 'Aeion+ Tri-Ply',
    shortTitle: 'Tri-Ply Casserole',
    title: 'Tri-Ply Casserole with Lid',
    price: 168,
    variantLabel: 'Metal',
    variants: [
      { label: 'Mirror Tri-Ply Steel', color: '#cfd4dc', image: 'assets/images/aeion-casserole.webp' }
    ],
    sizes: ['20 cm', '24 cm', '30 cm'],
    gallery: [
      'assets/images/aeion-casserole.webp',
      'assets/images/aeion-lifestyle.webp'
    ],
    desc: 'Deep Dutch-style stainless steel casserole featuring internal laser-etched measurement markings and twin loop handles.',
    spec: '20–30 cm • Laser Scale',
    badge: 'Tri-Ply',
    image: 'assets/images/aeion-casserole.webp',
    studio: true,
    warranty: '10-year tri-ply warranty for induction and oven use.',
    care: 'Dishwasher safe and oven safe up to 260°C.',
    specs: {
      Material: '3-Layer Bonded Stainless Steel',
      Compatibility: 'All Cooktops + Induction',
      Sizes: '20 cm / 24 cm / 30 cm',
      Detail: 'Internal Litre & Quart Scale'
    }
  },
  {
    id: 'aeion-kadai',
    category: 'steel',
    series: 'Aeion+ Tri-Ply',
    shortTitle: 'Deep Tri-Ply Kadai',
    title: 'Deep Tri-Ply Kadai',
    price: 152,
    variantLabel: 'Metal',
    variants: [
      { label: 'Mirror Tri-Ply Steel', color: '#cfd4dc', image: 'assets/images/aeion-kadai.webp' }
    ],
    sizes: ['20 cm', '24 cm', '26 cm', '30 cm'],
    gallery: [
      'assets/images/aeion-kadai.webp',
      'assets/images/aeion-lifestyle.webp'
    ],
    desc: 'Even-heating curved kadai ideal for biryanis, curries, and deep frying with riveted dual handles and fitted steel lid.',
    spec: '20–30 cm • Heavy Rivets',
    badge: 'Chef Pick',
    image: 'assets/images/aeion-kadai.webp',
    studio: true,
    warranty: '10-year warranty against warping or base separation.',
    care: 'Soak briefly after rich sauces; dishwasher safe.',
    specs: {
      Material: 'Tri-Ply Clad Stainless Steel',
      Compatibility: 'Induction, Gas & Ceramic',
      Sizes: '20 cm / 24 cm / 26 cm / 30 cm',
      Finish: 'Mirror Exterior / Satin Interior'
    }
  },
  {
    id: 'aeion-frypan',
    category: 'steel',
    series: 'Aeion+ Tri-Ply',
    shortTitle: 'Tri-Ply Fry Pan',
    title: 'Tri-Ply Fry Pan with Lid',
    price: 132,
    variantLabel: 'Metal',
    variants: [
      { label: 'Mirror Tri-Ply Steel', color: '#cfd4dc', image: 'assets/images/aeion-frypan.webp' }
    ],
    sizes: ['20 cm', '24 cm', '26 cm'],
    gallery: [
      'assets/images/aeion-frypan.webp',
      'assets/images/aeion-deep-saute.webp'
    ],
    desc: 'Responsive tri-ply skillet engineered for golden searing and sautéing, paired with a contoured stainless lid.',
    spec: '20–26 cm • Mirror Steel',
    badge: 'Pro',
    image: 'assets/images/aeion-frypan.webp',
    studio: true,
    warranty: '10-year structural warranty.',
    care: 'Preheat gently over medium heat before adding oil for natural stainless release.',
    specs: {
      Material: 'Tri-Ply Stainless Steel',
      Compatibility: 'Induction & Open Flame',
      Sizes: '20 cm / 24 cm / 26 cm',
      Handle: 'Ergonomic Cast Steel'
    }
  },
  {
    id: 'aeion-saute',
    category: 'steel',
    series: 'Aeion+ Tri-Ply',
    shortTitle: 'Deep Sauté Pan',
    title: 'Deep Sauté Pan',
    price: 148,
    variantLabel: 'Metal',
    variants: [
      { label: 'Mirror Tri-Ply Steel', color: '#cfd4dc', image: 'assets/images/aeion-deep-saute.webp' }
    ],
    sizes: ['24 cm'],
    gallery: [
      'assets/images/aeion-deep-saute.webp',
      'assets/images/aeion-frypan.webp'
    ],
    desc: 'Tall straight walls prevent splatter during reduction and braising, with internal volume graduations.',
    spec: '24 cm • 2.8 L',
    badge: 'Tri-Ply',
    image: 'assets/images/aeion-deep-saute.webp',
    studio: true,
    warranty: '10-year tri-ply warranty.',
    care: 'Dishwasher safe; dry immediately to avoid water spots.',
    specs: {
      Material: 'Tri-Ply Clad Steel',
      Capacity: '2.8 Litres (24 cm)',
      Compatibility: 'All Heat Sources',
      Care: 'Dishwasher Safe'
    }
  },
  {
    id: 'aeion-tope',
    category: 'steel',
    series: 'Aeion+ Tri-Ply',
    shortTitle: 'Tri-Ply Tope Set',
    title: 'Tri-Ply Tope / Patila Set',
    price: 140,
    variantLabel: 'Metal',
    variants: [
      { label: 'Mirror Tri-Ply Steel', color: '#cfd4dc', image: 'assets/images/aeion-tope.webp' }
    ],
    sizes: ['16 cm', '20 cm', '24 cm', '28 cm'],
    gallery: [
      'assets/images/aeion-tope.webp',
      'assets/images/aeion-lifestyle.webp'
    ],
    desc: 'Rimless stackable stainless vessels with internal litre markings for boiling milk, simmering dals, and everyday prep.',
    spec: '16–28 cm • Stackable',
    badge: 'Essential',
    image: 'assets/images/aeion-tope.webp',
    studio: true,
    warranty: '10-year bonded steel warranty.',
    care: 'Dishwasher safe; nests cleanly with lid inverted.',
    specs: {
      Material: '18/10 Food-Grade Steel',
      Sizes: '16 / 18 / 20 / 24 / 28 cm',
      Lid: 'Flat Mirror SS Lid',
      Storage: 'Nesting Stack Design'
    }
  },
  {
    id: 'aeion-tadka',
    category: 'steel',
    series: 'Aeion+ Tri-Ply',
    shortTitle: 'Spice Tadka Pan',
    title: 'Tri-Ply Spice Tadka Pan',
    price: 46,
    variantLabel: 'Metal',
    variants: [
      { label: 'Mirror Tri-Ply Steel', color: '#cfd4dc', image: 'assets/images/aeion-tadka.webp' }
    ],
    sizes: ['10 cm'],
    gallery: [
      'assets/images/aeion-tadka.webp',
      'assets/images/aeion-lifestyle.webp'
    ],
    desc: 'Balanced 10 cm stainless steel tempering pan with upright looped handle for effortless spice blooming and ghee tadka.',
    spec: '10 cm • Tempering',
    badge: 'Indian Classic',
    image: 'assets/images/aeion-tadka.webp',
    studio: true,
    warranty: '10-year stainless steel warranty.',
    care: 'Dishwasher safe.',
    specs: {
      Diameter: '10 cm',
      Handle: 'Counter-Balanced Twin Wire Grip',
      Material: 'Tri-Ply Stainless Steel',
      Use: 'Spice Tempering & Butter Melting'
    }
  },
  {
    id: 'aeion-tasla',
    category: 'steel',
    series: 'Aeion+ Tri-Ply',
    shortTitle: 'Tri-Ply Tasla Bowl',
    title: 'Tri-Ply Tasla / Mixing Bowl with Lid',
    price: 112,
    variantLabel: 'Metal',
    variants: [
      { label: 'Mirror Tri-Ply Steel', color: '#cfd4dc', image: 'assets/images/aeion-tasla.webp' }
    ],
    sizes: ['22 cm', '24 cm', '26 cm', '28 cm'],
    gallery: [
      'assets/images/aeion-tasla.webp',
      'assets/images/aeion-lifestyle.webp'
    ],
    desc: 'Curved rimless tri-ply stainless bowl with internal measurement marks and flat lid for cooking, marinating, and serving.',
    spec: '22–28 cm • Multi-Use',
    badge: 'Versatile',
    image: 'assets/images/aeion-tasla.webp',
    studio: true,
    warranty: '10-year tri-ply warranty.',
    care: 'Dishwasher safe.',
    specs: {
      Sizes: '22 / 24 / 26 / 28 cm',
      Material: 'Tri-Ply Stainless Steel',
      Lid: 'Flush-Fit Steel Lid',
      Feature: 'Internal Volume Scale'
    }
  },

  // ================= NON-STICK, ALL-IN-ONE & CERAMIC =================
  {
    id: 'oneplus-sage-set',
    category: 'nonstick',
    series: 'All-in-One Plus Pan',
    shortTitle: 'All-in-One Plus Pan',
    title: 'All-in-One Plus Pan + Steamer (Sage)',
    price: 165,
    variantLabel: 'Colour',
    variants: [
      { label: 'Sage Green', color: '#697e6b', image: 'assets/images/oneplus-green.webp' },
      { label: 'Slate Blue', color: '#53687e', image: 'assets/images/oneplus-blue.webp' }
    ],
    sizes: ['26 cm', '28 cm'],
    gallery: [
      'assets/images/oneplus-green.webp',
      'assets/images/oneplus-blue.webp',
      'assets/images/oneplus-lifestyle.webp'
    ],
    desc: '8-in-1 deep sauté pan with ceramic non-stick interior, stainless steamer tray, fitted lid, and two beechwood spatulas.',
    spec: 'Steamer + 2 Spoons',
    badge: 'All-in-One',
    image: 'assets/images/oneplus-green.webp',
    studio: true,
    warranty: '3-year ceramic non-stick performance warranty against peeling or blistering.',
    care: 'Hand wash with soft sponge after pan cools. Use included wooden or silicone tools.',
    specs: {
      Includes: 'Deep Pan, Lid, SS Steamer, 2 Spoons',
      Functions: 'Sauté, Steam, Simmer, Fry & Braise',
      Finish: 'Sage Matte Ceramic',
      Compatibility: 'Induction, Gas & Oven Safe'
    }
  },
  {
    id: 'oneplus-blue-action',
    category: 'nonstick',
    series: 'All-in-One Plus Pan',
    shortTitle: 'Slate All-in-One Pan',
    title: 'All-in-One Plus Pan (Slate Blue)',
    price: 165,
    variantLabel: 'Colour',
    variants: [
      { label: 'Slate Blue', color: '#53687e', image: 'assets/images/oneplus-blue.webp' },
      { label: 'Sage Green', color: '#697e6b', image: 'assets/images/oneplus-green.webp' }
    ],
    sizes: ['26 cm', '28 cm'],
    gallery: [
      'assets/images/oneplus-blue.webp',
      'assets/images/oneplus-green.webp',
      'assets/images/oneplus-lifestyle.webp'
    ],
    desc: 'Generous cold-forged multi-pan with helper handle, dual pour spouts, and matching dome lid for family one-pot meals.',
    spec: 'Slate Blue • Multi-Pan',
    badge: 'Viral Hit',
    image: 'assets/images/oneplus-blue.webp',
    studio: false,
    warranty: '3-year ceramic coating and structural base warranty.',
    care: 'Clean gently with warm water and mild soap; avoid metal scouring pads.',
    specs: {
      Finish: 'Slate Blue Ceramic Exterior',
      Interior: 'Smooth PFOA-Free Ceramic',
      Spouts: 'Dual Drip-Free Pour Spouts',
      Handles: 'Long Stay-Cool + Helper Loop'
    }
  },
  {
    id: 'coldforged-set',
    category: 'nonstick',
    series: 'All-in-One & Ceramic',
    shortTitle: 'Sage Ceramic Suite',
    title: 'Sage All-in-One Ceramic Pan & Tools',
    price: 195,
    variantLabel: 'Colour',
    variants: [
      { label: 'Sage Matte', color: '#697e6b', image: 'assets/images/oneplus-green.webp' },
      { label: 'Slate Blue', color: '#53687e', image: 'assets/images/oneplus-blue.webp' }
    ],
    sizes: ['3-Piece', '5-Piece'],
    gallery: [
      'assets/images/oneplus-green.webp',
      'assets/images/oneplus-lifestyle.webp'
    ],
    desc: 'Deep ceramic non-stick multi-pan with stainless steamer tray, twin beechwood spatulas, and stay-cool comfort handle.',
    spec: 'Steamer + Wooden Tools',
    badge: 'Signature Set',
    image: 'assets/images/oneplus-green.webp',
    studio: true,
    warranty: '3-year ceramic release guarantee.',
    care: 'Hand wash recommended; condition interior periodically with a drop of neutral oil.',
    specs: {
      Collection: 'Cold-Forged Ceramic Series',
      Includes: 'Deep Multi-Pan, Lid, Steamer & Tools',
      Coating: 'PFOA-Free Ceramic Non-Stick',
      Handles: 'Soft-Touch Comfort Grip'
    }
  },
  {
    id: 'fusao-combo',
    category: 'nonstick',
    series: 'Fusao & Non-Stick',
    shortTitle: 'Fusao Curry & Tawa',
    title: 'Fusao Curry & Tawa Suite',
    price: 178,
    variantLabel: 'Finish',
    variants: [
      { label: 'Charcoal & Steel', color: '#31353d', image: 'assets/images/fusao-lifestyle.webp' }
    ],
    sizes: ['3-Piece'],
    gallery: [
      'assets/images/fusao-lifestyle.webp',
      'assets/images/chroma-lifestyle.webp'
    ],
    desc: 'Balanced everyday cookware pairing flat-heating tawa surfaces with deep stainless-rimmed casseroles for effortless release.',
    spec: 'Multi-Dish • Easy Clean',
    badge: 'Lifestyle',
    image: 'assets/images/fusao-lifestyle.webp',
    studio: false,
    warranty: '3-year non-stick coating and handle warranty.',
    care: 'Wipe with soft cloth or sponge after cooling.',
    specs: {
      Series: 'Fusao Hybrid & Non-Stick',
      UseCase: 'Rotis, Dosas, Curries & Rice',
      Compatibility: 'Gas & Induction Ready',
      Cleanup: 'Quick Wipe Release'
    }
  },
  {
    id: 'spectra-sage-collection',
    category: 'nonstick',
    series: 'Spectra Phase 2',
    shortTitle: 'Spectra Sage Suite',
    title: 'Spectra Sage Ceramic Full Collection',
    price: 360,
    variantLabel: 'Colour',
    variants: [
      { label: 'Sage Matte', color: '#6b8075', image: 'assets/images/spectra-range-2.webp' }
    ],
    sizes: ['5-Piece', '8-Piece'],
    gallery: [
      'assets/images/spectra-range-2.webp',
      'assets/images/spectra-lifestyle.webp',
      'assets/images/banner-aura.webp'
    ],
    desc: 'Coordinated sage-green ceramic range featuring saucepans, casseroles, fry pans, and wide dosa tawa with geometric lids.',
    spec: 'Full Kitchen Suite',
    badge: 'Collection',
    image: 'assets/images/spectra-range-2.webp',
    studio: false,
    warranty: '3-year ceramic non-stick and induction base warranty.',
    care: 'Cook on low to medium heat; hand wash with soft sponge.',
    specs: {
      Series: 'Spectra Ceramic Collection',
      Colors: 'Sage Green / Matte Grey Interior',
      Safety: 'Zero PFOA / PFAS / Lead',
      Compatibility: 'Induction & Gas'
    }
  },
  {
    id: 'spectra-pans',
    category: 'nonstick',
    series: 'Spectra Ceramic',
    shortTitle: 'Spectra Fry Pan Duo',
    title: 'Spectra Ceramic Fry Pan Duo',
    price: 118,
    variantLabel: 'Colour',
    variants: [
      { label: 'Sage Green', color: '#6b8075', image: 'assets/images/spectra-lifestyle.webp' }
    ],
    sizes: ['20 cm', '24 cm', '26 cm'],
    gallery: [
      'assets/images/spectra-lifestyle.webp',
      'assets/images/spectra-range-2.webp'
    ],
    desc: 'Matte sage ceramic non-stick fry pans with cool-touch ergonomic handles — engineered for healthy low-oil cooking.',
    spec: '20 & 26 cm • PFOA-Free',
    badge: 'New Finish',
    image: 'assets/images/spectra-lifestyle.webp',
    studio: false,
    warranty: '3-year ceramic performance warranty.',
    care: 'Hand wash after cooling; avoid aerosol cooking sprays.',
    specs: {
      Series: 'Spectra Phase 2',
      Finish: 'Sage Matte Ceramic',
      Safety: 'Zero PFOA / PFAS / Lead',
      Compatibility: 'Induction & Gas'
    }
  },
  {
    id: 'coldforged-cream-casserole',
    category: 'nonstick',
    series: 'Cold-Forged Ceramic',
    shortTitle: 'Cream Ceramic Casserole',
    title: 'Warm Cream Ceramic Casserole',
    price: 138,
    variantLabel: 'Colour',
    variants: [
      { label: 'Warm Cream', color: '#dfd6c5', image: 'assets/images/coldforged-frypan-blue.webp' },
      { label: 'Powder Blue', color: '#a5becf', image: 'assets/images/coldforged-casserole.webp' }
    ],
    sizes: ['20 cm', '24 cm'],
    gallery: [
      'assets/images/coldforged-frypan-blue.webp',
      'assets/images/coldforged-casserole.webp'
    ],
    desc: 'Minimalist cream ceramic stockpot casserole with cushioned grey handles and crystal-clear tempered glass lid.',
    spec: '24 cm • Cream Ceramic',
    badge: 'Cream',
    image: 'assets/images/coldforged-frypan-blue.webp',
    studio: false,
    warranty: '3-year cold-forged body and ceramic coating warranty.',
    care: 'Hand wash with non-abrasive sponge.',
    specs: {
      Diameter: '24 cm',
      Finish: 'Warm Ivory Cream Ceramic',
      Lid: 'Tempered Glass with Vent',
      Compatibility: 'All Cooktops'
    }
  },
  {
    id: 'coldforged-cream-frypan',
    category: 'nonstick',
    series: 'Cold-Forged Ceramic',
    shortTitle: 'Cream Ceramic Fry Pan',
    title: 'Warm Cream 24 cm Ceramic Fry Pan',
    price: 88,
    variantLabel: 'Colour',
    variants: [
      { label: 'Warm Cream', color: '#dfd6c5', image: 'assets/images/coldforged-kadai-blue.webp' }
    ],
    sizes: ['20 cm', '24 cm', '28 cm'],
    gallery: [
      'assets/images/coldforged-kadai-blue.webp',
      'assets/images/coldforged-frypan-blue.webp'
    ],
    desc: 'Deep flared-wall ceramic skillet in warm cream with smooth grey interior for effortless sautéing and tossing.',
    spec: '24 cm • Soft Grip',
    badge: 'Cream',
    image: 'assets/images/coldforged-kadai-blue.webp',
    studio: false,
    warranty: '3-year coating warranty.',
    care: 'Wipe clean with warm soapy water.',
    specs: {
      Diameter: '24 cm',
      Coating: 'High-Release Ceramic',
      Handle: 'Silicone-Wrapped Stainless',
      Cleanup: 'Quick Wipe Clean'
    }
  },
  {
    id: 'coldforged-casserole',
    category: 'nonstick',
    series: 'Cold-Forged Ceramic',
    shortTitle: 'Powder Blue Casserole',
    title: 'Powder Blue Ceramic Casserole',
    price: 138,
    variantLabel: 'Colour',
    variants: [
      { label: 'Powder Blue', color: '#a5becf', image: 'assets/images/coldforged-casserole.webp' },
      { label: 'Warm Cream', color: '#dfd6c5', image: 'assets/images/coldforged-frypan-blue.webp' }
    ],
    sizes: ['20 cm', '24 cm'],
    gallery: [
      'assets/images/coldforged-casserole.webp',
      'assets/images/coldforged-frypan-blue.webp'
    ],
    desc: 'Generous stockpot-style ceramic casserole with steam-vented tempered glass lid and cushioned twin side handles.',
    spec: '24 cm • Glass Lid',
    badge: 'Ceramic',
    image: 'assets/images/coldforged-casserole.webp',
    studio: false,
    warranty: '3-year warranty on ceramic interior and silicone-wrapped handles.',
    care: 'Hand wash recommended.',
    specs: {
      Diameter: '24 cm',
      Lid: 'Tempered Clear Glass',
      Coating: 'Smooth Ceramic Non-Stick',
      Handles: 'Heat-Insulated Silicone'
    }
  },
  {
    id: 'coldforged-tawa',
    category: 'nonstick',
    series: 'Cold-Forged Ceramic',
    shortTitle: 'Slate Dosa Tawa',
    title: '28 cm Ceramic Dosa Tawa',
    price: 76,
    variantLabel: 'Colour',
    variants: [
      { label: 'Slate Grey', color: '#7c848c', image: 'assets/images/coldforged-dosatawa.webp' }
    ],
    sizes: ['26 cm', '28 cm', '30 cm'],
    gallery: [
      'assets/images/coldforged-dosatawa.webp',
      'assets/images/banner-aura.webp'
    ],
    desc: 'Wide, perfectly flat cold-forged tawa that distributes heat edge-to-edge for crisp golden dosas and crepes.',
    spec: '28 cm • Flat Base',
    badge: 'Dosa Master',
    image: 'assets/images/coldforged-dosatawa.webp',
    studio: false,
    warranty: '3-year cold-forged induction base warranty.',
    care: 'Allow tawa to cool before rinsing; wipe clean effortlessly.',
    specs: {
      Diameter: '28 cm',
      Base: 'Cold-Forged Induction Base',
      Handle: 'Riveted Cool-Touch Grip',
      Finish: 'Slate Blue / Grey'
    }
  },
  {
    id: 'chroma-wok',
    category: 'nonstick',
    series: 'Chroma Series',
    shortTitle: 'Chroma Matte Wok',
    title: 'Matte Black Stir-Fry Wok',
    price: 124,
    variantLabel: 'Finish',
    variants: [
      { label: 'Matte Obsidian', color: '#1b1d22', image: 'assets/images/chroma-frypan.webp' }
    ],
    sizes: ['28 cm', '30 cm'],
    gallery: [
      'assets/images/chroma-frypan.webp',
      'assets/images/chroma-lifestyle.webp'
    ],
    desc: 'Deep high-wall wok with helper loop handle and tapered rim for high-heat tossing, noodles, and crisp vegetables.',
    spec: 'Deep Wok • Helper Handle',
    badge: 'Matte Black',
    image: 'assets/images/chroma-frypan.webp',
    studio: false,
    warranty: '3-year Chroma non-stick guarantee.',
    care: 'Use silicone or wooden utensils; hand wash.',
    specs: {
      Series: 'Chroma Matte Black',
      Design: 'Deep Curved Wok Bowl',
      Handles: 'Y-Fork + Helper Loop',
      Compatibility: 'Gas, Ceramic & Induction'
    }
  },

  // ================= CAST IRON & CARBON STEEL =================
  {
    id: 'heritage-casserole',
    category: 'castiron',
    series: 'Heritage Cast Iron',
    shortTitle: 'Cast Iron Casserole',
    title: 'Matte Cast Iron Casserole',
    price: 145,
    variantLabel: 'Material',
    variants: [
      { label: 'Pre-Seasoned Iron', color: '#27292d', image: 'assets/images/castiron-kadai.webp' }
    ],
    sizes: ['20 cm', '24 cm', '28 cm'],
    gallery: [
      'assets/images/castiron-kadai.webp',
      'assets/images/castiron-lifestyle.webp',
      'assets/images/castiron-family.webp'
    ],
    desc: 'Pre-seasoned textured cast iron Dutch oven with silicone-rimmed glass lid for slow braising and authentic dum cooking.',
    spec: '24 cm • Glass Lid',
    badge: 'Heirloom',
    image: 'assets/images/hero-matte.webp',
    studio: true,
    warranty: 'Lifetime cast iron structural warranty against cracking under normal culinary use.',
    care: 'Wash with warm water and stiff brush, dry immediately over low heat, and rub lightly with neutral cooking oil.',
    specs: {
      Material: 'Pre-Seasoned Heavy Cast Iron',
      Lid: 'Tempered Glass + Silicone Rim',
      HeatRetention: 'High Thermal Mass',
      Cooktops: 'Induction, Gas, Oven & Grill'
    }
  },
  {
    id: 'heritage-kadai',
    category: 'castiron',
    series: 'Heritage Cast Iron',
    shortTitle: 'Cast Iron Kadai',
    title: 'Pre-Seasoned Cast Iron Kadai',
    price: 128,
    variantLabel: 'Material',
    variants: [
      { label: 'Natural Matte Iron', color: '#27292d', image: 'assets/images/castiron-kadai.webp' }
    ],
    sizes: ['20 cm', '24 cm', '26 cm', '30 cm'],
    gallery: [
      'assets/images/castiron-kadai.webp',
      'assets/images/castiron-lifestyle.webp'
    ],
    desc: 'Deep-bellied cast iron kadai naturally enriches food while locking in moisture and high-heat wok flavor.',
    spec: '20–30 cm • Stay-Cool Grips',
    badge: 'Best Seller',
    image: 'assets/images/castiron-kadai.webp',
    studio: true,
    warranty: 'Lifetime iron vessel warranty.',
    care: 'Avoid soap when possible; dry thoroughly and coat thinly with oil after every wash.',
    specs: {
      Material: 'Seasoned Cast Iron',
      Sizes: '20 cm / 24 cm / 26 cm / 30 cm',
      Grips: 'Removable Silicone Sleeves',
      Finish: 'Natural Matte Black'
    }
  },
  {
    id: 'heritage-tawa',
    category: 'castiron',
    series: 'Heritage Cast Iron',
    shortTitle: 'Cast Iron Tawa Duo',
    title: 'Cast Iron Tawa & Kadai Duo',
    price: 158,
    variantLabel: 'Material',
    variants: [
      { label: 'Pre-Seasoned Iron', color: '#27292d', image: 'assets/images/castiron-tawa.webp' }
    ],
    sizes: ['26 cm', '28 cm'],
    gallery: [
      'assets/images/castiron-tawa.webp',
      'assets/images/castiron-family.webp'
    ],
    desc: 'Traditional flat iron tawa and deep kadai engineered for smoky rotis, parathas, and slow-simmered masala.',
    spec: '26–28 cm • High Heat',
    badge: 'Chef Choice',
    image: 'assets/images/castiron-tawa.webp',
    studio: false,
    warranty: 'Lifetime cast iron durability guarantee.',
    care: 'Wipe dry after cooking and season lightly with vegetable oil.',
    specs: {
      Includes: 'Concave Tawa & Kadai',
      Seasoning: '100% Vegetable Oil Pre-Seasoned',
      Compatibility: 'Gas, Induction & Open Fire',
      Durability: 'Lifetime Iron Body'
    }
  },
  {
    id: 'heritage-griddle',
    category: 'castiron',
    series: 'Heritage Cast Iron',
    shortTitle: 'Reversible Iron Grill',
    title: '2-in-1 Reversible Grill & Tawa',
    price: 112,
    variantLabel: 'Material',
    variants: [
      { label: 'Pre-Seasoned Iron', color: '#27292d', image: 'assets/images/castiron-griddle.webp' }
    ],
    sizes: ['30 cm'],
    gallery: [
      'assets/images/castiron-griddle.webp',
      'assets/images/castiron-family.webp'
    ],
    desc: 'Ribbed char-grill surface on one side, smooth flat griddle on the reverse — twice the versatility in one slab of iron.',
    spec: '30 cm • Reversible',
    badge: '2-in-1',
    image: 'assets/images/castiron-griddle.webp',
    studio: true,
    warranty: 'Lifetime iron slab warranty.',
    care: 'Brush grill ridges while warm, rinse, dry thoroughly, and oil lightly.',
    specs: {
      Diameter: '30 cm',
      Sides: 'Ribbed Grill / Flat Plancha',
      Handles: 'Dual Silicone-Capped Ears',
      Use: 'Steaks, Kebabs, Burgers & Dosas'
    }
  },
  {
    id: 'heritage-paniyarakkal',
    category: 'castiron',
    series: 'Heritage Cast Iron',
    shortTitle: 'Cast Iron Paniyarakkal',
    title: 'Cast Iron Paniyarakkal with Lid',
    price: 96,
    variantLabel: 'Material',
    variants: [
      { label: 'Pre-Seasoned Iron', color: '#27292d', image: 'assets/images/castiron-paniyarakkal.webp' }
    ],
    sizes: ['26 cm • 12-Well'],
    gallery: [
      'assets/images/castiron-paniyarakkal.webp',
      'assets/images/castiron-family.webp'
    ],
    desc: '12-cavity cast iron paniyaram pan with fitted glass lid for crispy golden appams, takoyaki, and stuffed bites.',
    spec: '26 cm • 12 Cavities',
    badge: 'Specialty',
    image: 'assets/images/castiron-paniyarakkal.webp',
    studio: true,
    warranty: 'Lifetime cast iron warranty.',
    care: 'Season cavities lightly with oil before first batter pour.',
    specs: {
      Cavities: '12 Deep Wells (26 cm)',
      Lid: 'Glass Lid with Silicone Seal',
      Material: 'Pre-Seasoned Cast Iron',
      Heat: 'Uniform Browning'
    }
  },
  {
    id: 'carbon-pro-skillet',
    category: 'castiron',
    series: 'Carbon Steel Pro',
    shortTitle: 'Carbon Iron Skillet',
    title: 'Professional 22 cm Carbon Iron Pan',
    price: 89,
    variantLabel: 'Material',
    variants: [
      { label: 'Durprotect Carbon Iron', color: '#23262c', image: 'assets/images/knife-img-04.webp' }
    ],
    sizes: ['22 cm', '26 cm', '30 cm'],
    gallery: [
      'assets/images/knife-img-04.webp',
      'assets/images/chroma-lifestyle.webp'
    ],
    desc: '2 mm heavy-gauge carbon iron skillet with Durprotect finish and Y-fork handle for intense restaurant searing.',
    spec: '22 cm • 2 mm Iron',
    badge: 'Pro Iron',
    image: 'assets/images/knife-img-04.webp',
    studio: false,
    warranty: '10-year commercial carbon iron warranty.',
    care: 'Season naturally with high-smoke-point oil; avoid dishwasher.',
    specs: {
      Diameter: '22 cm (1.0 L)',
      Thickness: '2 mm Professional Carbon Iron',
      Finish: 'Durprotect Corrosion Resistant',
      Use: 'High-Heat Steak & Pan-Roasting'
    }
  },

  // ================= ENAMELED, HORECA & LIVING =================
  {
    id: 'enameled-collection',
    category: 'enameled',
    series: 'Enameled Cast Iron',
    shortTitle: 'Enameled Dutch Oven',
    title: 'Porcelain-Enameled Dutch Ovens',
    price: 245,
    variantLabel: 'Colour',
    variants: [
      { label: 'Heirloom Trio', color: '#9e2624', image: 'assets/images/carbon-action.webp' },
      { label: 'Cobalt Enamel', color: '#2b588e', image: 'assets/images/carbon-green-hero.webp' }
    ],
    sizes: ['24 cm (4.2 L)', '28 cm (6.4 L)'],
    gallery: [
      'assets/images/carbon-action.webp',
      'assets/images/carbon-green-hero.webp',
      'assets/images/carbon-range.webp'
    ],
    desc: 'Vibrant heirloom cast iron pots in Emerald Green, Cobalt Blue, and Crimson — non-reactive enamel built for oven-to-table.',
    spec: '3 Colorways • Cast Iron',
    badge: 'Heirloom',
    image: 'assets/images/carbon-action.webp',
    studio: false,
    warranty: 'Lifetime enameled cast iron guarantee.',
    care: 'Hand wash with warm soapy water; avoid thermal shock from freezer directly to hot flame.',
    specs: {
      Material: 'Porcelain-Enameled Cast Iron',
      Colors: 'Emerald / Cobalt / Crimson',
      Knob: 'Stainless Steel Oven-Safe Knob',
      OvenSafe: 'Up to 260°C / 500°F'
    }
  },
  {
    id: 'enameled-cobalt-braiser',
    category: 'enameled',
    series: 'Enameled Cast Iron',
    shortTitle: 'Cobalt Enameled Braiser',
    title: 'Cobalt Enameled Skillet Braiser',
    price: 215,
    variantLabel: 'Colour',
    variants: [
      { label: 'Cobalt Blue', color: '#2b588e', image: 'assets/images/carbon-green-hero.webp' }
    ],
    sizes: ['26 cm', '30 cm'],
    gallery: [
      'assets/images/carbon-green-hero.webp',
      'assets/images/carbon-action.webp'
    ],
    desc: 'Wide shallow cast iron braiser with helper handle and self-basting lid — perfect for baked pasta, casseroles, and table serving.',
    spec: '30 cm • Oven-to-Table',
    badge: 'Cobalt',
    image: 'assets/images/carbon-green-hero.webp',
    studio: false,
    warranty: 'Lifetime enamel & iron warranty.',
    care: 'Hand wash with nylon brush; dry rim thoroughly.',
    specs: {
      Color: 'Deep Cobalt Enamel / Cream Interior',
      Material: 'Heavy Enameled Cast Iron',
      Handles: 'Long Pour Handle + Helper Loop',
      OvenSafe: 'Up to 260°C'
    }
  },
  {
    id: 'horeca-matte-kadai',
    category: 'enameled',
    series: 'HORECA & Home',
    shortTitle: 'Chef Matte Kadai',
    title: 'Chef-Grade Matte Kadai with Lid',
    price: 142,
    variantLabel: 'Finish',
    variants: [
      { label: 'Matte Black', color: '#212429', image: 'assets/images/horeca-range.webp' }
    ],
    sizes: ['26 cm', '28 cm', '32 cm'],
    gallery: [
      'assets/images/horeca-range.webp',
      'assets/images/horeca-food.webp'
    ],
    desc: 'Heavy-duty flared wok-kadai with riveted stainless handles and domed glass lid for commercial and home prep.',
    spec: '28 cm • Glass Lid',
    badge: 'HORECA',
    image: 'assets/images/horeca-range.webp',
    studio: false,
    warranty: '5-year commercial hospitality guarantee.',
    care: 'Wipe clean with warm soapy water.',
    specs: {
      Grade: 'Home & Hospitality',
      Handles: 'Dual Riveted Stainless Loops',
      Lid: 'Domed Tempered Glass',
      Compatibility: 'All Commercial Ranges'
    }
  },
  {
    id: 'dual-step-bin',
    category: 'enameled',
    series: 'Kitchen Living',
    shortTitle: 'Dual Steel Step Bin',
    title: 'Dual-Compartment Brushed Step Bin',
    price: 155,
    variantLabel: 'Finish',
    variants: [
      { label: 'Brushed Steel', color: '#aeb4be', image: 'assets/images/stepbin-dual.webp' }
    ],
    sizes: ['Dual 8L+8L', 'Dual 15L+15L'],
    gallery: [
      'assets/images/stepbin-dual.webp',
      'assets/images/stepbin-round-5l.webp'
    ],
    desc: 'Fingerprint-resistant brushed stainless steel kitchen waste & recycling bin with dual soft-close lids and steel pedals.',
    spec: 'Dual 8L+8L • Soft-Close',
    badge: 'Modern Home',
    image: 'assets/images/stepbin-dual.webp',
    studio: true,
    warranty: '5-year pedal mechanism and hinge warranty.',
    care: 'Wipe stainless exterior with a damp microfiber cloth.',
    specs: {
      Body: 'Brushed Stainless Steel',
      Compartments: 'Dual Removable Buckets',
      Mechanism: 'Quiet Soft-Close Pedal Lids',
      Finish: 'Smudge-Resistant Satin'
    }
  },
  {
    id: 'round-step-bin-5l',
    category: 'enameled',
    series: 'Kitchen Living',
    shortTitle: 'Round 5L Step Bin',
    title: 'Compact 5L Round Steel Step Bin',
    price: 68,
    variantLabel: 'Finish',
    variants: [
      { label: 'Brushed Steel', color: '#aeb4be', image: 'assets/images/stepbin-round-5l.webp' }
    ],
    sizes: ['5 L', '12 L'],
    gallery: [
      'assets/images/stepbin-round-5l.webp',
      'assets/images/stepbin-dual.webp'
    ],
    desc: 'Sleek cylindrical stainless pedal bin with dampened silent lid and removable inner liner for modern kitchens and hospitality.',
    spec: '5 L • Brushed Steel',
    badge: 'Compact',
    image: 'assets/images/stepbin-round-5l.webp',
    studio: true,
    warranty: '5-year pedal and soft-close hinge warranty.',
    care: 'Wipe exterior clean; rinse inner liner as needed.',
    specs: {
      Capacity: '5 Litres',
      Body: 'Brushed 410 Stainless Steel',
      Lid: 'Silent Soft-Close',
      Base: 'Non-Skid Floor Ring'
    }
  },

  // ================= PRESSURE COOKERS (AERO) =================
  {
    id: 'aero-family-set',
    category: 'pressure',
    series: 'Aero Stainless Steel',
    shortTitle: 'Aero Pressure Suite',
    title: 'Aero Pressure Cooker Family',
    price: 290,
    variantLabel: 'Metal',
    variants: [
      { label: 'Mirror 304 Steel', color: '#d0d5dd', image: 'assets/images/aero-family.webp' }
    ],
    sizes: ['1.5 L', '3.0 L', '5.5 L', '3-Pc Set'],
    gallery: [
      'assets/images/aero-family.webp',
      'assets/images/aero-cooker-5l.webp',
      'assets/images/aero-cooker-3l.webp'
    ],
    desc: 'Tri-ply base stainless steel pressure cookers featuring multi-stage safety valves and precision internal level scales.',
    spec: '1.5L to 5.5L • Induction',
    badge: 'Full Line',
    image: 'assets/images/aero-family.webp',
    studio: false,
    warranty: '10-year stainless body warranty and certified 3-stage pressure safety valve support.',
    care: 'Remove silicone gasket after cooking, rinse valve clear, and hand wash lid.',
    specs: {
      Capacities: '1.5 L / 2 L / 3 L / 3.5 L / 5.5 L',
      Body: 'Heavy-Gauge Stainless Steel',
      Safety: '3-Stage Pressure Release System',
      Compatibility: 'Induction & Gas Ready'
    }
  },
  {
    id: 'aero-5l',
    category: 'pressure',
    series: 'Aero Stainless Steel',
    shortTitle: 'Aero 5.5L Cooker',
    title: 'Aero 5.5L Stainless Pressure Cooker',
    price: 135,
    variantLabel: 'Metal',
    variants: [
      { label: 'Mirror 304 Steel', color: '#d0d5dd', image: 'assets/images/aero-cooker-5l.webp' }
    ],
    sizes: ['3.0 L', '5.5 L'],
    gallery: [
      'assets/images/aero-cooker-5l.webp',
      'assets/images/aero-cooker-3l.webp',
      'assets/images/aero-family.webp'
    ],
    desc: 'Family-sized outer-lid stainless steel cooker with ergonomic heat-insulated handle and mirror-polished lid.',
    spec: '5.5 L • Outer Lid',
    badge: 'Family Size',
    image: 'assets/images/aero-cooker-5l.webp',
    studio: false,
    warranty: '10-year body warranty with replaceable gasket and safety valve kit.',
    care: 'Wash lid and weight valve separately in warm water after pressure release.',
    specs: {
      Capacity: '5.5 Litres',
      Material: '304 Stainless Steel',
      Base: 'Encapsulated Induction Bottom',
      Scale: 'Laser-Etched Min/Max Marks'
    }
  }
];

// Shared Cart / Quote Store across index.html and product.html
window.NofentraCart = {
  KEY: 'nofentra_cart_v2',
  get() {
    try {
      const raw = localStorage.getItem(this.KEY);
      if (raw) return JSON.parse(raw);
      // Migrate legacy quote IDs if present
      const legacy = JSON.parse(localStorage.getItem('nofentra_quote_ids') || '[]');
      if (Array.isArray(legacy) && legacy.length) {
        const migrated = legacy
          .map((id) => window.PRODUCTS.find((p) => p.id === id))
          .filter(Boolean)
          .map((p) => ({
            key: `${p.id}::default::default`,
            id: p.id,
            title: p.shortTitle || p.title,
            series: p.series,
            image: p.image,
            variant: p.variants?.[0]?.label || '',
            size: p.sizes?.[0] || '',
            price: p.price || 0,
            qty: 1
          }));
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
  clear() {
    this.save([]);
    return [];
  },
  count() {
    return this.get().reduce((sum, i) => sum + (i.qty || 1), 0);
  }
};
