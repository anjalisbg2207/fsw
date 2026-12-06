// Shared Product Catalog & Interactive Call-List Logic for FAMILY SHOPPING WORLD
const CATEGORIES = [
  {
    id: "beverages",
    name: "Beverages, Tea & Coffee",
    products: [
      { id: "bev-1", brand: "Kinley", name: "Kinley Soda", pack: "750 ML", price: 20, mrp: null, discount: null, visual: "soda" },
      { id: "bev-2", brand: "Real", name: "Real Fruit Power Apple Juice", pack: "1 L", price: 103, mrp: 108, discount: "5% off", visual: "juice-red" },
      { id: "bev-3", brand: "Real", name: "Real Fruit Power Cranberry Juice", pack: "1 L", price: 135, mrp: 140, discount: "4% off", visual: "juice-berry" },
      { id: "bev-4", brand: "Real", name: "Real Fruit Power Litchi Juice", pack: "1 L", price: 115, mrp: 120, discount: "4% off", visual: "juice-pink" },
      { id: "bev-5", brand: "Real", name: "Real Fruit Power Alphonso Mango Nectar", pack: "1 L", price: 105, mrp: 110, discount: "5% off", visual: "juice-mango" },
      { id: "bev-6", brand: "Real", name: "Real Fruit Power Mixed Fruit Juice", pack: "1 L", price: 120, mrp: 125, discount: "4% off", visual: "juice-mixed" },
      { id: "bev-7", brand: "Real", name: "Real Fruit Power Orange Juice", pack: "1 L", price: 120, mrp: 125, discount: "4% off", visual: "juice-orange" },
      { id: "bev-8", brand: "Real", name: "Real Fruit Power Pineapple Juice", pack: "1 L", price: 130, mrp: 135, discount: "4% off", visual: "juice-pineapple" },
      { id: "bev-9", brand: "Real", name: "Real Fruit Power Pomegranate Juice", pack: "1 L", price: 120, mrp: 125, discount: "4% off", visual: "juice-berry" },
      { id: "bev-10", brand: "Red Bull", name: "Red Bull Energy Drink", pack: "250 ML", price: 125, mrp: null, discount: null, visual: "energy-can" }
    ]
  },
  {
    id: "sweets",
    name: "Chocolates, Sweets & Bakery",
    products: [
      { id: "swt-1", brand: "Anmol", name: "Anmol Elaichi Soan Papdi", pack: "200 G", price: 65, mrp: 70, discount: "7% off", visual: "sweet-soan" },
      { id: "swt-2", brand: "Anmol", name: "Anmol Gulab Jamun (Box)", pack: "1 PC", price: 210, mrp: 230, discount: "9% off", visual: "sweet-gulab" },
      { id: "swt-3", brand: "Anmol", name: "Anmol Rasgulla (Box)", pack: "1 PC", price: 210, mrp: 230, discount: "9% off", visual: "sweet-rasgulla" },
      { id: "swt-4", brand: "Haldiram's", name: "Haldiram's Agra Taj Petha", pack: "200 G", price: 65, mrp: null, discount: null, visual: "sweet-petha" },
      { id: "swt-5", brand: "MTR", name: "MTR Classic Coconut Burfi", pack: "200 G", price: 220, mrp: 250, discount: "12% off", visual: "sweet-burfi" },
      { id: "swt-6", brand: "Royal", name: "Royal Panchmewa Dry Fruit Mix", pack: "1 PACK", price: 80, mrp: 100, discount: "20% off", visual: "dry-fruits" }
    ]
  },
  {
    id: "cooking",
    name: "Cooking Essentials",
    products: [
      { id: "cook-1", brand: "Aashirvaad", name: "Aashirvaad High Fibre Atta with Multigrains", pack: "5 KG", price: 365, mrp: 388, discount: "6% off", visual: "atta-multi" },
      { id: "cook-2", brand: "Aashirvaad", name: "Aashirvaad Select Sharbati Atta", pack: "1 KG", price: 77, mrp: 79, discount: "3% off", visual: "atta-select" }
    ]
  },
  {
    id: "dairy",
    name: "Dairy, Bread & Eggs",
    products: [
      { id: "dairy-1", brand: "Amul", name: "Amul Pure Milk Cheese Slices", pack: "100 G", price: 82, mrp: null, discount: null, visual: "cheese-slices" }
    ]
  },
  {
    id: "home",
    name: "Home Essentials",
    products: [
      { id: "home-1", brand: "Festive Lights", name: "12 LED RGB Party Light with Remote", pack: "1 PC", price: 450, mrp: 584, discount: "23% off", visual: "light-rgb" },
      { id: "home-2", brand: "Festive Lights", name: "Butterfly String Light", pack: "1 PC", price: 750, mrp: 915, discount: "18% off", visual: "light-butterfly" },
      { id: "home-3", brand: "Festive Lights", name: "Frosted LED Light, Medium", pack: "1 PC", price: 380, mrp: 494, discount: "23% off", visual: "light-frosted" },
      { id: "home-4", brand: "Festive Lights", name: "LED Rope Light", pack: "1 PC", price: 480, mrp: 623, discount: "23% off", visual: "light-rope" },
      { id: "home-5", brand: "Festive Lights", name: "Leaf Curtain Light", pack: "1 PC", price: 650, mrp: 833, discount: "22% off", visual: "light-leaf" },
      { id: "home-6", brand: "Festive Lights", name: "Mini Laser Stage Light", pack: "1 PC", price: 600, mrp: 789, discount: "24% off", visual: "light-laser" },
      { id: "home-7", brand: "Festive Lights", name: "Modak String Light", pack: "1 PC", price: 250, mrp: 321, discount: "22% off", visual: "light-modak" },
      { id: "home-8", brand: "Festive Lights", name: "Star Curtain Light", pack: "1 PC", price: 499, mrp: 648, discount: "23% off", visual: "light-star" }
    ]
  },
  {
    id: "icecream",
    name: "Ice Creams & Frozen Desserts",
    products: [
      { id: "ice-1", brand: "Amul", name: "Amul Aamras Kulfi", pack: "60 ML", price: 20, mrp: null, discount: null, visual: "kulfi-mango" },
      { id: "ice-2", brand: "Amul", name: "Amul Asli Aam", pack: "60 ML", price: 20, mrp: null, discount: null, visual: "kulfi-mango" },
      { id: "ice-3", brand: "Amul", name: "Amul Badshahi Kulfi", pack: "60 ML", price: 25, mrp: null, discount: null, visual: "kulfi-kesar" },
      { id: "ice-4", brand: "Amul", name: "Amul Butterscotch Gold Ice Cream Cup", pack: "125 ML", price: 35, mrp: null, discount: null, visual: "cup-gold" },
      { id: "ice-5", brand: "Amul", name: "Amul Butterscotch Gold Ice Cream Tub", pack: "1 L", price: 215, mrp: null, discount: null, visual: "tub-gold" },
      { id: "ice-6", brand: "Amul", name: "Amul Butterscotch Ice Cream Cup", pack: "100 ML", price: 20, mrp: null, discount: null, visual: "cup-gold" },
      { id: "ice-7", brand: "Amul", name: "Amul Butterscotch Tricone Ice Cream", pack: "120 ML", price: 35, mrp: null, discount: null, visual: "cone-butter" },
      { id: "ice-8", brand: "Amul", name: "Amul Choco Almond N Kesar Badam Ice Cream Tub", pack: "1 L", price: 230, mrp: null, discount: null, visual: "tub-choco" },
      { id: "ice-9", brand: "Amul", name: "Amul Choco Chip Tub", pack: "1 L", price: 230, mrp: null, discount: null, visual: "tub-choco" },
      { id: "ice-10", brand: "Amul", name: "Amul Choco Vanilla Tricone", pack: "120 ML", price: 30, mrp: null, discount: null, visual: "cone-choco" },
      { id: "ice-11", brand: "Amul", name: "Amul Falooda Jumbo Cup", pack: "125 ML", price: 40, mrp: null, discount: null, visual: "cup-rose" },
      { id: "ice-12", brand: "Amul", name: "Amul Frostik", pack: "70 ML", price: 35, mrp: null, discount: null, visual: "bar-choco" },
      { id: "ice-13", brand: "Amul", name: "Amul Jumbo Choco Brownie Tricone", pack: "150 ML", price: 60, mrp: null, discount: null, visual: "cone-choco" },
      { id: "ice-14", brand: "Amul", name: "Amul Kaju Malai Kulfi", pack: "60 ML", price: 20, mrp: null, discount: null, visual: "kulfi-kesar" },
      { id: "ice-15", brand: "Amul", name: "Amul King Alphonso Ice Cream Jumbo Cup", pack: "125 ML", price: 35, mrp: null, discount: null, visual: "cup-gold" },
      { id: "ice-16", brand: "Amul", name: "Amul Mango Duetz", pack: "60 ML", price: 15, mrp: null, discount: null, visual: "kulfi-mango" },
      { id: "ice-17", brand: "Amul", name: "Amul Nolen Gur Cup", pack: "100 ML", price: 20, mrp: null, discount: null, visual: "cup-gold" },
      { id: "ice-18", brand: "Amul", name: "Amul Rajasthani Kewda Kulfi", pack: "60 ML", price: 20, mrp: null, discount: null, visual: "kulfi-pista" },
      { id: "ice-19", brand: "Amul", name: "Amul Rajbhog Kulfi", pack: "60 ML", price: 30, mrp: null, discount: null, visual: "kulfi-kesar" },
      { id: "ice-20", brand: "Amul", name: "Amul Rajbhog Tub", pack: "1 L", price: 300, mrp: null, discount: null, visual: "tub-gold" },
      { id: "ice-21", brand: "Amul", name: "Amul Sugar Free Vanilla Cup", pack: "125 ML", price: 40, mrp: null, discount: null, visual: "cup-vanilla" },
      { id: "ice-22", brand: "Amul", name: "Amul Tru Tender Coconut Ice Cream Cup", pack: "125 ML", price: 40, mrp: null, discount: null, visual: "cup-vanilla" },
      { id: "ice-23", brand: "Amul", name: "Amul Tru Tender Coconut Ice Cream Tub", pack: "1 L", price: 275, mrp: null, discount: null, visual: "tub-vanilla" },
      { id: "ice-24", brand: "Amul", name: "Amul Two in One Cup", pack: "100 ML", price: 15, mrp: null, discount: null, visual: "cup-rose" }
    ]
  },
  {
    id: "personal",
    name: "Personal Care & Beauty",
    products: [
      { id: "pc-1", brand: "Colgate", name: "Colgate Cibaca Anticavity Toothpaste", pack: "175 G", price: 67, mrp: 68, discount: "1% off", visual: "paste-blue" },
      { id: "pc-2", brand: "Colgate", name: "Colgate Herbal Toothpaste", pack: "100 G", price: 91, mrp: 93, discount: "2% off", visual: "paste-green" },
      { id: "pc-3", brand: "Colgate", name: "Colgate MaxFresh Charcoal Toothpaste", pack: "65 G", price: 77, mrp: 79, discount: "3% off", visual: "paste-charcoal" },
      { id: "pc-4", brand: "Colgate", name: "Colgate Swarna Vedshakti Toothpaste", pack: "140 G", price: 87, mrp: 89, discount: "2% off", visual: "paste-gold" },
      { id: "pc-5", brand: "Colgate", name: "Colgate Total Charcoal Deep Clean Toothpaste", pack: "120 G", price: 205, mrp: 209, discount: "2% off", visual: "paste-charcoal" },
      { id: "pc-6", brand: "Colgate", name: "Colgate Total Charcoal Deep Clean Toothpaste", pack: "150 G", price: 250, mrp: 260, discount: "4% off", visual: "paste-charcoal" },
      { id: "pc-7", brand: "Colgate", name: "Colgate Visible White Toothpaste", pack: "50 G", price: 87, mrp: 89, discount: "2% off", visual: "paste-red" },
      { id: "pc-8", brand: "Colgate", name: "Colgate Visible White O2 Whitening Toothpaste", pack: "25 G", price: 140, mrp: 144, discount: "3% off", visual: "paste-red" },
      { id: "pc-9", brand: "Dabur", name: "Dabur Red Paste", pack: "36 G", price: 20, mrp: null, discount: null, visual: "paste-red" },
      { id: "pc-10", brand: "Nivea", name: "Nivea Aloe Hydration Body Lotion", pack: "200 ML", price: 260, mrp: 274, discount: "5% off", visual: "lotion-aloe" },
      { id: "pc-11", brand: "Sunsilk", name: "Sunsilk Coconut Water & Aloe Vera Volume Shampoo", pack: "195 ML", price: 193, mrp: 199, discount: "3% off", visual: "shampoo-teal" },
      { id: "pc-12", brand: "Sunsilk", name: "Sunsilk Lusciously Thick & Long Shampoo", pack: "80 ML", price: 53, mrp: 54, discount: "2% off", visual: "shampoo-pink" },
      { id: "pc-13", brand: "Sunsilk", name: "Sunsilk Onion & Jojoba Oil Hairfall Shampoo", pack: "195 ML", price: 180, mrp: 186, discount: "3% off", visual: "shampoo-rose" }
    ]
  }
];

function getProductThumbnailSVG(visual) {
  const visuals = {
    "soda": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#EFF6FF"/><rect x="31" y="12" width="18" height="6" rx="2" fill="#1D4ED8"/><path d="M29 22h22l3 10v32a4 4 0 0 1-4 4H30a4 4 0 0 1-4-4V32l3-10z" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/><rect x="27" y="36" width="26" height="14" fill="#1E40AF"/><text x="40" y="46" font-size="7" font-weight="bold" fill="#FFF" text-anchor="middle">SODA</text></svg>`,
    "juice-red": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#FEF2F2"/><rect x="24" y="16" width="32" height="50" rx="5" fill="#DC2626"/><rect x="34" y="11" width="12" height="5" rx="1.5" fill="#15803D"/><circle cx="40" cy="44" r="10" fill="#FCA5A5"/><text x="40" y="30" font-size="8" font-weight="800" fill="#FFF" text-anchor="middle">Real</text></svg>`,
    "juice-berry": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#FDF2F8"/><rect x="24" y="16" width="32" height="50" rx="5" fill="#9D174D"/><rect x="34" y="11" width="12" height="5" rx="1.5" fill="#15803D"/><circle cx="37" cy="45" r="6" fill="#F472B6"/><circle cx="44" cy="47" r="5" fill="#DB2777"/><text x="40" y="30" font-size="8" font-weight="800" fill="#FFF" text-anchor="middle">Real</text></svg>`,
    "juice-pink": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#FFF1F2"/><rect x="24" y="16" width="32" height="50" rx="5" fill="#E11D48"/><rect x="34" y="11" width="12" height="5" rx="1.5" fill="#15803D"/><circle cx="40" cy="45" r="9" fill="#FFE4E6"/><text x="40" y="30" font-size="8" font-weight="800" fill="#FFF" text-anchor="middle">Real</text></svg>`,
    "juice-mango": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#FFFBEB"/><rect x="24" y="16" width="32" height="50" rx="5" fill="#F59E0B"/><rect x="34" y="11" width="12" height="5" rx="1.5" fill="#15803D"/><ellipse cx="40" cy="45" rx="9" ry="7" fill="#FEF08A"/><text x="40" y="30" font-size="8" font-weight="800" fill="#78350F" text-anchor="middle">Real</text></svg>`,
    "juice-mixed": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#ECFDF5"/><rect x="24" y="16" width="32" height="50" rx="5" fill="#059669"/><rect x="34" y="11" width="12" height="5" rx="1.5" fill="#F59E0B"/><circle cx="36" cy="45" r="6" fill="#FBBF24"/><circle cx="44" cy="46" r="6" fill="#F87171"/><text x="40" y="30" font-size="8" font-weight="800" fill="#FFF" text-anchor="middle">Real</text></svg>`,
    "juice-orange": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#FFF7ED"/><rect x="24" y="16" width="32" height="50" rx="5" fill="#EA580C"/><rect x="34" y="11" width="12" height="5" rx="1.5" fill="#15803D"/><circle cx="40" cy="45" r="9" fill="#FDBA74"/><text x="40" y="30" font-size="8" font-weight="800" fill="#FFF" text-anchor="middle">Real</text></svg>`,
    "juice-pineapple": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#FEFCE8"/><rect x="24" y="16" width="32" height="50" rx="5" fill="#EAB308"/><rect x="34" y="11" width="12" height="5" rx="1.5" fill="#15803D"/><circle cx="40" cy="45" r="9" fill="#FEF9C3"/><text x="40" y="30" font-size="8" font-weight="800" fill="#713F12" text-anchor="middle">Real</text></svg>`,
    "energy-can": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#EFF6FF"/><rect x="28" y="14" width="24" height="52" rx="4" fill="#1E3A8A"/><polygon points="28,18 40,18 40,40 28,40" fill="#E2E8F0"/><polygon points="40,40 52,40 52,62 40,62" fill="#E2E8F0"/><circle cx="40" cy="40" r="6" fill="#EF4444"/></svg>`,
    "sweet-soan": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#FEF3C7"/><rect x="14" y="22" width="52" height="36" rx="6" fill="#D97706"/><rect x="20" y="28" width="40" height="24" rx="3" fill="#FDE68A"/><text x="40" y="43" font-size="8" font-weight="800" fill="#92400E" text-anchor="middle">SOAN PAPDI</text></svg>`,
    "sweet-gulab": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#EFF6FF"/><rect x="18" y="18" width="44" height="44" rx="6" fill="#1E40AF"/><circle cx="34" cy="44" r="7" fill="#9A3412"/><circle cx="46" cy="44" r="7" fill="#7C2D12"/><text x="40" y="30" font-size="7" font-weight="800" fill="#FDE047" text-anchor="middle">GULAB JAMUN</text></svg>`,
    "sweet-rasgulla": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#FEF2F2"/><rect x="18" y="18" width="44" height="44" rx="6" fill="#B91C1C"/><circle cx="34" cy="44" r="7" fill="#FFFBEB"/><circle cx="46" cy="44" r="7" fill="#FEF3C7"/><text x="40" y="30" font-size="7.5" font-weight="800" fill="#FFF" text-anchor="middle">RASGULLA</text></svg>`,
    "sweet-petha": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#F0F9FF"/><rect x="15" y="22" width="50" height="36" rx="5" fill="#0284C7"/><rect x="26" y="35" width="12" height="12" rx="2" fill="#F8FAFC"/><rect x="42" y="35" width="12" height="12" rx="2" fill="#E2E8F0"/><text x="40" y="31" font-size="7.5" font-weight="800" fill="#FFF" text-anchor="middle">TAJ PETHA</text></svg>`,
    "sweet-burfi": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#FAF5FF"/><rect x="16" y="20" width="48" height="40" rx="6" fill="#6B21A8"/><rect x="28" y="36" width="24" height="16" rx="2" fill="#FDE047"/><text x="40" y="31" font-size="7.5" font-weight="800" fill="#FFF" text-anchor="middle">MTR BURFI</text></svg>`,
    "dry-fruits": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#FFFBEB"/><path d="M18 38h44l-6 22H24l-6-22z" fill="#D97706"/><circle cx="30" cy="34" r="6" fill="#B45309"/><circle cx="40" cy="32" r="7" fill="#F59E0B"/><circle cx="50" cy="35" r="6" fill="#78350F"/></svg>`,
    "atta-multi": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#FEF3C7"/><rect x="20" y="14" width="40" height="52" rx="6" fill="#EA580C"/><rect x="25" y="24" width="30" height="16" rx="3" fill="#FEF08A"/><text x="40" y="35" font-size="7" font-weight="800" fill="#9A3412" text-anchor="middle">MULTIGRAIN</text><circle cx="40" cy="51" r="8" fill="#FDE68A"/></svg>`,
    "atta-select": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#FEF9C3"/><rect x="20" y="14" width="40" height="52" rx="6" fill="#CA8A04"/><rect x="25" y="24" width="30" height="16" rx="3" fill="#DC2626"/><text x="40" y="35" font-size="7.5" font-weight="800" fill="#FFF" text-anchor="middle">SELECT</text><circle cx="40" cy="51" r="8" fill="#FEF08A"/></svg>`,
    "cheese-slices": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#FEF9C3"/><rect x="16" y="18" width="48" height="44" rx="5" fill="#FACC15" stroke="#EAB308" stroke-width="2"/><rect x="22" y="24" width="36" height="14" rx="2" fill="#1D4ED8"/><text x="40" y="34" font-size="8" font-weight="800" fill="#FFF" text-anchor="middle">CHEESE</text></svg>`,
    "light-rgb": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#1E1B4B"/><circle cx="40" cy="38" r="18" fill="#312E81" stroke="#818CF8" stroke-width="2"/><circle cx="34" cy="33" r="3.5" fill="#F43F5E"/><circle cx="46" cy="33" r="3.5" fill="#10B981"/><circle cx="34" cy="43" r="3.5" fill="#38BDF8"/><circle cx="46" cy="43" r="3.5" fill="#FBBF24"/><path d="M26 58h28" stroke="#94A3B8" stroke-width="3" stroke-linecap="round"/></svg>`,
    "light-butterfly": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#27170A"/><path d="M16 18h48" stroke="#F59E0B" stroke-width="2"/><path d="M26 18v18M40 18v26M54 18v16" stroke="#FCD34D" stroke-width="1.5"/><circle cx="26" cy="38" r="5" fill="#FBBF24"/><circle cx="40" cy="46" r="6" fill="#F59E0B"/><circle cx="54" cy="36" r="5" fill="#FBBF24"/></svg>`,
    "light-frosted": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#0F172A"/><ellipse cx="40" cy="40" rx="22" ry="12" fill="none" stroke="#94A3B8" stroke-width="2.5"/><circle cx="24" cy="35" r="3.5" fill="#34D399"/><circle cx="35" cy="29" r="3.5" fill="#F43F5E"/><circle cx="48" cy="30" r="3.5" fill="#60A5FA"/><circle cx="56" cy="40" r="3.5" fill="#FBBF24"/><circle cx="40" cy="51" r="3.5" fill="#A78BFA"/></svg>`,
    "light-rope": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#1E293B"/><path d="M22 46c0-14 36-14 36 0s-36 14-36 0z" fill="none" stroke="#38BDF8" stroke-width="4"/><path d="M26 36c6-10 26-10 30 2" fill="none" stroke="#F472B6" stroke-width="3.5"/></svg>`,
    "light-leaf": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#064E3B"/><path d="M24 16v48M40 16v48M56 16v48" stroke="#A7F3D0" stroke-width="1.5"/><circle cx="24" cy="28" r="3" fill="#FDE047"/><circle cx="40" cy="36" r="3" fill="#FDE047"/><circle cx="56" cy="26" r="3" fill="#FDE047"/><circle cx="40" cy="52" r="3" fill="#FDE047"/></svg>`,
    "light-laser": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#172554"/><rect x="26" y="22" width="28" height="18" rx="4" fill="#2563EB"/><circle cx="40" cy="31" r="5" fill="#34D399"/><path d="M40 40l-12 22M40 40l12 22M40 40v22" stroke="#94A3B8" stroke-width="2.5"/></svg>`,
    "light-modak": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#1F122B"/><polygon points="28,34 22,24 34,28" fill="#F43F5E"/><polygon points="40,30 40,18 46,28" fill="#FBBF24"/><polygon points="52,34 58,24 46,28" fill="#10B981"/><ellipse cx="40" cy="44" rx="16" ry="9" fill="#38BDF8"/></svg>`,
    "light-star": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#291509"/><path d="M24 16v28M40 16v34M56 16v28" stroke="#FBBF24" stroke-width="1.5"/><polygon points="24,40 26,46 32,46 27,50 29,56 24,52 19,56 21,50 16,46 22,46" fill="#FDE047"/><polygon points="40,44 42,50 48,50 43,54 45,60 40,56 35,60 37,54 32,50 38,50" fill="#F59E0B"/><polygon points="56,40 58,46 64,46 59,50 61,56 56,52 51,56 53,50 48,46 54,46" fill="#FDE047"/></svg>`,
    "kulfi-mango": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#FFFBEB"/><rect x="30" y="14" width="20" height="36" rx="5" fill="#F59E0B"/><rect x="38" y="50" width="4" height="16" rx="2" fill="#D97706"/></svg>`,
    "kulfi-kesar": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#FEF3C7"/><rect x="30" y="14" width="20" height="36" rx="5" fill="#FBBF24"/><rect x="38" y="50" width="4" height="16" rx="2" fill="#B45309"/></svg>`,
    "kulfi-pista": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#ECFDF5"/><rect x="30" y="14" width="20" height="36" rx="5" fill="#10B981"/><rect x="38" y="50" width="4" height="16" rx="2" fill="#047857"/></svg>`,
    "cup-gold": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#FFFBEB"/><path d="M22 30h36l-4 30H26l-4-30z" fill="#F59E0B"/><rect x="20" y="25" width="40" height="6" rx="3" fill="#B45309"/><text x="40" y="48" font-size="8" font-weight="800" fill="#FFF" text-anchor="middle">Amul</text></svg>`,
    "tub-gold": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#FEF3C7"/><rect x="16" y="26" width="48" height="34" rx="6" fill="#D97706"/><rect x="14" y="21" width="52" height="7" rx="3.5" fill="#92400E"/><text x="40" y="46" font-size="9" font-weight="800" fill="#FEF08A" text-anchor="middle">Amul 1L</text></svg>`,
    "tub-choco": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#FEF2F2"/><rect x="16" y="26" width="48" height="34" rx="6" fill="#451A03"/><rect x="14" y="21" width="52" height="7" rx="3.5" fill="#78350F"/><text x="40" y="46" font-size="9" font-weight="800" fill="#FDE68A" text-anchor="middle">CHOCO 1L</text></svg>`,
    "tub-vanilla": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#F0FDF4"/><rect x="16" y="26" width="48" height="34" rx="6" fill="#059669"/><rect x="14" y="21" width="52" height="7" rx="3.5" fill="#065F46"/><text x="40" y="46" font-size="8" font-weight="800" fill="#FFF" text-anchor="middle">COCONUT</text></svg>`,
    "cone-butter": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#EFF6FF"/><circle cx="40" cy="26" r="12" fill="#FBBF24"/><polygon points="28,28 52,28 40,66" fill="#D97706"/></svg>`,
    "cone-choco": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#FDF2F8"/><circle cx="40" cy="26" r="12" fill="#5C2D16"/><polygon points="28,28 52,28 40,66" fill="#B45309"/></svg>`,
    "cup-rose": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#FDF2F8"/><path d="M22 30h36l-4 30H26l-4-30z" fill="#EC4899"/><rect x="20" y="25" width="40" height="6" rx="3" fill="#9D174D"/><text x="40" y="48" font-size="8" font-weight="800" fill="#FFF" text-anchor="middle">Amul</text></svg>`,
    "cup-vanilla": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#F0FDFA"/><path d="M22 30h36l-4 30H26l-4-30z" fill="#0D9488"/><rect x="20" y="25" width="40" height="6" rx="3" fill="#115E59"/><text x="40" y="48" font-size="8" font-weight="800" fill="#FFF" text-anchor="middle">Amul</text></svg>`,
    "bar-choco": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#FEF2F2"/><rect x="29" y="14" width="22" height="36" rx="4" fill="#451A03"/><rect x="38" y="50" width="4" height="16" rx="2" fill="#D97706"/></svg>`,
    "paste-blue": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#EFF6FF"/><rect x="14" y="30" width="52" height="20" rx="3" fill="#2563EB"/><rect x="18" y="34" width="24" height="12" fill="#DC2626"/><text x="46" y="43" font-size="6.5" font-weight="800" fill="#FFF" text-anchor="middle">Cibaca</text></svg>`,
    "paste-green": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#ECFDF5"/><rect x="14" y="30" width="52" height="20" rx="3" fill="#16A34A"/><rect x="18" y="34" width="24" height="12" fill="#DC2626"/><text x="46" y="43" font-size="6.5" font-weight="800" fill="#FFF" text-anchor="middle">Herbal</text></svg>`,
    "paste-charcoal": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#F1F5F9"/><rect x="14" y="30" width="52" height="20" rx="3" fill="#1E293B"/><rect x="18" y="34" width="22" height="12" fill="#DC2626"/><text x="46" y="43" font-size="6" font-weight="800" fill="#38BDF8" text-anchor="middle">Charcoal</text></svg>`,
    "paste-gold": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#FFFBEB"/><rect x="14" y="30" width="52" height="20" rx="3" fill="#D97706"/><rect x="18" y="34" width="22" height="12" fill="#DC2626"/><text x="46" y="43" font-size="6.5" font-weight="800" fill="#FEF08A" text-anchor="middle">Swarna</text></svg>`,
    "paste-red": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#FEF2F2"/><rect x="14" y="30" width="52" height="20" rx="3" fill="#DC2626"/><text x="40" y="43" font-size="7.5" font-weight="800" fill="#FFF" text-anchor="middle">WHITE / RED</text></svg>`,
    "lotion-aloe": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#F0FDF4"/><rect x="35" y="12" width="10" height="7" rx="2" fill="#1D4ED8"/><rect x="27" y="19" width="26" height="47" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/><circle cx="40" cy="36" r="7" fill="#1E3A8A"/><text x="40" y="38" font-size="5" font-weight="800" fill="#FFF" text-anchor="middle">NIVEA</text></svg>`,
    "shampoo-teal": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#ECFEFF"/><rect x="34" y="12" width="12" height="6" rx="2" fill="#0E7490"/><rect x="28" y="18" width="24" height="48" rx="6" fill="#06B6D4"/><circle cx="40" cy="42" r="7" fill="#CCFBF1"/></svg>`,
    "shampoo-pink": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#FDF2F8"/><rect x="34" y="12" width="12" height="6" rx="2" fill="#BE185D"/><rect x="28" y="18" width="24" height="48" rx="6" fill="#EC4899"/><circle cx="40" cy="42" r="7" fill="#FCE7F3"/></svg>`,
    "shampoo-rose": `<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="14" fill="#FFF1F2"/><rect x="34" y="12" width="12" height="6" rx="2" fill="#9F1239"/><rect x="28" y="18" width="24" height="48" rx="6" fill="#F43F5E"/><circle cx="40" cy="42" r="7" fill="#FFE4E6"/></svg>`
  };
  return visuals[visual] || visuals["soda"];
}

// Persistent Call List across pages via localStorage
function loadCallList() {
  try {
    return JSON.parse(localStorage.getItem("fsw_call_list") || "{}");
  } catch (e) {
    return {};
  }
}

function saveCallList(list) {
  try {
    localStorage.setItem("fsw_call_list", JSON.stringify(list));
  } catch (e) {}
}

let callList = loadCallList();

function findProductById(id) {
  for (const cat of CATEGORIES) {
    const found = cat.products.find(p => p.id === id);
    if (found) return found;
  }
  return null;
}

function addToCallList(id) {
  const prod = findProductById(id);
  if (!prod) return;
  if (callList[id]) {
    callList[id].qty += 1;
  } else {
    callList[id] = { product: prod, qty: 1 };
  }
  saveCallList(callList);
  syncCallListUI();
  if (typeof renderCatalog === "function") renderCatalog();
  if (typeof renderFeaturedProducts === "function") renderFeaturedProducts();
}

function updateCallListQty(id, delta) {
  if (!callList[id]) return;
  callList[id].qty += delta;
  if (callList[id].qty <= 0) delete callList[id];
  saveCallList(callList);
  syncCallListUI();
  if (typeof renderCatalog === "function") renderCatalog();
  if (typeof renderFeaturedProducts === "function") renderFeaturedProducts();
}

function renderProductCard(product) {
  const inList = callList[product.id];
  const qty = inList ? inList.qty : 0;
  return `
    <article class="product-card" data-id="${product.id}">
      <div class="product-thumb-left" aria-hidden="true">
        ${getProductThumbnailSVG(product.visual)}
      </div>
      <div class="product-details-right">
        <div class="product-top-meta">
          <span class="brand-label">${product.brand}</span>
          ${product.discount ? `<span class="discount-badge">${product.discount}</span>` : ""}
        </div>
        <h4 class="product-name">${product.name}</h4>
        <div class="product-pack">${product.pack}</div>
        <div class="product-bottom-row">
          <div class="price-group">
            <span class="sale-price">₹${product.price}</span>
            ${product.mrp ? `<span class="mrp-price">₹${product.mrp}</span>` : ""}
          </div>
          ${
            qty === 0
              ? `<button type="button" class="btn-add-list" onclick="addToCallList('${product.id}')">+ Call List</button>`
              : `<div class="qty-stepper">
                  <button type="button" class="qty-btn" onclick="updateCallListQty('${product.id}', -1)">&minus;</button>
                  <span class="qty-val">${qty}</span>
                  <button type="button" class="qty-btn" onclick="updateCallListQty('${product.id}', 1)">+</button>
                </div>`
          }
        </div>
      </div>
    </article>
  `;
}

function syncCallListUI() {
  const entries = Object.values(callList);
  const totalItems = entries.reduce((sum, item) => sum + item.qty, 0);
  const totalAmount = entries.reduce((sum, item) => sum + item.product.price * item.qty, 0);

  const listCountBadgeEl = document.getElementById("listCountBadge");
  const mobileListCountEl = document.getElementById("mobileListCount");
  const drawerItemCountEl = document.getElementById("drawerItemCount");
  const drawerTotalAmountEl = document.getElementById("drawerTotalAmount");
  const drawerBodyEl = document.getElementById("drawerBody");

  if (listCountBadgeEl) listCountBadgeEl.textContent = totalItems;
  if (mobileListCountEl) mobileListCountEl.textContent = totalItems;
  if (drawerItemCountEl) drawerItemCountEl.textContent = totalItems;
  if (drawerTotalAmountEl) drawerTotalAmountEl.textContent = `₹${totalAmount}`;
  if (!drawerBodyEl) return;

  if (entries.length === 0) {
    drawerBodyEl.innerHTML = `
      <div class="empty-drawer">
        <p>Your call list is empty.</p>
        <span>Tap <strong>+ Call List</strong> on any product to build your checklist before calling <strong>+91 9832230329</strong>.</span>
      </div>
    `;
    return;
  }

  drawerBodyEl.innerHTML = entries
    .map(
      ({ product, qty }) => `
      <div class="drawer-item">
        <div class="drawer-item-thumb">${getProductThumbnailSVG(product.visual)}</div>
        <div class="drawer-item-info">
          <strong>${product.name}</strong>
          <span>${product.pack} &bull; ₹${product.price} each</span>
        </div>
        <div class="drawer-item-controls">
          <button type="button" onclick="updateCallListQty('${product.id}', -1)">&minus;</button>
          <span>${qty}</span>
          <button type="button" onclick="updateCallListQty('${product.id}', 1)">+</button>
        </div>
      </div>
    `
    )
    .join("");
}

function updateStoreStatus() {
  const badge = document.getElementById("storeStatusBadge");
  if (!badge) return;
  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  const istDate = new Date(utc + 5.5 * 3600000);
  const mins = istDate.getHours() * 60 + istDate.getMinutes();
  if (mins >= 8 * 60 + 30 && mins <= 21 * 60 + 30) {
    badge.className = "status-pill status-open";
    badge.innerHTML = '<span class="dot"></span> Open Now';
  } else {
    badge.className = "status-pill status-closed";
    badge.innerHTML = '<span class="dot"></span> Opens 8:30 AM';
  }
}

document.addEventListener("DOMContentLoaded", () => {
  updateStoreStatus();
  syncCallListUI();

  const callDrawerEl = document.getElementById("callDrawer");
  const drawerBackdropEl = document.getElementById("drawerBackdrop");

  function openDrawer() {
    if (callDrawerEl) callDrawerEl.classList.add("open");
    if (drawerBackdropEl) drawerBackdropEl.hidden = false;
  }

  function closeDrawer() {
    if (callDrawerEl) callDrawerEl.classList.remove("open");
    if (drawerBackdropEl) drawerBackdropEl.hidden = true;
  }

  const openListBtn = document.getElementById("openListBtn");
  const mobileListBtn = document.getElementById("mobileListBtn");
  const closeDrawerBtn = document.getElementById("closeDrawerBtn");
  const clearListBtn = document.getElementById("clearListBtn");

  if (openListBtn) openListBtn.addEventListener("click", openDrawer);
  if (mobileListBtn) mobileListBtn.addEventListener("click", openDrawer);
  if (closeDrawerBtn) closeDrawerBtn.addEventListener("click", closeDrawer);
  if (drawerBackdropEl) drawerBackdropEl.addEventListener("click", closeDrawer);
  if (clearListBtn) {
    clearListBtn.addEventListener("click", () => {
      callList = {};
      saveCallList(callList);
      syncCallListUI();
      if (typeof renderCatalog === "function") renderCatalog();
      if (typeof renderFeaturedProducts === "function") renderFeaturedProducts();
    });
  }
});
