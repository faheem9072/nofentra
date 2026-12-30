// ==========================================================================
// Nofentra — Brazilian Cutlery Catalog, Engraving, Cart, Compare & Config
// Theme: White (#FFFFFF), Surface (#EEF3EF), Primary (#195DEE), Secondary (#5A7DFF), Text (#000000)
// ==========================================================================

window.PDP_CONFIG = {
  brandName: 'nofentra',
  originStory: 'Forged in Rio Grande do Sul, Brazil — crafted for modern kitchens.',
  freeShippingThreshold: 2500,
  deliveryNote: 'Complimentary insured shipping on orders over ₹2,500. Dispatched within 2 business days.',
  consultationText: 'Chat with a Knife Specialist on WhatsApp',
  consultationUrl: 'https://wa.me/910000000000?text=Hello%20Nofentra%20Team%2C%20I%20would%20like%20help%20choosing%20my%20Brazilian%20knife%20collection.',
  selectSizePrompt: 'Please select a size',
  sizeGuideTitle: 'Blade Scale & Culinary Size Guide',
  sizeGuideRows: [
    { size: '3" – 5" Blades', ideal: 'Paring, fruit prep, tomato slicing, and serrated steak table knives' },
    { size: '6" – 7" Blades', ideal: 'Compact nimble chopping, everyday utility prep, and boning control' },
    { size: '8" – 10" Blades', ideal: 'Full chef blades, heavy cleavers, serrated bread knives, and roast slicers' },
    { size: '3-Pc to 7-Pc Sets', ideal: 'Complete kitchen prep blocks, countertop racks, and table service suites' }
  ],
  shippingPolicy:
    'Dispatched within 2 business days in protective blade-sheathed archival packaging. Free insured express delivery on orders above ₹2,500. Unused knives in original packaging qualify for 30-day easy returns.',
  coupons: {
    BRAZIL10: { code: 'BRAZIL10', percent: 10, minSubtotal: 0, label: '10% Welcome Offer' },
    CHEF15: { code: 'CHEF15', percent: 15, minSubtotal: 5000, label: '15% Suite Offer' }
  }
};

window.PRODUCTS = [
  // ================= CHEF & FORGED SERIES =================
  {
    id: 'knife-century-block',
    category: 'century',
    series: 'Century Forged Series',
    shortTitle: 'Century Chef Block',
    title: 'Century 8" Chef Knife & Block Set',
    price: 14990,
    bestSeller: true,
    variantLabel: 'Handle',
    variants: [
      { label: 'Obsidian Polycarbonate', color: '#1e293b', image: 'assets/images/knife-extra-set.webp' },
      { label: 'Forged Suite View', color: '#475569', image: 'assets/images/knives-range.webp' }
    ],
    sizes: ['6" Chef', '8" Chef', '5-Pc Block'],
    gallery: [
      'assets/images/knife-extra-set.webp',
      'assets/images/knife-plenus-1.webp',
      'assets/images/knives-range.webp'
    ],
    desc: 'Forged monoblock DIN 1.4110 high-carbon stainless steel chef knife paired with ergonomic fiberglass-reinforced polycarbonate handle and wooden block.',
    spec: '8" Chef • Forged Block',
    badge: 'Bestseller',
    image: 'assets/images/knife-extra-set.webp',
    studio: false,
    steelType: 'DIN 1.4110 High-Carbon Steel',
    bladeLength: '8" (20 cm) + Block',
    bladeLengthInches: 8,
    handleMaterial: 'Forged Obsidian Polycarbonate',
    weight: '225 g (Chef Blade)',
    bestUse: 'All-Purpose Chopping, Dicing & Countertop Storage',
    hardness: '56–58 HRC',
    quizTags: { style: ['allround', 'heavy'], hand: ['medium', 'large'] },
    boxContents: [
      '8" Forged Century Chef Knife',
      'Brazilian Hardwood Countertop Block',
      '25-Year Authenticity & Care Certificate'
    ],
    upsells: ['knife-carving-fork', 'knife-plenus-trio'],
    warranty: 'Backed by a lifetime craftsmanship pledge and 25-year structural warranty on blade forging and bolster integrity.',
    care: 'Hand wash with warm water and mild soap immediately after use, then dry completely with a soft linen towel.'
  },
  {
    id: 'knife-century-range',
    category: 'century',
    series: 'Century Forged Series',
    shortTitle: 'Century Five-Blade Suite',
    title: 'Century Chef, Cleaver & Slicer Suite',
    price: 19990,
    bestSeller: true,
    variantLabel: 'Finish',
    variants: [
      { label: 'Forged Satin Steel', color: '#94a3b8', image: 'assets/images/knives-range.webp' }
    ],
    sizes: ['3-Piece', '5-Piece'],
    gallery: [
      'assets/images/knives-range.webp',
      'assets/images/knife-plenus-1.webp',
      'assets/images/knife-extra-set.webp'
    ],
    desc: 'Flagship five-blade culinary arsenal forged from German-spec DIN 1.4110 steel — featuring heavy cleaver, 8" chef blade, slicer, boning, and paring knife.',
    spec: '5-Blade Pro Suite',
    badge: 'Pro Suite',
    image: 'assets/images/knives-range.webp',
    studio: false,
    steelType: 'DIN 1.4110 Monoblock Steel',
    bladeLength: '3.5" to 8" Full Suite',
    bladeLengthInches: 8,
    handleMaterial: 'Riveted Polycarbonate & Fiberglass',
    weight: '185 g – 410 g (Set)',
    bestUse: 'Complete Home & Chef Prep Including Cleaving',
    hardness: '56–58 HRC',
    quizTags: { style: ['heavy', 'allround'], hand: ['medium', 'large'] },
    boxContents: [
      '8" Chef Knife & 7" Heavy Cleaver',
      '8" Carving Slicer & 6" Curved Boning Knife',
      '3.5" Paring Blade & Authenticity Card'
    ],
    upsells: ['knife-table-cutlery', 'knife-carving-duo'],
    warranty: '25-year precision guarantee covering blade hardness, full-tang balance, and bolster rivets.',
    care: 'Hand wash and dry promptly. Store on a magnetic strip or wooden block.'
  },
  {
    id: 'knife-mixed-chef',
    category: 'century',
    series: 'Chef Blades Collection',
    shortTitle: 'Artisan Chef Collection',
    title: 'Chef & Utility Multi-Handle Collection',
    price: 9990,
    bestSeller: true,
    variantLabel: 'Handle',
    variants: [
      { label: 'Multi-Handle Assortment', color: '#78350f', image: 'assets/images/knife-plenus-1.webp' },
      { label: 'Crimson Polywood', color: '#92400e', image: 'assets/images/knife-tradicional.webp' },
      { label: 'Natural Hardwood', color: '#b45309', image: 'assets/images/knife-ultracorte.webp' }
    ],
    sizes: ['7"', '8"', '5-Pc Set'],
    gallery: [
      'assets/images/knife-plenus-1.webp',
      'assets/images/knife-tradicional.webp',
      'assets/images/knife-ultracorte.webp'
    ],
    desc: 'Five signature handle finishes — Century forged, Polywood walnut, crimson cured wood, and textured grip polymer — honed to razor sharpness.',
    spec: '5 Handle Series • Stainless',
    badge: 'Bestseller',
    image: 'assets/images/knife-plenus-1.webp',
    studio: false,
    steelType: 'Sub-Zero High-Carbon Stainless',
    bladeLength: '7" & 8" Assorted Chef',
    bladeLengthInches: 8,
    handleMaterial: 'Forged / Polywood / Polymer',
    weight: '165 g – 220 g',
    bestUse: 'Everyday Chopping, Dicing & Mincing',
    hardness: '55–57 HRC',
    quizTags: { style: ['allround'], hand: ['small', 'medium', 'large'] },
    boxContents: ['5 Signature Chef & Utility Blades', 'Care & Honing Guide'],
    upsells: ['knife-polywood-red', 'knife-plenus-trio'],
    warranty: '10-year craftsmanship warranty across blade geometry and handle fastening.',
    care: 'Hand wash recommended to preserve natural wood grain and edge longevity.'
  },

  // ================= POLYWOOD & WOOD =================
  {
    id: 'knife-tradicional-wood',
    category: 'wood',
    series: 'Tradicional Hardwood',
    shortTitle: 'Tradicional Walnut Set',
    title: 'Tradicional 6-Piece Natural Walnut Set',
    price: 6490,
    bestSeller: false,
    variantLabel: 'Wood',
    variants: [
      { label: 'Natural Walnut', color: '#785032', image: 'assets/images/knife-ultracorte.webp' },
      { label: 'Cured Timber', color: '#5c4033', image: 'assets/images/knife-tradicional.webp' }
    ],
    sizes: ['4-Piece', '6-Piece'],
    gallery: [
      'assets/images/knife-ultracorte.webp',
      'assets/images/knife-tradicional.webp',
      'assets/images/knife-pro-22399-068.webp'
    ],
    desc: 'Warm Brazilian walnut handles secured with solid aluminum rivets — cleaver, bread knife, chef blade, slicer, steak & paring blades.',
    spec: '6-Piece • Natural Wood',
    badge: 'Heritage',
    image: 'assets/images/knife-ultracorte.webp',
    studio: false,
    steelType: 'AISI 420 Taper-Ground Steel',
    bladeLength: '3" to 8" Kitchen Suite',
    bladeLengthInches: 8,
    handleMaterial: 'Natural Walnut Hardwood',
    weight: '130 g – 340 g',
    bestUse: 'Family Cooking, Breads & Clean Prep',
    hardness: '54–56 HRC',
    quizTags: { style: ['allround', 'heavy'], hand: ['small', 'medium'] },
    boxContents: ['Heavy Cleaver, 8" Chef & Bread Knife', '7" Slicer, 5" Steak & 3" Paring Blade'],
    upsells: ['knife-carving-fork', 'knife-steak-plate'],
    warranty: '5-year warranty against blade or rivet failure under residential kitchen prep.',
    care: 'Wipe blades clean after slicing acidic produce and towel dry immediately.'
  },
  {
    id: 'knife-polywood-red',
    category: 'wood',
    series: 'Polywood Treated Wood',
    shortTitle: 'Polywood Crimson Set',
    title: 'Polywood Crimson 6-Piece Kitchen Set',
    price: 7990,
    bestSeller: true,
    variantLabel: 'Wood',
    variants: [
      { label: 'Cured Crimson Wood', color: '#7f1d1d', image: 'assets/images/knife-tradicional.webp' },
      { label: 'Walnut Wood', color: '#6b472f', image: 'assets/images/knife-ultracorte.webp' }
    ],
    sizes: ['4-Piece', '6-Piece'],
    gallery: [
      'assets/images/knife-tradicional.webp',
      'assets/images/knife-ultracorte.webp'
    ],
    desc: 'High-temperature resin-cured Brazilian Polywood scales engineered to resist moisture, heat, and warping — paired with heavy cleaver & chef blades.',
    spec: 'Dishwasher-Safe Wood',
    badge: 'Brazilian Icon',
    image: 'assets/images/knife-tradicional.webp',
    studio: false,
    steelType: 'Hardened Brazilian Stainless',
    bladeLength: '3.5" to 8" Kitchen Suite',
    bladeLengthInches: 8,
    handleMaterial: 'Resin-Cured Polywood Timber',
    weight: '145 g – 350 g',
    bestUse: 'Heavy Daily Prep & Moisture-Safe Durability',
    hardness: '55 HRC',
    quizTags: { style: ['allround', 'heavy'], hand: ['medium', 'large'] },
    boxContents: ['6 Polywood Kitchen Knives (Cleaver, Chef, Bread, Boning, Utility, Paring)'],
    upsells: ['knife-table-cutlery', 'knife-carving-duo'],
    warranty: '5-year warranty including moisture and thermal resistance of cured Polywood scales.',
    care: 'Dishwasher safe on top rack, though hand drying preserves edge sharpness longest.'
  },
  {
    id: 'knife-dynamic-prep-flat',
    category: 'wood',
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
    weight: '115 g – 175 g',
    bestUse: 'Everyday Vegetable, Bread & Fruit Prep',
    hardness: '54 HRC',
    quizTags: { style: ['allround', 'precision'], hand: ['small', 'medium'] },
    boxContents: ['8" Bread Knife, 8" Chef Knife, 5" Tomato Serrated & 3.5" Paring Blade'],
    upsells: ['knife-steak-plate', 'knife-plenus-trio'],
    warranty: '5-year structural warranty on stainless steel blades and wood handle rivets.',
    care: 'Hand wash with warm water and wipe dry with a linen cloth.'
  },
  {
    id: 'knife-pro-dynamic-slicer',
    category: 'wood',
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
    desc: 'Feather-balanced solo chef blade with deep knuckle clearance and natural wood handle for nimble chopping, dicing, and herb mincing.',
    spec: '8" Chef • Taper Ground',
    badge: 'Bestseller',
    image: 'assets/images/knife-pro-dynamic-1.webp',
    studio: false,
    steelType: 'Hardened Taper Stainless',
    bladeLength: '8" (20 cm)',
    bladeLengthInches: 8,
    handleMaterial: 'Natural Beechwood',
    weight: '162 g',
    bestUse: 'Effortless Rock Chopping & Vegetable Prep',
    hardness: '55 HRC',
    quizTags: { style: ['allround', 'precision'], hand: ['small', 'medium', 'large'] },
    boxContents: ['8" Dynamic Wood Chef Knife', 'Protective Tip Guard'],
    upsells: ['knife-plenus-trio', 'knife-carving-fork'],
    warranty: '5-year manufacturing guarantee on blade edge and triple-rivet assembly.',
    care: 'Wash by hand with gentle detergent and avoid soaking wood handles.'
  },
  {
    id: 'knife-pro-butcher-slicer',
    category: 'wood',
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
    badge: 'Slicer',
    image: 'assets/images/knife-pro-22902.webp',
    studio: false,
    steelType: 'Tempered Stainless Steel',
    bladeLength: '8" (20 cm)',
    bladeLengthInches: 8,
    handleMaterial: 'Natural Beechwood',
    weight: '158 g',
    bestUse: 'Clean Thin Slicing & Boneless Cuts',
    hardness: '54–55 HRC',
    quizTags: { style: ['heavy', 'carving'], hand: ['medium', 'large'] },
    boxContents: ['8" Wood Slicing Knife'],
    upsells: ['knife-pro-dynamic-slicer', 'knife-carving-fork'],
    warranty: '5-year craftsmanship warranty.',
    care: 'Hand wash and dry immediately; hone periodically.'
  },
  {
    id: 'knife-pro-slate-set',
    category: 'wood',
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
    weight: '110 g – 170 g',
    bestUse: 'Compact Everyday Drawer Upgrade',
    hardness: '54 HRC',
    quizTags: { style: ['allround'], hand: ['small', 'medium'] },
    boxContents: ['Bread, Chef, Utility & Paring Knives'],
    upsells: ['knife-table-cutlery'],
    warranty: '5-year warranty covering steel tempering and wood handle attachment.',
    care: 'Hand wash only; store dry on a wooden block or tray.'
  },

  // ================= EVERYDAY PREP =================
  {
    id: 'knife-plenus-full',
    category: 'daily',
    series: 'Plenus Everyday Series',
    shortTitle: 'Plenus Seven-Piece',
    title: 'Plenus 7-Piece Cleaver & Prep Collection',
    price: 4990,
    bestSeller: true,
    variantLabel: 'Grip',
    variants: [
      { label: 'Matte Slate Polymer', color: '#334155', image: 'assets/images/knives-polywood.webp' }
    ],
    sizes: ['5-Piece', '7-Piece'],
    gallery: [
      'assets/images/knives-polywood.webp',
      'assets/images/knife-plenus-2.webp'
    ],
    desc: 'Lightweight ergonomic polypropylene handles paired with precision-ground cleaver, chef, bread, utility, steak, and fruit knives.',
    spec: '7-Piece • Polymer Grip',
    badge: 'Complete Kit',
    image: 'assets/images/knives-polywood.webp',
    studio: false,
    steelType: 'Precision Stamped Stainless',
    bladeLength: '3" to 8" Full Collection',
    bladeLengthInches: 8,
    handleMaterial: 'Textured Slate Polymer',
    weight: '85 g – 295 g',
    bestUse: 'Low-Maintenance Daily Prep & Dishwasher Care',
    hardness: '54 HRC',
    quizTags: { style: ['allround', 'heavy'], hand: ['small', 'medium', 'large'] },
    boxContents: ['7 Essential Prep Knives Including Cleaver & Chef'],
    upsells: ['knife-carving-fork', 'knife-plenus-trio'],
    warranty: '5-year warranty on heat-treated blades and hygienic molded handles.',
    care: 'Dishwasher safe; wipe dry immediately after cycle completes.'
  },
  {
    id: 'knife-plenus-trio',
    category: 'daily',
    series: 'Plenus Everyday Series',
    shortTitle: 'Plenus Fruit Trio',
    title: 'Plenus 3-Piece Fruit & Tomato Trio',
    price: 1490,
    bestSeller: false,
    variantLabel: 'Grip',
    variants: [
      { label: 'Matte Slate Polymer', color: '#334155', image: 'assets/images/knife-plenus-2.webp' }
    ],
    sizes: ['3-Piece'],
    gallery: [
      'assets/images/knife-plenus-2.webp',
      'assets/images/knives-polywood.webp'
    ],
    desc: 'Compact everyday trio featuring serrated tomato knife, utility knife, and precision paring blade for effortless peeling and slicing.',
    spec: '3-Piece • Everyday',
    badge: 'Essential',
    image: 'assets/images/knife-plenus-2.webp',
    studio: false,
    steelType: 'Stamped High-Carbon Stainless',
    bladeLength: '3" to 5"',
    bladeLengthInches: 5,
    handleMaterial: 'Ergonomic Matte Polymer',
    weight: '42 g – 68 g',
    bestUse: 'Delicate Fruit, Tomato & Herb Prep',
    hardness: '54 HRC',
    quizTags: { style: ['precision'], hand: ['small', 'medium'] },
    boxContents: ['5" Serrated Tomato Knife, 4.5" Utility & 3" Paring Knife'],
    upsells: ['knife-pro-dynamic-slicer', 'knife-century-block'],
    warranty: '5-year blade and handle warranty.',
    care: 'Dishwasher safe; avoid abrasive scouring pads.'
  },
  {
    id: 'knife-ecom-steak',
    category: 'daily',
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
    desc: 'Micro-serrated Brazilian multipurpose wood-handle blade engineered for effortless crust, citrus, and table slicing.',
    spec: '5" Serrated • Single',
    badge: 'Value',
    image: 'assets/images/knife-ecom-set.webp',
    studio: true,
    steelType: 'Micro-Serrated Stainless',
    bladeLength: '5" (12.5 cm)',
    bladeLengthInches: 5,
    handleMaterial: 'Natural Riveted Wood',
    weight: '55 g',
    bestUse: 'Citrus, Crusts & Everyday Utility Cutting',
    hardness: '54 HRC',
    quizTags: { style: ['precision', 'carving'], hand: ['small', 'medium'] },
    boxContents: ['5" Serrated Steak & Utility Knife'],
    upsells: ['knife-plenus-trio', 'knife-table-cutlery'],
    warranty: '3-year residential warranty.',
    care: 'Hand wash recommended.'
  },

  // ================= CARVING & TABLE SETS =================
  {
    id: 'knife-churrasco-board',
    category: 'table',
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
    weight: '110 g – 215 g',
    bestUse: 'Roast Slicing, BBQ Brisket & Crusty Loaves',
    hardness: '55–56 HRC',
    quizTags: { style: ['carving', 'heavy'], hand: ['medium', 'large'] },
    boxContents: ['9" Roast Slicer, 8" Bread Knife, 5" Steak & 3.5" Utility Knife'],
    upsells: ['knife-carving-fork', 'knife-table-cutlery'],
    warranty: '5-year warranty on stainless blades and riveted hardwood handles.',
    care: 'Rinse gently after carving and dry promptly with a soft cloth.'
  },
  {
    id: 'knife-pro-naturholz',
    category: 'table',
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
    weight: '105 g – 205 g',
    bestUse: 'Tableside Carving & Artisan Hosting',
    hardness: '55 HRC',
    quizTags: { style: ['carving'], hand: ['medium'] },
    boxContents: ['Carving Slicer, Bread, Utility & Steak Knives'],
    upsells: ['knife-carving-fork'],
    warranty: '5-year residential and hospitality warranty.',
    care: 'Hand wash and dry immediately after use.'
  },
  {
    id: 'knife-carving-duo',
    category: 'table',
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
    weight: '185 g (Slicer) / 145 g (Fork)',
    bestUse: 'Grill Plating, Steaks & Sunday Roasts',
    hardness: '55 HRC',
    quizTags: { style: ['carving'], hand: ['medium', 'large'] },
    boxContents: ['Two-Prong Carving Fork, 8.5" Roast Slicer & 2 Steak Knives'],
    upsells: ['knife-table-cutlery'],
    warranty: '5-year structural guarantee.',
    care: 'Hand wash and towel dry.'
  },
  {
    id: 'knife-carving-fork',
    category: 'table',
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
    weight: '145 g',
    bestUse: 'Anchoring Roasts & BBQ Grill Transfer',
    hardness: 'Forged Tines',
    quizTags: { style: ['carving'], hand: ['medium', 'large'] },
    boxContents: ['30 cm Stainless & Hardwood Carving Fork'],
    upsells: ['knife-churrasco-board'],
    warranty: '5-year structural guarantee.',
    care: 'Hand wash and towel dry.'
  },
  {
    id: 'knife-steak-plate',
    category: 'table',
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
    desc: 'Micro-serrated stainless table blade with warm riveted wood grip crafted for steakhouse dining and home entertaining.',
    spec: '5" Serrated • Tableware',
    badge: 'Dining',
    image: 'assets/images/knife-pro-22330.webp',
    studio: false,
    steelType: 'Micro-Serrated Stainless',
    bladeLength: '5" (12.5 cm)',
    bladeLengthInches: 5,
    handleMaterial: 'Natural Riveted Hardwood',
    weight: '62 g',
    bestUse: 'Grilled Meats & Table Dining Service',
    hardness: '54 HRC',
    quizTags: { style: ['carving', 'precision'], hand: ['small', 'medium'] },
    boxContents: ['Artisanal Steak Knife (or Multi-Pack by Size)'],
    upsells: ['knife-table-cutlery'],
    warranty: '5-year tableware finish warranty.',
    care: 'Hand wash gently and dry immediately.'
  },
  {
    id: 'knife-table-cutlery',
    category: 'table',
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
    badge: 'Bestseller',
    image: 'assets/images/knife-pro-22399-018.webp',
    studio: false,
    steelType: 'Mirror-Polished Stainless',
    bladeLength: 'Full Place Setting',
    bladeLengthInches: 5,
    handleMaterial: 'Natural Beechwood',
    weight: '240 g (4-Pc Setting)',
    bestUse: 'Warm Everyday & Dinner Party Tablescapes',
    hardness: 'Table Grade',
    quizTags: { style: ['carving'], hand: ['small', 'medium'] },
    boxContents: ['Serrated Table Knife, Dinner Fork, Tablespoon & Teaspoon'],
    upsells: ['knife-botanical-table'],
    warranty: '5-year tableware finish warranty.',
    care: 'Hand wash gently and dry immediately to keep wood luster rich.'
  },
  {
    id: 'knife-linen-cutlery',
    category: 'table',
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
    spec: '4-Pc Table Set',
    badge: 'Dining Suite',
    image: 'assets/images/knife-pro-7100.webp',
    studio: false,
    steelType: 'Tempered Mirror Stainless',
    bladeLength: 'Table Service Suite',
    bladeLengthInches: 5,
    handleMaterial: 'Riveted Natural Hardwood',
    weight: '250 g (Set)',
    bestUse: 'Elevated Entertaining & Boutique Dining',
    hardness: 'Dining Grade',
    quizTags: { style: ['carving'], hand: ['small', 'medium'] },
    boxContents: ['4-Piece Linen Service Cutlery Set'],
    upsells: ['knife-churrasco-board'],
    warranty: '5-year commercial and home dining warranty.',
    care: 'Hand wash and towel dry promptly.'
  },
  {
    id: 'knife-botanical-table',
    category: 'table',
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
    badge: 'Tableware',
    image: 'assets/images/knife-pro-montagem.webp',
    studio: false,
    steelType: 'Stay-Sharp Serrated Steel',
    bladeLength: 'Table Setting Suite',
    bladeLengthInches: 5,
    handleMaterial: 'Natural Riveted Wood',
    weight: '260 g (Set)',
    bestUse: 'Outdoor Patio Dining & Ceramic Tableware',
    hardness: 'Dining Grade',
    quizTags: { style: ['carving'], hand: ['small', 'medium'] },
    boxContents: ['Steak Knives & Matching Forks'],
    upsells: ['knife-carving-duo'],
    warranty: '5-year dining service guarantee.',
    care: 'Hand wash after dining and wipe dry.'
  }
];

window.NOFENTRA_DEFAULT_CONFIG = JSON.parse(JSON.stringify(window.PDP_CONFIG));
window.NOFENTRA_DEFAULT_PRODUCTS = JSON.parse(JSON.stringify(window.PRODUCTS));

window.NofentraStore = {
  CATALOG_KEY: 'nofentra_catalog_v1',
  CONFIG_KEY: 'nofentra_config_v1',

  init() {
    try {
      const savedCfg = localStorage.getItem(this.CONFIG_KEY);
      if (savedCfg) {
        const parsed = JSON.parse(savedCfg);
        if (parsed && typeof parsed === 'object') {
          Object.assign(window.PDP_CONFIG, parsed);
          if (parsed.coupons) window.PDP_CONFIG.coupons = parsed.coupons;
        }
      }
      const savedCat = localStorage.getItem(this.CATALOG_KEY);
      if (savedCat) {
        const list = JSON.parse(savedCat);
        if (Array.isArray(list) && list.length) {
          window.PRODUCTS = list;
        }
      }
    } catch {
      /* ignore corrupt storage */
    }
  },

  saveCatalog(list) {
    if (!Array.isArray(list)) return;
    window.PRODUCTS = list;
    localStorage.setItem(this.CATALOG_KEY, JSON.stringify(list));
  },

  resetCatalog() {
    localStorage.removeItem(this.CATALOG_KEY);
    window.PRODUCTS = JSON.parse(JSON.stringify(window.NOFENTRA_DEFAULT_PRODUCTS));
    return window.PRODUCTS;
  },

  saveConfig(next) {
    Object.assign(window.PDP_CONFIG, next);
    localStorage.setItem(this.CONFIG_KEY, JSON.stringify(window.PDP_CONFIG));
    return window.PDP_CONFIG;
  },

  resetConfig() {
    localStorage.removeItem(this.CONFIG_KEY);
    window.PDP_CONFIG = JSON.parse(JSON.stringify(window.NOFENTRA_DEFAULT_CONFIG));
    return window.PDP_CONFIG;
  }
};

window.NofentraStore.init();

window.NofentraOrders = {
  KEY: 'nofentra_orders_v1',

  _seed() {
    return [
      {
        ref: 'NOF-841920',
        createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
        name: 'Arjun Menon',
        phone: '+91 98470 42118',
        address: 'Panampilly Nagar, Kochi, Kerala (682036)',
        payment: 'UPI',
        status: 'Engraving',
        total: 14990,
        items: [{ id: 'knife-century-block', title: 'Century Chef Block', variant: 'Obsidian Polycarbonate', size: '8" Chef', engraving: 'Chef Arjun', qty: 1, price: 14990 }]
      },
      {
        ref: 'NOF-841804',
        createdAt: new Date(Date.now() - 86400000).toISOString(),
        name: 'Riya Deshmukh',
        phone: '+91 98201 77431',
        address: 'Koregaon Park, Pune, Maharashtra (411001)',
        payment: 'Card',
        status: 'Shipped',
        total: 7990,
        items: [{ id: 'knife-polywood-red', title: 'Polywood Crimson Set', variant: 'Cured Crimson Wood', size: '6-Piece', engraving: '', qty: 1, price: 7990 }]
      },
      {
        ref: 'NOF-841612',
        createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
        name: 'Vikram Nair',
        phone: '+91 99451 60329',
        address: 'Indiranagar 100ft Rd, Bengaluru (560038)',
        payment: 'COD',
        status: 'Pending',
        total: 3980,
        items: [{ id: 'knife-dynamic-chef', title: 'Dynamic Chef Knife', variant: 'Acacia Wood', size: '8" Blade', engraving: 'VN Atelier', qty: 2, price: 1990 }]
      }
    ];
  },

  list() {
    try {
      const raw = localStorage.getItem(this.KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
      const seeded = this._seed();
      localStorage.setItem(this.KEY, JSON.stringify(seeded));
      return seeded;
    } catch {
      return [];
    }
  },

  save(orders) {
    localStorage.setItem(this.KEY, JSON.stringify(orders || []));
  },

  record({ ref, name, phone, address, payment, items, totals }) {
    const orders = this.list();
    orders.unshift({
      ref,
      createdAt: new Date().toISOString(),
      name,
      phone,
      address,
      payment,
      status: 'Pending',
      total: totals?.total || 0,
      items: (items || []).map((i) => ({
        id: i.id,
        title: i.title,
        variant: i.variant || '',
        size: i.size || '',
        engraving: i.engraving || '',
        qty: i.qty || 1,
        price: i.price || 0
      }))
    });
    this.save(orders);
    return orders;
  },

  updateStatus(ref, status) {
    const orders = this.list().map((o) => (o.ref === ref ? { ...o, status } : o));
    this.save(orders);
    return orders;
  },

  remove(ref) {
    const orders = this.list().filter((o) => o.ref !== ref);
    this.save(orders);
    return orders;
  }
};

window.NofentraCart = {
  KEY: 'nofentra_cart_v4',
  COUPON_KEY: 'nofentra_coupon_v1',
  ENGRAVING_KEY: 'nofentra_engraving_v1',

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
  },
  add({ product, variant = '', size = '', engraving = '' }) {
    const items = this.get();
    const cleanEngraving = (engraving || this.getSavedEngraving() || '').trim();
    const key = `${product.id}::${variant}::${size}::${cleanEngraving}`;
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
        engraving: cleanEngraving,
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
  subtotal() {
    return this.get().reduce((sum, i) => sum + (i.price || 0) * (i.qty || 1), 0);
  },
  getSavedEngraving() {
    return localStorage.getItem(this.ENGRAVING_KEY) || '';
  },
  setSavedEngraving(text) {
    const clean = (text || '').trim().slice(0, 18);
    if (clean) localStorage.setItem(this.ENGRAVING_KEY, clean);
    else localStorage.removeItem(this.ENGRAVING_KEY);
    return clean;
  },
  getCoupon() {
    const code = (localStorage.getItem(this.COUPON_KEY) || '').toUpperCase().trim();
    return window.PDP_CONFIG?.coupons?.[code] || null;
  },
  applyCoupon(rawCode) {
    const code = (rawCode || '').toUpperCase().trim();
    if (!code) {
      localStorage.removeItem(this.COUPON_KEY);
      return { ok: true, message: '' };
    }
    const cfg = window.PDP_CONFIG?.coupons?.[code];
    if (!cfg) return { ok: false, message: 'Invalid code. Try BRAZIL10 or CHEF15.' };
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
  }
};
