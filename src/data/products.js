// ==========================================================================
// ShopEase Product Catalog (src/data/products.js)
// All images are imported locally from src/assets/ so Vite bundles them cleanly
// with zero external runtime dependencies or broken links.
// ==========================================================================

import heroBannerImg from '../assets/hero-banner.jpg';

// Electronics
import headphonesImg from '../assets/elec-headphones.jpg';
import smartwatchImg from '../assets/elec-smartwatch.jpg';
import speakerImg from '../assets/elec-speaker.jpg';
import keyboardImg from '../assets/elec-keyboard.jpg';

// Fashion
import jacketImg from '../assets/fashion-jacket.jpg';
import sweaterImg from '../assets/fashion-sweater.jpg';
import shirtImg from '../assets/fashion-shirt.jpg';
import hoodieImg from '../assets/fashion-hoodie.jpg';

// Footwear
import sneakerImg from '../assets/shoe-sneaker.jpg';
import runnerImg from '../assets/shoe-runner.jpg';
import highTopImg from '../assets/shoe-high-top.webp';
import trainerImg from '../assets/shoe-trainer.webp';

// Home & Living
import lampImg from '../assets/home-lamp.webp';
import plantImg from '../assets/home-plant.webp';
import potImg from '../assets/home-pot.webp';
import decorImg from '../assets/home-tray.webp';

// Beauty & Care
import citrusImg from '../assets/beauty-citrus.webp';
import bloomImg from '../assets/beauty-bloom.webp';
import paletteImg from '../assets/beauty-palette.webp';
import washImg from '../assets/beauty-wash.webp';

// Accessories
import watchImg from '../assets/acc-watch.webp';
import sunglassesImg from '../assets/acc-sunglasses.webp';
import backpackImg from '../assets/acc-backpack.webp';
import toteImg from '../assets/acc-tote.webp';

export const heroBanner = heroBannerImg;

export const categories = [
  {
    name: 'Electronics',
    description: 'Precision audio, smart wearables, and clean desk gear built for everyday productivity.',
    image: headphonesImg,
  },
  {
    name: 'Fashion',
    description: 'Timeless wardrobe staples crafted from breathable linen, merino wool, and heavyweight cotton.',
    image: jacketImg,
  },
  {
    name: 'Footwear',
    description: 'Versatile leather sneakers, cushioned runners, and retro trainers designed for all-day comfort.',
    image: sneakerImg,
  },
  {
    name: 'Home & Living',
    description: 'Minimalist greenery, ceramic planters, and serene accents that elevate every room.',
    image: plantImg,
  },
  {
    name: 'Beauty & Care',
    description: 'Fresh botanical fragrances, gentle daily cleansers, and curated neutral palettes.',
    image: bloomImg,
  },
  {
    name: 'Accessories',
    description: 'Refined leather bags, classic eyewear, and minimalist watches to finish every look.',
    image: backpackImg,
  },
];

export const products = [
  // ---------- Electronics ----------
  {
    id: 1,
    name: 'Studio Quiet Wireless Headphones',
    category: 'Electronics',
    price: 179.99,
    originalPrice: 229.99,
    rating: 4.9,
    reviews: 312,
    stock: 18,
    featured: true,
    badge: 'Bestseller',
    image: headphonesImg,
    description:
      'Over-ear wireless noise-cancelling headphones engineered with custom 40mm drivers, plush memory-foam earcups, and brushed aluminum hinges for crisp all-day listening.',
    highlights: [
      'Active Noise Cancellation with transparency mode',
      'Up to 38 hours of battery life per charge',
      'USB-C fast charging (10 min = 4 hours playback)',
      'Bluetooth 5.3 with dual-device pairing',
    ],
  },
  {
    id: 2,
    name: 'Pulse Slate Smartwatch Series 4',
    category: 'Electronics',
    price: 199.0,
    originalPrice: 249.0,
    rating: 4.7,
    reviews: 204,
    stock: 14,
    featured: true,
    badge: 'Sale',
    image: smartwatchImg,
    description:
      'Anodized dark slate aluminum smartwatch featuring an always-on sapphire glass display, continuous heart-rate tracking, and a soft deep-navy fluoroelastomer strap.',
    highlights: [
      'Water resistant up to 50 meters (5 ATM)',
      '7-day battery life in everyday smart mode',
      'Sleep, heart rate, and workout tracking',
      'Interchangeable 22mm quick-release strap',
    ],
  },
  {
    id: 3,
    name: 'Acoustic Mini Bluetooth Speaker',
    category: 'Electronics',
    price: 89.99,
    originalPrice: null,
    rating: 4.6,
    reviews: 148,
    stock: 25,
    featured: false,
    badge: 'New',
    image: speakerImg,
    description:
      'Compact cylindrical portable speaker wrapped in woven slate-gray fabric with warm copper accents and rich 360-degree room-filling audio.',
    highlights: [
      '360-degree balanced stereo acoustic tuning',
      'IPX6 splash and dust resistance',
      '14-hour rechargeable battery with USB-C',
      'Pair two speakers for true wireless stereo',
    ],
  },
  {
    id: 4,
    name: 'Kanso 75% Wireless Mechanical Keyboard',
    category: 'Electronics',
    price: 139.0,
    originalPrice: 169.0,
    rating: 4.8,
    reviews: 176,
    stock: 12,
    featured: true,
    badge: 'Top Rated',
    image: keyboardImg,
    description:
      'Minimalist 75% wireless mechanical keyboard featuring a matte white aluminum frame, hot-swappable tactile switches, indigo accent keycaps, and a precision rotary knob.',
    highlights: [
      'Tri-mode connectivity: Bluetooth, 2.4GHz & USB-C',
      'Hot-swappable switch sockets for customization',
      'PBT dye-sublimated keycaps resist shine',
      'Compatible with macOS and Windows layouts',
    ],
  },

  // ---------- Fashion ----------
  {
    id: 5,
    name: 'Indigo Twill Utility Overshirt',
    category: 'Fashion',
    price: 94.0,
    originalPrice: 118.0,
    rating: 4.8,
    reviews: 95,
    stock: 22,
    featured: true,
    badge: 'Bestseller',
    image: jacketImg,
    description:
      'Tailored modern overshirt crafted from durable organic cotton twill in deep indigo. Designed to layer effortlessly over tees or knitwear across every season.',
    highlights: [
      '100% organic medium-weight cotton twill',
      'Matte corozo buttons with reinforced stitching',
      'Dual chest utility pockets and hidden side pockets',
      'Relaxed structured fit — true to size',
    ],
  },
  {
    id: 6,
    name: 'Oatmeal Merino Crewneck Sweater',
    category: 'Fashion',
    price: 78.0,
    originalPrice: null,
    rating: 4.7,
    reviews: 114,
    stock: 19,
    featured: true,
    badge: 'New',
    image: sweaterImg,
    description:
      'Ultra-soft oatmeal cream crewneck sweater spun from breathable extra-fine merino wool with refined ribbed cuffs, collar, and hem.',
    highlights: [
      '100% responsibly sourced merino wool',
      'Naturally breathable and temperature regulating',
      'Mid-weight 7-gauge knit for year-round wear',
      'Pre-washed for lasting softness',
    ],
  },
  {
    id: 7,
    name: 'Chambray Coastal Linen Shirt',
    category: 'Fashion',
    price: 62.5,
    originalPrice: 79.0,
    rating: 4.5,
    reviews: 82,
    stock: 30,
    featured: false,
    badge: 'Sale',
    image: shirtImg,
    description:
      'Crisp button-down linen shirt in soft chambray blue. Naturally airy and textured to keep you cool and polished from weekday mornings to weekend getaways.',
    highlights: [
      '100% European flax linen weave',
      'Garment-washed for a relaxed lived-in feel',
      'Mother-of-pearl buttons and rounded hem',
      'Machine washable on gentle cold cycle',
    ],
  },
  {
    id: 8,
    name: 'Slate Heavyweight Pullover Hoodie',
    category: 'Fashion',
    price: 68.0,
    originalPrice: null,
    rating: 4.8,
    reviews: 229,
    stock: 27,
    featured: false,
    badge: 'Bestseller',
    image: hoodieImg,
    description:
      'Minimalist heavyweight brushed cotton pullover hoodie in deep slate charcoal with a structured double-lined hood and roomy kangaroo pocket.',
    highlights: [
      '400 GSM combed organic cotton fleece',
      'No-drawstring minimalist architectural hood',
      'Thick ribbed cuffs and waist hold their shape',
      'Unisex relaxed silhouette',
    ],
  },

  // ---------- Footwear ----------
  {
    id: 9,
    name: 'Court Classic White Leather Sneakers',
    category: 'Footwear',
    price: 112.0,
    originalPrice: 135.0,
    rating: 4.9,
    reviews: 267,
    stock: 16,
    featured: true,
    badge: 'Bestseller',
    image: sneakerImg,
    description:
      'Clean low-top court sneakers crafted from supple white full-grain leather paired with warm natural gum rubber soles for timeless everyday versatility.',
    highlights: [
      'Full-grain Nappa leather upper & breathable lining',
      'Cushioned ergonomic footbed for all-day wear',
      'Durable stitched gum rubber cupsole',
      'Includes spare waxed cotton laces',
    ],
  },
  {
    id: 10,
    name: 'AeroKnit Navy Running Shoes',
    category: 'Footwear',
    price: 124.0,
    originalPrice: null,
    rating: 4.7,
    reviews: 163,
    stock: 20,
    featured: true,
    badge: 'New',
    image: runnerImg,
    description:
      'Lightweight athletic running shoes built with a breathable deep slate navy engineered knit upper and responsive sculpted white cushioned midsole.',
    highlights: [
      'Breathable seamless 3D knit upper',
      'High-rebound dual-density foam midsole',
      'Grippy flex-groove rubber outsole',
      'Weighs just 258g per shoe',
    ],
  },
  {
    id: 11,
    name: 'Air High-Top Court Sneakers',
    category: 'Footwear',
    price: 145.0,
    originalPrice: 175.0,
    rating: 4.8,
    reviews: 189,
    stock: 11,
    featured: false,
    badge: 'Sale',
    image: highTopImg,
    description:
      'Statement high-top street sneakers combining bold crimson, crisp white, and classic black leather paneling with ankle support and responsive cushioning.',
    highlights: [
      'Layered leather and synthetic overlay construction',
      'Padded high-top collar for secure ankle comfort',
      'Perforated toe box improves airflow',
      'Non-marking concentric traction outsole',
    ],
  },
  {
    id: 12,
    name: 'Future Rider Retro Trainers',
    category: 'Footwear',
    price: 96.0,
    originalPrice: null,
    rating: 4.6,
    reviews: 121,
    stock: 24,
    featured: false,
    badge: null,
    image: trainerImg,
    description:
      'Retro-inspired lifestyle trainers combining sporty nylon panels, soft suede trims, and shock-absorbing midsoles built for effortless daily comfort.',
    highlights: [
      'Shock-absorbing slim foam midsole',
      'Mixed suede and breathable ripstop upper',
      'Vintage track-style studded outsole',
      'Lightweight everyday commuter fit',
    ],
  },

  // ---------- Home & Living ----------
  {
    id: 13,
    name: 'Sculpted Palm Shade Table Lamp',
    category: 'Home & Living',
    price: 74.0,
    originalPrice: 92.0,
    rating: 4.8,
    reviews: 91,
    stock: 15,
    featured: true,
    badge: 'Top Rated',
    image: lampImg,
    description:
      'Decorative amber-shade table lamp supported by a carved sculptural palm trunk base. Casts a warm, inviting glow ideal for reading nooks, sideboards, and eclectic interiors.',
    highlights: [
      'Warm amber shade softens evening ambient light',
      'Detailed resin sculptural palm base with matte finish',
      'Energy-saving LED bulb compatible (E26/E27)',
      'Weighted round base stays stable on side tables',
    ],
  },
  {
    id: 14,
    name: 'Elevated Minimalist Plant Stand',
    category: 'Home & Living',
    price: 46.0,
    originalPrice: null,
    rating: 4.5,
    reviews: 76,
    stock: 32,
    featured: false,
    badge: null,
    image: plantImg,
    description:
      'Lush indoor greenery elevated in a matte charcoal planter framed by a slender architectural black steel stand — brings crisp vertical balance to living rooms and desks.',
    highlights: [
      'Powder-coated minimalist steel frame stand',
      'Deep matte charcoal bowl planter included',
      'Maintenance-free vibrant foliage year-round',
      'Clean square footprint fits tight corners',
    ],
  },
  {
    id: 15,
    name: 'Artisan Matte Charcoal Plant Pot',
    category: 'Home & Living',
    price: 28.0,
    originalPrice: 36.0,
    rating: 4.6,
    reviews: 64,
    stock: 40,
    featured: false,
    badge: 'Sale',
    image: potImg,
    description:
      'Contemporary rounded tabletop plant pot in smooth matte charcoal finish, complete with lush compact greenery that complements modern shelves, desks, and minimalist palettes.',
    highlights: [
      'Sturdy matte charcoal vessel with clean rim',
      'Neutral tone pairs effortlessly with any room',
      'Compact tabletop scale for shelves & consoles',
      'Easy to dust and keep looking fresh',
    ],
  },
  {
    id: 16,
    name: 'Woven Hanging Egg Chair',
    category: 'Home & Living',
    price: 219.0,
    originalPrice: 269.0,
    rating: 4.8,
    reviews: 53,
    stock: 8,
    featured: false,
    badge: 'New',
    image: decorImg,
    description:
      'Statement freestanding hanging egg chair crafted from open-weave black rattan with a plush cloud-white tufted cushion — ideal for sunlit corners, patios, and reading lounges.',
    highlights: [
      'Sturdy curved steel stand included (no ceiling mount)',
      'Plush removable tufted cotton-blend cushion',
      'Breathable woven basket shell supports up to 300 lb',
      'Easy wipe-clean finish for indoor or covered patio use',
    ],
  },

  // ---------- Beauty & Care ----------
  {
    id: 17,
    name: 'Citrus Fresh Eau de Toilette',
    category: 'Beauty & Care',
    price: 58.0,
    originalPrice: 72.0,
    rating: 4.7,
    reviews: 198,
    stock: 26,
    featured: false,
    badge: 'Bestseller',
    image: citrusImg,
    description:
      'A crisp, unisex everyday fragrance blending bright citrus notes, green tea, and soft warm musk inside an iconic minimalist frosted glass bottle.',
    highlights: [
      'Light, refreshing unisex citrus-woody scent',
      'Ideal for daytime wear across all seasons',
      '100 ml / 3.4 fl oz minimalist glass flacon',
      'Long-lasting balanced skin projection',
    ],
  },
  {
    id: 18,
    name: 'Botanical Bloom Eau de Parfum',
    category: 'Beauty & Care',
    price: 92.0,
    originalPrice: null,
    rating: 4.8,
    reviews: 142,
    stock: 13,
    featured: false,
    badge: 'Top Rated',
    image: bloomImg,
    description:
      'Rich floral eau de parfum celebrating natural jasmine bud, tuberose, and lush garden accords housed in a sleek lacquered porcelain-inspired bottle.',
    highlights: [
      'Signature white floral heart notes',
      'Concentrated Eau de Parfum longevity',
      'Elegant collector-worthy square bottle',
      '50 ml / 1.7 fl oz travel-friendly size',
    ],
  },
  {
    id: 19,
    name: 'Velvet Neutral Eyeshadow Palette',
    category: 'Beauty & Care',
    price: 38.0,
    originalPrice: 48.0,
    rating: 4.6,
    reviews: 109,
    stock: 29,
    featured: false,
    badge: 'Sale',
    image: paletteImg,
    description:
      'Compact eyeshadow palette with built-in mirror featuring blendable matte and soft shimmer shades for effortless daytime warmth or evening definition.',
    highlights: [
      'Highly pigmented, velvety-smooth formula',
      'Curated neutral mattes & luminous shimmers',
      'Full-width built-in vanity mirror',
      'Cruelty-free and dermatologist tested',
    ],
  },
  {
    id: 20,
    name: 'Botanical Super Leaves Hand Wash',
    category: 'Beauty & Care',
    price: 18.0,
    originalPrice: null,
    rating: 4.7,
    reviews: 87,
    stock: 48,
    featured: false,
    badge: 'New',
    image: washImg,
    description:
      'Gentle plant-derived liquid hand wash enriched with soothing botanical leaf extracts to cleanse effectively while leaving skin soft, hydrated, and lightly scented.',
    highlights: [
      '98% naturally derived gentle ingredients',
      'Hypoallergenic and dermatologist tested',
      'Convenient recyclable pump dispenser',
      'Leaves hands clean without dryness',
    ],
  },

  // ---------- Accessories ----------
  {
    id: 21,
    name: 'Classic Brown Leather Dress Watch',
    category: 'Accessories',
    price: 118.0,
    originalPrice: 149.0,
    rating: 4.8,
    reviews: 164,
    stock: 17,
    featured: false,
    badge: 'Top Rated',
    image: watchImg,
    description:
      'Timeless analog timepiece pairing a clean minimalist dial with a supple brown stitched leather strap — effortlessly transitions from office hours to evening dinners.',
    highlights: [
      'Reliable precision Japanese quartz movement',
      'Scratch-resistant mineral crystal lens',
      'Genuine stitched calfskin leather strap',
      '30m everyday splash resistance',
    ],
  },
  {
    id: 22,
    name: 'Classic Aviator Polarized Sunglasses',
    category: 'Accessories',
    price: 54.0,
    originalPrice: null,
    rating: 4.6,
    reviews: 138,
    stock: 34,
    featured: false,
    badge: 'Bestseller',
    image: sunglassesImg,
    description:
      'Sleek gold-wire aviator sunglasses fitted with gradient UV400 polarized lenses to cut harsh glare while delivering sharp optical clarity and lightweight all-day comfort.',
    highlights: [
      '100% UVA/UVB UV400 polarized protection',
      'Lightweight gold-tone metal frame with nose pads',
      'Gradient tint reduces road and water glare',
      'Includes soft microfiber travel pouch',
    ],
  },
  {
    id: 23,
    name: 'Minimalist White Commuter Backpack',
    category: 'Accessories',
    price: 86.0,
    originalPrice: 108.0,
    rating: 4.7,
    reviews: 112,
    stock: 15,
    featured: false,
    badge: 'Sale',
    image: backpackImg,
    description:
      'Sleek crisp-white faux-leather everyday backpack built with clean modern lines, adjustable padded straps, and organized interior pockets for commuters and students.',
    highlights: [
      'Water-resistant smooth vegan leather exterior',
      'Padded sleeve fits tablets and 14" laptops',
      'Zippered front pocket for quick essentials',
      'Lightweight balanced ergonomic shoulder straps',
    ],
  },
  {
    id: 24,
    name: 'Structured Everyday Leather Tote Bag',
    category: 'Accessories',
    price: 128.0,
    originalPrice: null,
    rating: 4.9,
    reviews: 94,
    stock: 10,
    featured: false,
    badge: 'New',
    image: toteImg,
    description:
      'Spacious structured leather tote crafted for effortless everyday polish. Features sturdy reinforced top handles, zip closure, and neatly lined inner compartments.',
    highlights: [
      'Premium textured leather with clean edge paint',
      'Secure top zipper protects daily essentials',
      'Multiple interior slip and zip pockets',
      'Reinforced flat base stands upright easily',
    ],
  },
];
