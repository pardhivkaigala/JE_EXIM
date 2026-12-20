import { productPhotos } from "./product-photos";

export type Category = "All" | "Fruits" | "Vegetables" | "Rice & Coconut" | "Spices" | "Pulses";

export type Product = {
  name: string;
  aka: string;
  desc: string;
  img: string;
  alt?: string;
  tag: string | null;
  pos?: string;
  fallback?: string;
  category: Exclude<Category, "All">;
};

export const productCategories: Category[] = ["All", "Fruits", "Spices", "Pulses", "Vegetables", "Rice & Coconut"];

export const products: Product[] = [
  {
    name: "Pomegranates",
    aka: "Anar - Fresh Fruit",
    desc: "Ruby-red arils and a sweet-tart flavour. Fresh pomegranates graded for size and packed carefully for air cargo.",
    img: productPhotos.pomegranate,
    alt: "A sliced pomegranate showing vivid red seeds on a bright white surface",
    tag: "Fresh Fruit",
    category: "Fruits",
  },
  {
    name: "Mangoes",
    aka: "Aam - Seasonal Selection",
    desc: "Aromatic mangoes with golden flesh. Ask our export desk for seasonal varieties, grades and air cargo availability.",
    img: productPhotos.mango,
    alt: "A close-up of ripe golden-yellow mangoes filling the frame",
    tag: "Seasonal",
    category: "Fruits",
  },
  {
    name: "Green Grapes",
    aka: "Angoor - Fresh Bunches",
    desc: "Fresh green grapes selected for firm berries and sound bunches, with protective packing for their air journey.",
    img: productPhotos.grapes,
    alt: "Bunches of fresh green grapes photographed close up",
    tag: "Fresh Fruit",
    category: "Fruits",
  },
  {
    name: "Premium Basmati Rice",
    aka: "1121 · Sella · Steam",
    desc: "Extra-long slender grains with unmatched aroma and length — prized in markets worldwide.",
    img: "https://images.pexels.com/photos/15879426/pexels-photo-15879426.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    tag: "Premium Export",
    category: "Rice & Coconut",
  },
  {
    name: "Raw Rice & IR Varieties",
    aka: "IR-64 · Sona Masoori",
    desc: "Clean, well-milled raw rice available in bulk for institutional and retail buyers.",
    img: "https://images.pexels.com/photos/8251401/pexels-photo-8251401.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    tag: null,
    category: "Rice & Coconut",
  },
  {
    name: "Whole Coconut",
    aka: "Mature · Dehusked",
    desc: "Premium mature coconuts — dehusked, cleaned and graded by size for culinary and industrial use.",
    img: "https://images.pexels.com/photos/37126266/pexels-photo-37126266.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    tag: "High Demand",
    category: "Rice & Coconut",
  },
  {
    name: "Tender Coconut",
    aka: "Elaneer · Young Green",
    desc: "Refreshing tender green coconuts harvested at peak for their sweet coconut water.",
    img: "https://images.pexels.com/photos/30893235/pexels-photo-30893235.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    tag: "Fresh",
    category: "Rice & Coconut",
  },
  {
    name: "Coconut Copra",
    aka: "Dry Kernel · Ball Copra",
    desc: "Sun-dried and kiln-dried copra for oil milling, edible kernel and industrial processing.",
    img: "https://images.pexels.com/photos/16932144/pexels-photo-16932144.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    tag: null,
    category: "Rice & Coconut",
  },
  {
    name: "Elephant Foot Yam",
    aka: "Suran · Jimikand",
    desc: "Firm, fibre-rich tubers graded for size and freshness — a staple for global ethnic kitchens.",
    img: "/images/elephant-foot-yam.jpg",
    tag: "Signature Crop",
    category: "Vegetables",
  },
  {
    name: "Red Onions",
    aka: "Nashik Red · Pusa",
    desc: "Deep crimson bulbs with high pungency and long shelf life, machine-graded and mesh-packed.",
    img: "/images/onions.jpg",
    tag: "High Demand",
    category: "Vegetables",
  },
  {
    name: "Green Chilli",
    aka: "G4 · Teja",
    desc: "Glossy, fiery peppers hand-picked at peak pungency, pre-cooled and packed for long transit.",
    img: "/images/green-chilli.jpg",
    tag: "High Demand",
    category: "Vegetables",
  },
  {
    name: "Tomatoes",
    aka: "Hybrid · Desi",
    desc: "Firm, vine-ripened tomatoes with rich colour, crated carefully to survive the longest journeys.",
    img: "/images/tomatoes.jpg",
    tag: null,
    category: "Vegetables",
  },
  {
    name: "Okra",
    aka: "Lady Finger",
    desc: "Tender, low-fibre pods sorted for uniform length and packed in ventilated export cartons.",
    img: "/images/okra.jpg",
    tag: null,
    category: "Vegetables",
  },
  {
    name: "Potatoes",
    aka: "Kufri · Chipsona",
    desc: "Export-grade table and processing potatoes — cured, graded and bagged in jute or LDP.",
    img: "/images/potatoes.jpg",
    tag: null,
    category: "Vegetables",
  },
  {
    name: "Ivy Gourd",
    aka: "Tindora · Kundru · Kovakkai",
    desc: "Fresh tender striped ivy gourds with crisp texture — widely popular in Indian and Asian kitchens.",
    img: "https://images.pexels.com/photos/36113343/pexels-photo-36113343.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    tag: "Fresh Harvest",
    pos: "object-center",
    fallback:
      "https://images.pexels.com/photos/38661465/pexels-photo-38661465.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    category: "Vegetables",
  },
  {
    name: "Drumstick",
    aka: "Moringa · Murungakkai · Sahjan",
    desc: "Crisp, tender green moringa pods bundled fresh — rich in nutrients, highly prized in global export markets.",
    img: "/images/drumstick.jpg",
    alt: "Fresh green moringa drumstick pods piled high in a woven market basket",
    tag: "High Demand",
    pos: "object-center",
    fallback: "/images/drumstick.jpg",
    category: "Vegetables",
  },
  {
    name: "Bottle Gourd",
    aka: "Lauki · Dudhi · Calabash",
    desc: "Clean, smooth pale-green cylindrical bottle gourds — light, tender and packed for international transit.",
    img: "https://images.pexels.com/photos/15610820/pexels-photo-15610820.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    tag: "Fresh Harvest",
    pos: "object-center",
    fallback:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Flaschenkuerbisse_auf_dem_Markt.jpg/1280px-Flaschenkuerbisse_auf_dem_Markt.jpg",
    category: "Vegetables",
  },
  {
    name: "Cucumber",
    aka: "Kheera · Kakdi · English",
    desc: "Crisp, refreshing dark-green cucumbers — uniform grading, optimal crunch, and superior shelf life.",
    img: "https://images.pexels.com/photos/17975573/pexels-photo-17975573.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    tag: "Fresh Harvest",
    pos: "object-center",
    fallback:
      "https://images.pexels.com/photos/21644440/pexels-photo-21644440.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    category: "Vegetables",
  },

  {
    name: "Turmeric",
    aka: "Haldi - Turmeric Powder",
    desc: "Finely ground golden turmeric with its characteristic earthy aroma. Enquire about powder and whole-finger requirements.",
    img: productPhotos.turmeric,
    alt: "Bright golden turmeric powder in a spoon on a dark surface",
    tag: "Ground Spice",
    category: "Spices",
  },
  {
    name: "Cumin Seeds",
    aka: "Jeera - Whole Seeds",
    desc: "Slender brown cumin seeds with a warm, earthy aroma, supplied whole for seasoning, roasting and spice blends.",
    img: productPhotos.cumin,
    alt: "A glass bowl containing only slender brown whole cumin seeds",
    tag: "Whole Spice",
    category: "Spices",
  },
  {
    name: "Coriander Seeds",
    aka: "Dhania - Whole Seeds",
    desc: "Round, golden-brown coriander seeds with a gentle citrus aroma, ideal for grinding and whole-spice blends.",
    img: productPhotos.coriander,
    alt: "Round dried coriander seeds filling a silver spoon",
    tag: "Whole Spice",
    category: "Spices",
  },
  {
    name: "Black Pepper",
    aka: "Kali Mirch - Whole Peppercorns",
    desc: "Dried black peppercorns with a bold, warming bite. Available for whole-spice retail and food-service requirements.",
    img: productPhotos.blackPepper,
    alt: "Close-up of whole dried black peppercorns showing their wrinkled texture",
    tag: "Whole Spice",
    category: "Spices",
  },
  {
    name: "Green Cardamom",
    aka: "Elaichi - Green Pods",
    desc: "Fragrant green cardamom pods for tea, sweets and savoury dishes. Enquire about pod sizes and packing options.",
    img: productPhotos.cardamom,
    alt: "Whole green cardamom pods spilling from a jute pouch onto a wooden table",
    tag: "Whole Spice",
    category: "Spices",
  },
  {
    name: "Dry Red Chilli",
    aka: "Lal Mirch - Whole Dried Chillies",
    desc: "Whole dried red chillies with rich colour and distinctive heat. Tell us your preferred variety and pungency.",
    img: productPhotos.redChilli,
    alt: "A close-up of whole dried red chilli peppers with their stems",
    tag: "Whole Spice",
    category: "Spices",
  },

  {
    name: "Chickpeas",
    aka: "Kabuli Chana - Whole Chickpeas",
    desc: "Whole, dry cream-coloured chickpeas for curries, hummus and food processing. Enquire about available sizes.",
    img: productPhotos.chickpeas,
    alt: "Dry cream-coloured whole chickpeas photographed close up",
    tag: "Whole Pulse",
    category: "Pulses",
  },
  {
    name: "Toor Dal",
    aka: "Arhar - Split Pigeon Peas",
    desc: "Golden split pigeon peas for traditional dals and everyday cooking. Supplied dry, with grades and packing on enquiry.",
    img: productPhotos.toorDal,
    alt: "Yellow split pigeon peas, known as toor dal, spilling from a glass bowl",
    tag: "Split Pulse",
    category: "Pulses",
  },
  {
    name: "Whole Green Gram",
    aka: "Sabut Moong - Mung Beans",
    desc: "Whole green mung beans for sprouting, curries and everyday cooking. Enquire about available grades and packing options.",
    img: productPhotos.greenGram,
    alt: "A close-up of whole green mung beans showing their pale hilum",
    tag: "Whole Pulse",
    category: "Pulses",
  },
  {
    name: "Rajma",
    aka: "Red Kidney Beans - Whole Beans",
    desc: "Dry red kidney beans with their distinctive kidney shape, suitable for curries, stews and food-service buyers.",
    img: productPhotos.rajma,
    alt: "A wooden bowl filled with dry red kidney beans, also called rajma",
    tag: "Whole Pulse",
    category: "Pulses",
  },
];

