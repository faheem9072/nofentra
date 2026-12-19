// ==========================================================================
// Nofentra — Master Cutlery Catalog, Cart, Wishlist, Compare & Config
// Concept: "Forged in Brazil. Made for the world."
// ==========================================================================

window.PDP_CONFIG = {
  brandName: 'nofentra',
  originStory: 'Forged in Rio Grande do Sul, Brazil — tempered for kitchens worldwide.',
  freeShippingThreshold: 2500,
  deliveryNote: 'Dispatched from our climate-controlled vault in 2 business days. Insured express delivery in 3–5 days.',
  consultationText: 'Chat with a Bladesmith on WhatsApp',
  consultationUrl: 'https://wa.me/910000000000?text=Hello%20Nofentra%20Team%2C%20I%20would%20like%20assistance%20choosing%20a%20Brazilian%20knife%20collection.',
  selectSizePrompt: 'Please select a size',
  sizeGuideTitle: 'Blade Scale & Culinary Size Guide',
  sizeGuideRows: [
    { size: '3" – 5" Blades', ideal: 'Paring, fruit prep, tomato slicing, and serrated steak table knives' },
    { size: '6" – 7" Blades', ideal: 'Compact nimble chopping, everyday utility prep, and boning control' },
    { size: '8" – 10" Blades', ideal: 'Full chef blades, heavy cleavers, serrated bread knives, and roast slicers' },
    { size: '3-Pc to 7-Pc Sets', ideal: 'Complete kitchen prep blocks, magnetic racks, and table service suites' }
  ],
  shippingPolicy:
    'Dispatched within 2 business days in protective blade-sheathed archival packaging. Free insured express delivery on orders above ₹2,500 across India and international corridors. Unused knives in original seal qualify for 30-day hassle-free returns.',
  coupons: {
    BRAZIL10: { code: 'BRAZIL10', percent: 10, minSubtotal: 0, label: '10% Welcome Offer' },
    CHEF15: { code: 'CHEF15', percent: 15, minSubtotal: 5000, label: '15% Pro Suite Offer' }
  }
};

window.PRODUCTS = [
  // ================= CENTURY & FORGED SERIES =================
  {
    id: 'knife-century-block',
    category: 'century',
    kseries: 'century',
    series: 'Century Forged Series',
    shortTitle: 'Century Chef Block',
    title: 'Century 8" Chef Knife & Block Set',
    price: 14990,
    bestSeller: true,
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
    desc: 'Forged monoblock DIN 1.4110 high-carbon stainless steel chef knife paired with ergonomic fiberglass-reinforced polycarbonate handle and wooden block.',
    spec: 'Forged Full-Tang • Block',
    badge: 'Flagship',
    image: 'assets/images/knife-extra-set.webp',
    studio: false,
    steelType: 'DIN 1.4110 High-Carbon Steel',
    bladeLength: '8" (20 cm) + Block',
    bladeLengthInches: 8,
    handleMaterial: 'Forged Obsidian Polycarbonate',
    hardness: '56–58 HRC (Sub-Zero Tempered)',
    quizTags: { style: ['allround', 'heavy'], hand: ['medium', 'large'] },
    boxContents: [
      '8" Forged Century Chef Knife',
      'Countertop Brazilian Hardwood Block',
      '25-Year Authenticity & Care Certificate'
    ],
    upsells: ['knife-carving-fork', 'knife-plenus-trio'],
    reviews: [
      { author: 'Chef Arjun Menon', role: 'Executive Chef, Bengaluru', rating: 5, comment: 'Remarkable heel-to-tip balance. Holds a razor edge through double dinner prep shifts.' },
      { author: 'Neha Kapoor', role: 'Home Baker & Culinary Host', rating: 5, comment: 'Heavy forged bolster feels rock-solid in hand, and the block anchors my counter cleanly.' }
    ],
    warranty: 'Backed by a 25-year structural warranty against manufacturing defects in blade forging and bolster integrity. NSF certified.',
    care: 'Hand wash with warm water and mild soap immediately after use, then dry completely with a soft linen towel. Hone regularly with a ceramic rod.',
    specs: {
      Origin: 'Forged in Brazil',
      Blade: 'DIN 1.4110 High-Carbon Steel',
      Treatment: 'Sub-Zero Tempered (56–58 HRC)',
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
    bestSeller: true,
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
    desc: 'Flagship five-blade culinary arsenal forged from a single bar of German-spec DIN 1.4110 steel — featuring heavy cleaver, 8" chef blade, slicer, boning, and paring.',
    spec: '5-Blade Pro Suite',
    badge: 'Pro Flagship',
    image: 'assets/images/knives-range.webp',
    studio: false,
    steelType: 'DIN 1.4110 Monoblock Steel',
    bladeLength: '3.5" to 8" Full Suite',
    bladeLengthInches: 8,
    handleMaterial: 'Riveted Polycarbonate & Fiberglass',
    hardness: '56–58 HRC (Cryo-Tempered)',
    quizTags: { style: ['heavy', 'allround'], hand: ['medium', 'large'] },
    boxContents: [
      '8" Chef Knife & 7" Heavy Cleaver',
      '8" Carving Slicer & 6" Curved Boning Knife',
      '3.5" Paring Blade & 25-Year Certificate'
    ],
    upsells: ['knife-table-cutlery', 'knife-carving-duo'],
    reviews: [
      { author: 'Chef Rohan D’Souza', role: 'Chef Patron, Goa', rating: 5, comment: 'Every blade in the Century suite punches above knives costing twice as much.' },
      { author: 'Vikram Sethi', role: 'Culinary Studio Founder', rating: 5, comment: 'That 7-inch forged cleaver glides effortlessly through dense root vegetables and poultry.' }
    ],
    warranty: '25-year precision guarantee covering blade hardness, full-tang balance, and bolster rivets.',
    care: 'Hand wash and dry promptly. Store on a magnetic strip or block.',
    specs: {
      Origin: 'Rio Grande do Sul, Brazil',
      Includes: 'Chef, Cleaver, Slicer, Boning, Paring',
      Bolster: 'Forged Integrated Finger Guard',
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
    bestSeller: true,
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
    badge: 'Best Seller',
    image: 'assets/images/knife-plenus-1.webp',
    studio: false,
    steelType: 'Sub-Zero High-Carbon Stainless',
    bladeLength: '7" & 8" Assorted Chef',
    bladeLengthInches: 8,
    handleMaterial: 'Forged / Polywood / Polymer',
    hardness: '55–57 HRC',
    quizTags: { style: ['allround'], hand: ['small', 'medium', 'large'] },
    boxContents: [
      '5 Signature Handle Chef & Utility Blades',
      'Protective Edge Sheaths',
      'Care & Sharpening Booklet'
    ],
    upsells: ['knife-polywood-red', 'knife-plenus-trio'],
    reviews: [
      { author: 'Meera Nair', role: 'Recipe Developer, Kochi', rating: 5, comment: 'Bought this to test all handle grips — every knife feels balanced and ultra-sharp out of the box.' }
    ],
    warranty: '10-year craftsmanship warranty across blade geometry and handle fastening.',
    care: 'Hand wash recommended to preserve natural wood grain and edge longevity.',
    specs: {
      Origin: 'Brazil Export Line',
      Blades: 'Heat-Treated Stainless Steel',
      Handles: 'Forged / Polywood / Polymer',
      Care: 'Hand Wash Recommended'
    }
  },

  // ================= POLYWOOD & WOOD =================
  {
    id: 'knife-tradicional-wood',
    category: 'wood',
    kseries: 'wood',
    series: 'Tradicional Hardwood',
    shortTitle: 'Tradicional Walnut Set',
    title: 'Tradicional 6-Piece Natural Walnut Set',
    price: 6490,
    bestSeller: false,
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
    desc: 'Warm sustainably sourced Brazilian hardwood handles secured with aluminum rivets — cleaver, bread, chef, slicing, steak & paring blades.',
    spec: '6-Piece • Natural Wood',
    badge: 'Heritage',
    image: 'assets/images/knife-ultracorte.webp',
    studio: false,
    steelType: 'AISI 420 Taper-Ground Steel',
    bladeLength: '3" to 8" Kitchen Suite',
    bladeLengthInches: 8,
    handleMaterial: 'Natural Walnut Hardwood',
    hardness: '54–56 HRC',
    quizTags: { style: ['allround', 'heavy'], hand: ['small', 'medium'] },
    boxContents: [
      'Heavy Cleaver, 8" Chef & 8" Bread Knife',
      '7" Slicer, 5" Steak & 3" Paring Knife'
    ],
    upsells: ['knife-carving-fork', 'knife-steak-plate'],
    reviews: [
      { author: 'Siddharth Rao', role: 'Home Chef, Hyderabad', rating: 5, comment: 'The warm hardwood grip feels organic and never slippery even with wet hands.' }
    ],
    warranty: '5-year warranty against blade or rivet failure under residential kitchen prep.',
    care: 'Wipe blades clean after acidic produce and towel dry immediately. Oil wood lightly once a month.',
    specs: {
      Origin: 'Brazil Tradicional Line',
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
    bestSeller: true,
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
    desc: 'High-temperature resin-cured crimson Polywood scales engineered in Brazil to resist moisture, heat, and warping — paired with cleaver & chef blades.',
    spec: 'Dishwasher-Safe Wood',
    badge: 'Brazilian Icon',
    image: 'assets/images/knife-tradicional.webp',
    studio: false,
    steelType: 'Hardened Brazilian Stainless',
    bladeLength: '3.5" to 8" Kitchen Suite',
    bladeLengthInches: 8,
    handleMaterial: 'Resin-Cured Crimson Polywood',
    hardness: '55 HRC',
    quizTags: { style: ['allround', 'heavy'], hand: ['medium', 'large'] },
    boxContents: [
      '6 Crimson Polywood Kitchen Knives',
      'Cleaver, Chef, Bread, Boning, Utility & Paring'
    ],
    upsells: ['knife-table-cutlery', 'knife-carving-duo'],
    reviews: [
      { author: 'Ananya Deshmukh', role: 'Chef & Stylist, Mumbai', rating: 5, comment: 'Signature crimson Polywood handles are waterproof and look extraordinary on a magnetic bar.' }
    ],
    warranty: '5-year warranty including moisture and thermal resistance of cured Polywood scales.',
    care: 'Dishwasher safe on top rack, though hand drying preserves edge luster longest.',
    specs: {
      Origin: 'Carlos Barbosa, Brazil',
      Material: 'Autoclave-Cured Polywood',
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
    bestSeller: false,
    variantLabel: 'Wood',
    variants: [
      { label: 'Natural Beechwood', color: '#b48a62', image: 'assets/images/knife-pro-22399-068.webp' }
    ],
    sizes: ['4-Piece'],
    gallery: [
      'assets/images/knife-pro-22399-068.webp',
      'assets/images/knife-pro-8631.webp'
    ],
    desc: 'Curated daily prep quartet combining serrated bread blade, 8" chef blade, scalloped tomato knife, and paring knife with contoured beechwood grips.',
    spec: '4-Piece • Beechwood',
    badge: 'Prep Quartet',
    image: 'assets/images/knife-pro-22399-068.webp',
    studio: false,
    steelType: 'Taper-Ground Stainless Steel',
    bladeLength: '3.5" to 8"',
    bladeLengthInches: 8,
    handleMaterial: 'Contoured Beechwood',
    hardness: '54 HRC',
    quizTags: { style: ['allround', 'precision'], hand: ['small', 'medium'] },
    boxContents: ['8" Bread Knife', '8" Chef Knife', '5" Tomato Serrated', '3.5" Paring Blade'],
    upsells: ['knife-steak-plate', 'knife-plenus-trio'],
    reviews: [
      { author: 'Karthik Iyer', role: 'Chennai', rating: 5, comment: 'Lightweight, nimble, and covers 95% of everyday home cooking prep.' }
    ],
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
    bestSeller: true,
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
    desc: 'Feather-balanced solo chef blade with deep knuckle clearance and natural wood handle for nimble chopping, dicing, and fine herb mincing.',
    spec: '8" Chef • Taper Ground',
    badge: 'Essential',
    image: 'assets/images/knife-pro-dynamic-1.webp',
    studio: false,
    steelType: 'Hardened Taper Stainless',
    bladeLength: '8" (20 cm)',
    bladeLengthInches: 8,
    handleMaterial: 'Natural Beechwood',
    hardness: '55 HRC',
    quizTags: { style: ['allround', 'precision'], hand: ['small', 'medium', 'large'] },
    boxContents: ['8" Dynamic Wood Chef Knife', 'Protective Tip Guard'],
    upsells: ['knife-plenus-trio', 'knife-carving-fork'],
    reviews: [
      { author: 'Devika Sharma', role: 'Pune', rating: 5, comment: 'Incredibly light on the wrist — effortless rock chopping through onions and herbs.' }
    ],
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
    bestSeller: false,
    variantLabel: 'Handle',
    variants: [
      { label: 'Natural Beechwood', color: '#a57952', image: 'assets/images/knife-pro-22902.webp' }
    ],
    sizes: ['7"', '8"', '9"'],
    gallery: [
      'assets/images/knife-pro-22902.webp',
      'assets/images/knife-pro-dynamic-1.webp'
    ],
    desc: 'Wide-belly stainless steel slicing blade with contoured wood handle built for clean vegetable, melon, and boneless protein cuts.',
    spec: '8" Slicer • Hardwood',
    badge: 'Prep Pro',
    image: 'assets/images/knife-pro-22902.webp',
    studio: false,
    steelType: 'Tempered Stainless Steel',
    bladeLength: '8" (20 cm)',
    bladeLengthInches: 8,
    handleMaterial: 'Natural Beechwood',
    hardness: '54–55 HRC',
    quizTags: { style: ['heavy', 'carving'], hand: ['medium', 'large'] },
    boxContents: ['8" Wood Slicing Knife'],
    upsells: ['knife-pro-dynamic-slicer', 'knife-carving-fork'],
    reviews: [
      { author: 'Ritesh Bansal', role: 'Delhi', rating: 5, comment: 'Wide blade curves nicely for clean slicing without crushing soft peppers or tomatoes.' }
    ],
    warranty: '5-year craftsmanship warranty.',
    care: 'Hand wash and dry immediately; hone periodically.',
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
    bestSeller: false,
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
    desc: 'Bread knife, chef knife, serrated utility knife, and vegetable paring knife — every daily kitchen cut covered in rich wood.',
    spec: '4-Piece Kitchen Set',
    badge: 'Daily Set',
    image: 'assets/images/knife-pro-8631.webp',
    studio: false,
    steelType: 'Tapered Brazilian Stainless',
    bladeLength: '3.5" to 8"',
    bladeLengthInches: 8,
    handleMaterial: 'Treated Beechwood',
    hardness: '54 HRC',
    quizTags: { style: ['allround'], hand: ['small', 'medium'] },
    boxContents: ['Bread, Chef, Utility & Paring Knives'],
    upsells: ['knife-table-cutlery'],
    reviews: [
      { author: 'Priya Menon', role: 'Trivandrum', rating: 5, comment: 'Compact 4-piece upgrade that replaced every dull drawer knife at home.' }
    ],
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
    bestSeller: true,
    variantLabel: 'Grip',
    variants: [
      { label: 'Matte Onyx Polymer', color: '#1f2126', image: 'assets/images/knives-polywood.webp' }
    ],
    sizes: ['5-Piece', '7-Piece'],
    gallery: [
      'assets/images/knives-polywood.webp',
      'assets/images/knife-plenus-2.webp'
    ],
    desc: 'Lightweight matte-onyx polypropylene handles paired with precision-ground cleaver, chef, bread, utility, steak, and fruit knives.',
    spec: '7-Piece • Polymer Grip',
    badge: 'Value Suite',
    image: 'assets/images/knives-polywood.webp',
    studio: false,
    steelType: 'Precision Stamped Stainless',
    bladeLength: '3" to 8" Full Collection',
    bladeLengthInches: 8,
    handleMaterial: 'Matte Onyx Polymer (NSF)',
    hardness: '54 HRC',
    quizTags: { style: ['allround', 'heavy'], hand: ['small', 'medium', 'large'] },
    boxContents: ['7 Essential Prep Knives Including Cleaver & Chef'],
    upsells: ['knife-carving-fork', 'knife-plenus-trio'],
    reviews: [
      { author: 'Faisal Rahman', role: 'Calicut', rating: 5, comment: 'Low maintenance, zero rust, dishwasher friendly — unbeatable daily kit.' }
    ],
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
    bestSeller: false,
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
    steelType: 'Stamped High-Carbon Stainless',
    bladeLength: '3" to 5"',
    bladeLengthInches: 5,
    handleMaterial: 'Matte Onyx Polymer',
    hardness: '54 HRC',
    quizTags: { style: ['precision'], hand: ['small', 'medium'] },
    boxContents: ['5" Serrated Tomato Knife', '4.5" Utility Knife', '3" Peeling Paring Knife'],
    upsells: ['knife-pro-dynamic-slicer', 'knife-century-block'],
    reviews: [
      { author: 'Shruti Nair', role: 'Kochi', rating: 5, comment: 'That serrated tomato blade cuts ripe tomatoes wafer thin without squishing.' }
    ],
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
    bestSeller: false,
    variantLabel: 'Handle',
    variants: [
      { label: 'Natural Hardwood', color: '#a87d54', image: 'assets/images/knife-ecom-set.webp' }
    ],
    sizes: ['5" Single', '4-Pc Table'],
    gallery: [
      'assets/images/knife-ecom-set.webp',
      'assets/images/knife-pro-22330.webp'
    ],
    desc: 'Micro-serrated Brazilian multipurpose wood-handle blade engineered for effortless crust, citrus, and grill table slicing.',
    spec: '5" Serrated • Single',
    badge: 'Essential',
    image: 'assets/images/knife-ecom-set.webp',
    studio: true,
    steelType: 'Micro-Serrated Stainless',
    bladeLength: '5" (12.5 cm)',
    bladeLengthInches: 5,
    handleMaterial: 'Natural Riveted Wood',
    hardness: '54 HRC',
    quizTags: { style: ['precision', 'carving'], hand: ['small', 'medium'] },
    boxContents: ['5" Serrated Steak & Utility Knife'],
    upsells: ['knife-plenus-trio', 'knife-table-cutlery'],
    reviews: [
      { author: 'Gaurav Khanna', role: 'Chandigarh', rating: 5, comment: 'Best all-purpose serrated utility knife in my kitchen drawer.' }
    ],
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
    bestSeller: true,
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
    desc: 'Authentic Brazilian Churrasco carving knife, serrated bread slicer, paring blade, and steak knife crafted for weekend roasts & table service.',
    spec: '4-Piece • Carving',
    badge: 'Churrasco',
    image: 'assets/images/knives-century.webp',
    studio: false,
    steelType: 'High-Carbon Stainless Steel',
    bladeLength: '5" to 9" Roast Suite',
    bladeLengthInches: 9,
    handleMaterial: 'Treated Aged Teak Wood',
    hardness: '55–56 HRC',
    quizTags: { style: ['carving', 'heavy'], hand: ['medium', 'large'] },
    boxContents: ['9" Roast Slicer', '8" Bread Knife', '5" Steak Knife', '3.5" Utility Knife'],
    upsells: ['knife-carving-fork', 'knife-table-cutlery'],
    reviews: [
      { author: 'Chef Kabir Suri', role: 'Grillhouse Owner, Mumbai', rating: 5, comment: 'True Brazilian churrasco heritage — glides cleanly through crusty sourdough and grilled briskets.' }
    ],
    warranty: '5-year warranty on stainless blades and riveted hardwood handles.',
    care: 'Rinse gently after carving and dry promptly with a soft cloth.',
    specs: {
      Blades: 'High-Carbon Stainless Steel',
      Handles: 'Treated Hardwood',
      IdealFor: 'Roasts, Steaks & Artisan Bread',
      Origin: 'Brazil Export Line'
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
    bestSeller: false,
    variantLabel: 'Wood',
    variants: [
      { label: 'Natural Ash Wood', color: '#c4a47c', image: 'assets/images/knife-pro-naturholz.webp' }
    ],
    sizes: ['4-Piece'],
    gallery: [
      'assets/images/knife-pro-naturholz.webp',
      'assets/images/knives-century.webp'
    ],
    desc: 'Satin stainless steel carving, bread, paring, and serrated steak blades with sustainably harvested light hardwood handles.',
    spec: '4-Piece • Naturholz',
    badge: 'Artisanal',
    image: 'assets/images/knife-pro-naturholz.webp',
    studio: false,
    steelType: 'Satin High-Carbon Stainless',
    bladeLength: '3.5" to 8.5"',
    bladeLengthInches: 8.5,
    handleMaterial: 'Pale Naturholz Ash',
    hardness: '55 HRC',
    quizTags: { style: ['carving'], hand: ['medium'] },
    boxContents: ['Carving Slicer, Bread, Utility & Steak Knives'],
    upsells: ['knife-carving-fork'],
    reviews: [
      { author: 'Tara Verghese', role: 'Bengaluru', rating: 5, comment: 'Gorgeous pale wood finish that makes a thoughtful housewarming gift.' }
    ],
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
    bestSeller: false,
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
    steelType: 'Taper-Ground Stainless Steel',
    bladeLength: '5" to 8.5" + 12" Fork',
    bladeLengthInches: 8.5,
    handleMaterial: 'Dual-Riveted Natural Wood',
    hardness: '55 HRC',
    quizTags: { style: ['carving'], hand: ['medium', 'large'] },
    boxContents: ['Two-Prong Carving Fork', '8.5" Roast Slicer', '2 Serrated Steak Knives'],
    upsells: ['knife-table-cutlery'],
    reviews: [
      { author: 'Nikhil Rao', role: 'Mumbai', rating: 5, comment: 'Essential BBQ and Sunday roast hosting companion.' }
    ],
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
    bestSeller: false,
    variantLabel: 'Handle',
    variants: [
      { label: 'Natural Hardwood', color: '#a5764c', image: 'assets/images/knife-pro-22399-003.webp' }
    ],
    sizes: ['30 cm'],
    gallery: [
      'assets/images/knife-pro-22399-003.webp',
      'assets/images/knife-pro-22901.webp'
    ],
    desc: 'Rigid two-tine stainless steel carving fork with long contoured wood handle for steady roast holding and grill plating.',
    spec: '30 cm • Hardwood',
    badge: 'Grill Tool',
    image: 'assets/images/knife-pro-22399-003.webp',
    studio: false,
    steelType: 'Heavy-Gauge Stainless',
    bladeLength: '30 cm (12" Reach)',
    bladeLengthInches: 6,
    handleMaterial: 'Triple-Riveted Hardwood',
    hardness: 'Forged Tines',
    quizTags: { style: ['carving'], hand: ['medium', 'large'] },
    boxContents: ['30 cm Stainless & Hardwood Carving Fork'],
    upsells: ['knife-churrasco-board'],
    reviews: [
      { author: 'Rohan Kulkarni', role: 'Pune', rating: 5, comment: 'Stiff tines that never bend when turning heavy roasts.' }
    ],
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
    bestSeller: false,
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
    badge: 'Dining',
    image: 'assets/images/knife-pro-22330.webp',
    studio: false,
    steelType: 'Micro-Serrated Stainless',
    bladeLength: '5" (12.5 cm)',
    bladeLengthInches: 5,
    handleMaterial: 'Natural Riveted Hardwood',
    hardness: '54 HRC',
    quizTags: { style: ['carving', 'precision'], hand: ['small', 'medium'] },
    boxContents: ['Artisanal Steak Knife (or Multi-Pack by Size)'],
    upsells: ['knife-table-cutlery'],
    reviews: [
      { author: 'Sanya Mirza-Rao', role: 'Hyderabad', rating: 5, comment: 'Elegant at the dining table and cuts Effortlessly.' }
    ],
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
    bestSeller: true,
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
    desc: 'Coordinated serrated table knife, dinner fork, soup spoon, and dessert spoon with warm riveted wood handles.',
    spec: 'Knife, Fork & 2 Spoons',
    badge: 'Tableware',
    image: 'assets/images/knife-pro-22399-018.webp',
    studio: false,
    steelType: 'Mirror-Polished Stainless',
    bladeLength: 'Full Place Setting',
    bladeLengthInches: 5,
    handleMaterial: 'Natural Beechwood',
    hardness: 'Table Grade',
    quizTags: { style: ['carving'], hand: ['small', 'medium'] },
    boxContents: ['Serrated Table Knife', 'Dinner Fork', 'Tablespoon', 'Teaspoon'],
    upsells: ['knife-botanical-table'],
    reviews: [
      { author: 'Zoya Khan', role: 'New Delhi', rating: 5, comment: 'Warm Brazilian wood brings such refined character to dinner parties.' }
    ],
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
    bestSeller: false,
    variantLabel: 'Finish',
    variants: [
      { label: 'Natural Hardwood', color: '#b48a62', image: 'assets/images/knife-pro-7100.webp' }
    ],
    sizes: ['4-Piece', '12-Piece'],
    gallery: [
      'assets/images/knife-pro-7100.webp',
      'assets/images/knife-pro-22399-018.webp'
    ],
    desc: 'Coordinated serrated steak knife, dinner fork, tablespoon, and teaspoon tailored for boutique hospitality and modern dining tables.',
    spec: '4-Pc Hospitality Set',
    badge: 'Hospitality',
    image: 'assets/images/knife-pro-7100.webp',
    studio: false,
    steelType: 'Tempered Mirror Stainless',
    bladeLength: 'Table Service Suite',
    bladeLengthInches: 5,
    handleMaterial: 'Riveted Natural Hardwood',
    hardness: 'Commercial Dining Grade',
    quizTags: { style: ['carving'], hand: ['small', 'medium'] },
    boxContents: ['4-Piece Linen Service Cutlery Set'],
    upsells: ['knife-churrasco-board'],
    reviews: [
      { author: 'Marco Silva', role: 'Hospitality Consultant', rating: 5, comment: 'Heavy mirror steel paired with warm wood elevates every place setting.' }
    ],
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
    bestSeller: false,
    variantLabel: 'Finish',
    variants: [
      { label: 'Wood & Mirror Steel', color: '#b48a62', image: 'assets/images/knife-pro-montagem.webp' }
    ],
    sizes: ['4-Piece', '8-Piece'],
    gallery: [
      'assets/images/knife-pro-montagem.webp',
      'assets/images/knife-pro-22399-018.webp'
    ],
    desc: 'Serrated wood-handle steak knives and matching tableware paired for indoor dining, patio entertaining, and curated tablescapes.',
    spec: 'Dining & Patio Set',
    badge: 'Patio & Table',
    image: 'assets/images/knife-pro-montagem.webp',
    studio: false,
    steelType: 'Stay-Sharp Serrated Steel',
    bladeLength: 'Table Setting Suite',
    bladeLengthInches: 5,
    handleMaterial: 'Natural Riveted Wood',
    hardness: 'Table Grade',
    quizTags: { style: ['carving'], hand: ['small', 'medium'] },
    boxContents: ['Steak Knives & Matching Forks'],
    upsells: ['knife-carving-duo'],
    reviews: [
      { author: 'Ira Chatterjee', role: 'Kolkata', rating: 5, comment: 'Clean wood tones pair beautifully with stoneware plates.' }
    ],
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

// Active applied coupon state
window.NofentraCart = {
  KEY: 'nofentra_cart_v4',
  COUPON_KEY: 'nofentra_coupon_v1',
  WISHLIST_KEY: 'nofentra_wishlist_v1',
  COMPARE_KEY: 'nofentra_compare_v1',

  get() {
    try {
      const byId = new Map(window.PRODUCTS.map((p) => [p.id, p]));
      const raw = localStorage.getItem(this.KEY);
      if (raw) {
        return JSON.parse(raw)
          .filter((item) => byId.has(item.id))
          .map((item) => ({ ...item, price: byId.get(item.id).price || 0 }));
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
  },
  subtotal() {
    return this.get().reduce((sum, i) => sum + (i.price || 0) * (i.qty || 1), 0);
  },
  getCoupon() {
    const code = (localStorage.getItem(this.COUPON_KEY) || '').toUpperCase().trim();
    const cfg = window.PDP_CONFIG?.coupons?.[code];
    if (!cfg) return null;
    return cfg;
  },
  applyCoupon(rawCode) {
    const code = (rawCode || '').toUpperCase().trim();
    if (!code) {
      localStorage.removeItem(this.COUPON_KEY);
      return { ok: true, cleared: true, message: '' };
    }
    const cfg = window.PDP_CONFIG?.coupons?.[code];
    if (!cfg) {
      return { ok: false, message: 'Invalid code. Try BRAZIL10 or CHEF15.' };
    }
    const sub = this.subtotal();
    if (cfg.minSubtotal && sub < cfg.minSubtotal) {
      return { ok: false, message: `${code} requires orders of ₹${cfg.minSubtotal.toLocaleString('en-IN')}+.` };
    }
    localStorage.setItem(this.COUPON_KEY, code);
    return { ok: true, coupon: cfg, message: `${code} applied (${cfg.percent}% off)` };
  },
  totals() {
    const sub = this.subtotal();
    const c = this.getCoupon();
    let discount = 0;
    if (c && (!c.minSubtotal || sub >= c.minSubtotal)) {
      discount = Math.round((sub * c.percent) / 100);
    }
    const afterDiscount = Math.max(0, sub - discount);
    const threshold = window.PDP_CONFIG?.freeShippingThreshold || 2500;
    const shipping = afterDiscount === 0 || afterDiscount >= threshold ? 0 : 199;
    return {
      subtotal: sub,
      discount,
      coupon: discount > 0 ? c : null,
      shipping,
      total: afterDiscount + shipping,
      freeRemaining: Math.max(0, threshold - afterDiscount),
      threshold
    };
  },
  getWishlist() {
    try {
      return JSON.parse(localStorage.getItem(this.WISHLIST_KEY) || '[]');
    } catch {
      return [];
    }
  },
  toggleWishlist(id) {
    const list = new Set(this.getWishlist());
    if (list.has(id)) list.delete(id);
    else list.add(id);
    const arr = [...list];
    localStorage.setItem(this.WISHLIST_KEY, JSON.stringify(arr));
    return arr;
  },
  getCompare() {
    try {
      return JSON.parse(localStorage.getItem(this.COMPARE_KEY) || '[]').slice(0, 3);
    } catch {
      return [];
    }
  },
  toggleCompare(id) {
    let arr = this.getCompare();
    if (arr.includes(id)) {
      arr = arr.filter((x) => x !== id);
    } else {
      if (arr.length >= 3) arr.shift();
      arr.push(id);
    }
    localStorage.setItem(this.COMPARE_KEY, JSON.stringify(arr));
    return arr;
  },
  clearCompare() {
    localStorage.setItem(this.COMPARE_KEY, '[]');
    return [];
  }
};
