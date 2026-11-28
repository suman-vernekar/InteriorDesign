import Nursery from '../models/Nursery.js';
import Plant from '../models/Plant.js';

export const initialNurseries = [
  {
    slug: 'ramakrishna-nursery',
    name: 'Ramakrishna Nursery',
    city: 'hassan',
    cityDisplay: 'Hassan',
    address: 'Bangalore - Mangalore highway, NH, Hassan, Karnataka 573201',
    phone: '6363650959',
    specialty: 'Exotic plants, ornamental shrubs, and flowering saplings',
    galleryItems: [
      { title: 'Exotic Flower 1', subtitle: 'Seasonal flowering shrubs' },
      { title: 'Exotic Flower 2', subtitle: 'Outdoor landscape plants' },
      { title: 'Exotic Flower 3', subtitle: 'Fragrant garden perennials' },
      { title: 'Exotic Flower 4', subtitle: 'Shade-tolerant indoor foliage' },
    ],
  },
  {
    slug: 'deepu-nursery',
    name: 'Deepu Nursery',
    city: 'hassan',
    cityDisplay: 'Hassan',
    address: 'Bangalore - Mangalore highway, NH, Hassan, Karnataka 573201',
    phone: '6382680959',
    specialty: 'Exotic flowers, fruit saplings, and landscape turf',
    galleryItems: [
      { title: 'Exotic Flower 1', subtitle: 'Heritage rose cultivars' },
      { title: 'Exotic Flower 2', subtitle: 'Tropical hibiscus collection' },
      { title: 'Exotic Flower 3', subtitle: 'Aromatic jasmine varieties' },
      { title: 'Exotic Flower 4', subtitle: 'Terrace garden ornamentals' },
    ],
  },
  {
    slug: 'green-grass-growers',
    name: 'Green Grass Growers',
    city: 'bangalore',
    cityDisplay: 'Bangalore',
    address: 'Yalahanka, Bangalore, Karnataka 573201',
    phone: '9632459920',
    specialty: 'Natural lawn turf rolls, Bermuda & Zoysia carpets, and garden perennials',
    galleryItems: [
      { title: 'Lawn Turf Carpet', subtitle: 'Bermuda & Zoysia sod rolls' },
      { title: 'Garden Border Blooms', subtitle: 'Low-maintenance perennials' },
      { title: 'Vertical Garden Kit', subtitle: 'Modular balcony greens' },
      { title: 'Ornamental Palms', subtitle: 'Avenue & patio planters' },
    ],
  },
  {
    slug: 'west-coast-gardens',
    name: 'West Coast Gardens',
    city: 'bangalore',
    cityDisplay: 'Bangalore',
    address: 'Nelamangala, NH, Bangalore, Karnataka 573201',
    phone: '9900722090',
    specialty: 'Exotic flowers, avenue trees, and custom residential landscaping',
    galleryItems: [
      { title: 'Bougainvillea Arch', subtitle: 'Sun-loving climbers' },
      { title: 'Lotus & Water Plants', subtitle: 'Serene courtyard ponds' },
      { title: 'Dahlia Collection', subtitle: 'Vibrant seasonal blooms' },
      { title: 'Bonsai & Succulents', subtitle: 'Minimalist modern planters' },
    ],
  },
];

export const initialPlants = [
  {
    name: 'Roses',
    price: 250,
    category: 'Flowering',
    description: 'Timeless and available in many colors and varieties, perfect for any garden.',
    careLevel: 'Moderate',
    sunlight: 'Full Sun (6+ hrs)',
    sellerName: 'Deepu Nursery',
    imageUrl: '',
  },
  {
    name: 'Lavender',
    price: 320,
    category: 'Aromatic',
    description: 'Offers a fragrant and calming appeal with its soft purple flowers.',
    careLevel: 'Easy',
    sunlight: 'Full Sun',
    sellerName: 'West Coast Gardens',
    imageUrl: '',
  },
  {
    name: 'Hydrangeas',
    price: 450,
    category: 'Flowering',
    description: 'Large blooms in a range of colors that naturally shift with soil pH.',
    careLevel: 'Moderate',
    sunlight: 'Partial Shade',
    sellerName: 'Ramakrishna Nursery',
    imageUrl: '',
  },
  {
    name: 'Peonies',
    price: 520,
    category: 'Flowering',
    description: 'Big, lush blooms that bring classic elegance to romantic gardens.',
    careLevel: 'Moderate',
    sunlight: 'Full Sun to Light Shade',
    sellerName: 'West Coast Gardens',
    imageUrl: '',
  },
  {
    name: 'Dahlias',
    price: 280,
    category: 'Flowering',
    description: 'Known for their intricate geometric patterns and vibrant seasonal colors.',
    careLevel: 'Easy',
    sunlight: 'Full Sun',
    sellerName: 'Green Grass Growers',
    imageUrl: '',
  },
];

export const interiorCategories = [
  {
    slug: 'living-room',
    name: 'Living Room',
    bannerTitle: 'LIVING ROOM INTERIOR',
    subtitle:
      "You never get a second chance to make a first impression. So, your home's first room, the living room, should be spectacular! Browse through our wide range of living room designs to steal some inspiration.",
    designs: [
      { id: 1, title: 'Luxury Living Room With Brown Textured Wallpaper And Metal Hangings', price: 243965 },
      { id: 2, title: 'Spacious Living Room With Traditional Touch', price: 86039 },
      { id: 3, title: 'Small Living Room With Minimal Furniture', price: 154371 },
      { id: 4, title: 'Spacious Living Room With Cream And Green Tones', price: 132935 },
      { id: 5, title: 'Modern Spacious Living Room With Neutral Palette', price: 114997 },
      { id: 6, title: 'Small Living Room With A Wall With Photo Frames', price: 129919 },
      { id: 7, title: 'Small Living Room With Mint Green Wall', price: 101274 },
      { id: 8, title: 'Spacious Living Room With Light Tones', price: 141298 },
      { id: 9, title: 'Small Living Room With Burnt Orange Wooden Trims', price: 148505 },
      { id: 10, title: 'Spacious Living Room With Mustard Wall With Framework', price: 56137 },
    ],
  },
  {
    slug: 'kitchen',
    name: 'Modular Kitchen',
    bannerTitle: 'KITCHEN INTERIOR',
    subtitle:
      'The most frequented area of your home, the kitchen, should be functional, convenient and easy to use. Our modular kitchen solutions can be customised based on layouts, colours, finishes, and accessories.',
    designs: [
      { id: 1, title: 'Modern-style Budget L-shaped Modular Kitchen', price: 395792 },
      { id: 2, title: 'L-Shaped Modular Kitchen', price: 393808 },
      { id: 3, title: 'U-Shaped Modular Kitchen', price: 548543 },
      { id: 4, title: 'Multi-Functional Kitchen', price: 418989 },
      { id: 5, title: 'Modern Parallel Kitchen', price: 746529 },
      { id: 6, title: 'Monochromatic Modern Kitchen', price: 877211 },
      { id: 7, title: 'Red U-Shaped Kitchen', price: 747727 },
      { id: 8, title: 'Navy Blue Modular Kitchen', price: 687048 },
      { id: 9, title: 'Luxury Peninsula Kitchen', price: 634685 },
      { id: 10, title: 'Powder Blue Modern Kitchen', price: 902661 },
    ],
  },
  {
    slug: 'master-bedroom',
    name: 'Master Bedroom',
    bannerTitle: 'BEDROOM INTERIOR',
    subtitle:
      "Looking for design ideas for your bedroom? You've come to the right place! Our bedroom designs ensure the perfect combination of beauty and functionality.",
    designs: [
      { id: 1, title: 'Small Master Bedroom With Drop Lights And Patterned Wallpaper', price: 182189 },
      { id: 2, title: 'Luxury Master Bedroom With Metallic Jali', price: 181765 },
      { id: 3, title: 'Modern Master Bedroom With Grey Colour Theme And Large Windows', price: 172966 },
      { id: 4, title: 'Luxury Master Bedroom With Metallic Piece On Wall', price: 199241 },
      { id: 5, title: 'Modern Master Bedroom With Large French Windows', price: 162732 },
      { id: 6, title: 'Modern Master Bedroom With Zigzag Patterned Wallpaper', price: 258580 },
      { id: 7, title: 'Small Master Bedroom With Soft Hues And Modern Furniture', price: 92002 },
      { id: 8, title: 'Modern Master Bedroom With Wooden Ceiling And Wooden Flooring', price: 241856 },
      { id: 9, title: 'Master Bedroom With Brown And Blue Colour Schemes', price: 142087 },
      { id: 10, title: 'Luxury Master Bedroom With Chandelier And Wooden Flooring', price: 198819 },
    ],
  },
  {
    slug: 'dining-room',
    name: 'Dining Room',
    bannerTitle: 'DINING ROOM INTERIOR',
    subtitle:
      'Your dining room deserves some TLC! Whether you want to keep it simple or glam it up, we can give you the look that you desire.',
    designs: [
      { id: 1, title: 'Best 6-Seater Dining Room With Open Dining Area', price: 102957 },
      { id: 2, title: 'Small Dining Room With White And Marble Table Top', price: 221426 },
      { id: 3, title: '4-Seater Dining Room With Unique Colour Palette', price: 149308 },
      { id: 4, title: 'Modern 4-Seater Dining Room', price: 170556 },
      { id: 5, title: 'Modern 8-Seater Dining Room', price: 418052 },
      { id: 6, title: 'Modern Dining Room With 4-Seater Table', price: 122025 },
      { id: 7, title: '6-Seater Dining Room With Mirror Wall Panel', price: 166931 },
      { id: 8, title: 'Modern Dining Room With 6 Seater Dining Table', price: 183741 },
      { id: 9, title: 'Small Dining Room With Yellow Chairs', price: 223333 },
      { id: 10, title: 'Royal Regale Dining Room', price: 574642 },
    ],
  },
  {
    slug: 'kids-bedroom',
    name: "Kid's Bedroom",
    bannerTitle: "KID'S BEDROOM INTERIOR",
    subtitle:
      "Fun, cute, quirky—your little one's room should be all this, without compromising on safety, space and storage.",
    designs: [
      { id: 1, title: "Kid's Room For Teenage Girl", price: 335893 },
      { id: 2, title: "Simple Kid's Room With Accent Wall With Sea And Coral Shades", price: 424124 },
      { id: 3, title: "Small Kid's Room With Huge Storage For Stationary And Toys", price: 222884 },
      { id: 4, title: "Spacious Kid's Room With Yellow Colour Tones", price: 298468 },
      { id: 5, title: 'Canary Kids Bedroom Interior Design', price: 136845 },
      { id: 6, title: "Kid's Room With Blue And Yellow Hues", price: 86771 },
      { id: 7, title: 'Navy Kids Bedroom Interior Design', price: 56843 },
      { id: 8, title: 'Artistic Kids Bedroom Interior Design', price: 49652 },
      { id: 9, title: 'Dignified Kids Bedroom Interior Design', price: 59648 },
      { id: 10, title: 'Atmospheric Kids Bedroom Interior Design', price: 75462 },
    ],
  },
  {
    slug: 'bathroom',
    name: 'Bathroom',
    bannerTitle: 'BATHROOM INTERIOR',
    subtitle:
      'Dreaming of those spa-like bathrooms in hotels? We can give you the look you want! Browse through our stunning bathroom designs.',
    designs: [
      { id: 1, title: 'Spacious Bathroom With Black Flooring And Brown Wall Tiles', price: 69652 },
      { id: 2, title: 'Contemporary Convenience Max Bathroom', price: 78553 },
      { id: 3, title: 'Contemporary Spacious Bathroom', price: 74525 },
      { id: 4, title: 'Modern Spacious Bathroom With Vanity', price: 46724 },
      { id: 5, title: 'Spacious Bathroom With Maximum Storage', price: 58642 },
      { id: 6, title: 'Contemporary Bathroom With Contrasting Palette', price: 64298 },
      { id: 7, title: 'Modern Spacious Bathroom', price: 245682 },
      { id: 8, title: 'Compact, Modern Bathroom', price: 75688 },
      { id: 9, title: 'Contemporary Spacious Bathroom With Glass Partition', price: 95426 },
      { id: 10, title: 'Modern Spacious Bathroom With Floating Vanity', price: 86462 },
    ],
  },
  {
    slug: 'wardrobe',
    name: 'Wardrobe',
    bannerTitle: 'WARDROBE INTERIOR',
    subtitle:
      'No matter how big or small your home is, you can never have enough of wardrobes and storage. Modular wardrobes in a variety of sizes, materials and finishes.',
    designs: [
      { id: 1, title: 'Mirrored Wardrobe With Storage Lofts', price: 228866 },
      { id: 2, title: 'Large Wooden Wardrobe With Glossy Finish', price: 254723 },
      { id: 3, title: 'Sliding Wardrobe With Small Seating Pocket', price: 347399 },
      { id: 4, title: 'Modern Sleek Wardrobe For A Compact Layout', price: 194164 },
      { id: 5, title: 'Swing And Sliding Wardrobe With Monochromatic Palette', price: 300397 },
      { id: 6, title: 'Fully Loaded Wardrobe With Dresser And Loft', price: 311533 },
      { id: 7, title: 'Full Height Wardrobe With Seamless Shutters', price: 81221 },
      { id: 8, title: 'Classic Style Wardrobe With White Tones', price: 121244 },
      { id: 9, title: 'Sleek Wardrobe With Long Handles', price: 227555 },
      { id: 10, title: 'Functional Wardrobe With Glossy Touch and Base Storage', price: 181631 },
    ],
  },
  {
    slug: 'pooja-room',
    name: 'Pooja Room',
    bannerTitle: 'POOJA ROOM INTERIOR',
    subtitle:
      "Your pooja room fills your home with spirituality and purity. Whether traditional as per Vastu or with a modern touch, explore our pooja room designs.",
    designs: [
      { id: 1, title: 'Contemporary, Multi-Functional Pooja Space', price: 228866 },
      { id: 2, title: 'Unique Contemporary Pooja Room', price: 254723 },
      { id: 3, title: 'Premium Pooja Room with Natural Lighting', price: 347399 },
      { id: 4, title: 'Classic Open Pooja Area', price: 194164 },
      { id: 5, title: 'Contemporary Pooja Room', price: 300397 },
      { id: 6, title: 'Classic Golden Pooja Room', price: 311533 },
      { id: 7, title: 'Traditional Pooja Room', price: 81221 },
      { id: 8, title: 'Pooja Room With Gold Leaf Walls', price: 121244 },
      { id: 9, title: 'Pooja Room With Blue Wall', price: 227555 },
      { id: 10, title: 'Unique Wooden Pooja Room', price: 181631 },
    ],
  },
];

export const grassTypes = [
  {
    slug: 'kentucky',
    name: 'Kentucky Bluegrass',
    season: 'Cool-Season Grass',
    costPerSqFt: 8,
    optimalTemp: '60°F to 75°F (15°C to 24°C)',
    climate: 'Moderate to high rainfall or supplemental irrigation needed.',
    tolerance: {
      cold: 'Excellent — withstands harsh winters and recovers in spring.',
      heat: 'Moderate — struggles in prolonged heat without irrigation.',
      shade: 'Low to Moderate — prefers full sun but tolerates light shade.',
    },
    maintenance: [
      'Water regularly, especially during dry summer spells.',
      'Fertilize in fall and spring to support growth cycles.',
      'Overseed periodically to maintain a dense, lush lawn.',
    ],
  },
  {
    slug: 'bermuda',
    name: 'Bermuda Grass',
    season: 'Warm-Season Grass',
    costPerSqFt: 10,
    optimalTemp: '75°F to 95°F (24°C to 35°C)',
    climate: 'Moderate rainfall; drought-tolerant once established. Ideal for tropical and subtropical areas.',
    tolerance: {
      cold: 'Moderate — dormant in winter, recovers in spring.',
      heat: 'Excellent — performs well in hot, arid conditions.',
      shade: 'Poor — prefers full sun (6+ hours of sunlight daily).',
    },
    maintenance: [
      'Water 1–1.5 inches per week with deep, infrequent watering.',
      'Use nitrogen-rich fertilizer during the active growing season.',
      'Maintain mowing height at 1–2 inches for a dense carpet.',
      'Consider overseeding with ryegrass for winter greenery.',
    ],
  },
  {
    slug: 'zoysia',
    name: 'Zoysia Grass',
    season: 'Warm-Season Grass',
    costPerSqFt: 6,
    optimalTemp: '75°F to 90°F (24°C to 32°C)',
    climate: 'Moderate rainfall; drought-tolerant once established.',
    tolerance: {
      cold: 'Better than most warm-season grasses; tolerates mild frosts.',
      heat: 'Excellent — tolerates high temperatures well.',
      shade: 'Moderate — thrives in full sun and handles partial shade.',
    },
    maintenance: [
      'Water 1 inch per week during the growing season.',
      'Apply balanced fertilizer in late spring through summer.',
      'Mow at 1–2 inches and aerate/dethatch periodically.',
    ],
  },
  {
    slug: 'fescue',
    name: 'Fescue Grass',
    season: 'Cool-Season Grass',
    costPerSqFt: 5,
    optimalTemp: '60°F to 75°F (15°C to 24°C)',
    climate: 'Moderate to high rainfall; consistent moisture is ideal.',
    tolerance: {
      cold: 'Excellent — stays green through winter in mild regions.',
      heat: 'Moderate — needs adequate water during warm spells.',
      shade: 'High — great choice for shaded lawns and tree-lined yards.',
    },
    maintenance: [
      'Water 1–1.5 inches weekly via deep soaking.',
      'Use nitrogen-rich fertilizer in fall and early spring.',
      'Keep grass at 2.5–4 inches height and overseed in fall.',
    ],
  },
  {
    slug: 'saint-augustine',
    name: 'Saint Augustine Grass',
    season: 'Warm-Season Grass',
    costPerSqFt: 9,
    optimalTemp: '80°F to 100°F (27°C to 38°C)',
    climate: 'Warm coastal and tropical regions with occasional irrigation in dry periods.',
    tolerance: {
      cold: 'Moderate — dormant in colder months, recovers quickly.',
      heat: 'Excellent — thrives in hot, sunny coastal climates.',
      shade: 'Good — performs well in partially shaded yards.',
    },
    maintenance: [
      'Water 1–1.5 inches per week deeply for strong root systems.',
      'Apply balanced fertilizer in spring and summer.',
      'Mow to 2.5–4 inches and inspect periodically for pests.',
    ],
  },
];

export async function seedDatabase() {
  const nurseryCount = await Nursery.countDocuments();
  if (nurseryCount === 0) {
    await Nursery.insertMany(initialNurseries);
    console.log(`Seeded ${initialNurseries.length} nurseries into MongoDB`);
  }

  const plantCount = await Plant.countDocuments();
  if (plantCount === 0) {
    await Plant.insertMany(initialPlants);
    console.log(`Seeded ${initialPlants.length} plants into MongoDB`);
  }
}
