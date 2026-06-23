/**
 * Mock data store for Aurelia Fine Jewelry.
 *
 * In a production deployment this file is deleted entirely; everything that
 * imports from `services/api.js` keeps working unchanged because the
 * service layer is the only thing that knows where data comes from.
 */

export const categories = [
  {
    id: 'rings',
    name: 'Rings',
    description: 'Engagement rings, gold bands, and gemstone rings.',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80',
  },
  {
    id: 'necklaces',
    name: 'Necklaces',
    description: 'Diamond pendants, gold chains, and statement necklaces.',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80',
  },
  {
    id: 'earrings',
    name: 'Earrings',
    description: 'Gold hoops, diamond studs, and elegant drops.',
    image: 'https://images.unsplash.com/photo-1635767798638-3e25273a8236?w=800&q=80',
  },
  {
    id: 'bracelets',
    name: 'Bracelets',
    description: 'Tennis bracelets, gold bangles, and delicate cuffs.',
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80',
  },
];

export const products = [
  {
    id: 'r-001',
    categoryId: 'rings',
    name: 'Eternal Solitaire Diamond Ring',
    price: 2499.0,
    rating: 4.9,
    reviewCount: 142,
    stock: 8,
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=1000&q=80',
      'https://images.unsplash.com/photo-1598560917505-59a3ad559071?w=1000&q=80',
    ],
    description:
      'A breathtaking 1.5 carat round-cut solitaire diamond, exceptionally graded for brilliance and set in a classic 18k yellow gold four-prong band.',
    specs: { Metal: '18k Yellow Gold', Stone: 'Natural Diamond', Cut: 'Ideal Round Brilliant', Carat: '1.5 ct', Setting: '4-Prong Solitaire' },
  },
  {
    id: 'r-002',
    categoryId: 'rings',
    name: 'Verdant Emerald Halo Ring',
    price: 1850.0,
    rating: 4.8,
    reviewCount: 63,
    stock: 5,
    images: [
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=1000&q=80',
    ],
    description:
      'An exquisite oval-cut Colombian emerald surrounded by a micro-pavé diamond halo, crafted in solid 14k white gold for a timeless, regal appearance.',
    specs: { Metal: '14k White Gold', Stone: 'Natural Emerald & Diamonds', Cut: 'Oval Cut', Carat: '1.2 ct Emerald, 0.3 ct Diamonds', Setting: 'Halo Prong' },
  },
  {
    id: 'r-003',
    categoryId: 'rings',
    name: 'Aurelia Classic Gold Band',
    price: 550.0,
    rating: 4.7,
    reviewCount: 204,
    stock: 25,
    images: [
      'https://images.unsplash.com/photo-1589674781759-c21c37956a44?w=1000&q=80',
    ],
    description:
      'A timeless, highly polished 18k yellow gold wedding band. Features a comfort-fit interior and a gently domed silhouette.',
    specs: { Metal: '18k Yellow Gold', Width: '4mm', Fit: 'Comfort Fit', Finish: 'High Polish' },
  },
  {
    id: 'n-001',
    categoryId: 'necklaces',
    name: 'Celestial Diamond Pendant',
    price: 1200.0,
    rating: 4.8,
    reviewCount: 95,
    stock: 12,
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1000&q=80',
    ],
    description:
      'A delicate starburst pendant encrusted with brilliant-cut diamonds, suspended from an adjustable 14k white gold cable chain.',
    specs: { Metal: '14k White Gold', Stone: 'Diamonds', Length: '16-18 inches', Clasp: 'Lobster Clasp', Carat: '0.45 ct' },
  },
  {
    id: 'n-002',
    categoryId: 'necklaces',
    name: 'Lustrous Akoya Pearl Strand',
    price: 950.0,
    rating: 4.9,
    reviewCount: 47,
    stock: 6,
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=1000&q=80',
    ],
    description:
      'A classic 18-inch strand of hand-selected Japanese Akoya pearls, showcasing rich luster and matching cream-pink overtones, finished with a safety filigree clasp.',
    specs: { Metal: '14k Yellow Gold Clasp', PearlType: 'Japanese Akoya', PearlSize: '7.0 - 7.5 mm', Length: '18 inches', Grade: 'AAA' },
  },
  {
    id: 'n-003',
    categoryId: 'necklaces',
    name: 'Sovereign Gold Link Chain',
    price: 780.0,
    rating: 4.6,
    reviewCount: 112,
    stock: 18,
    images: [
      'https://images.unsplash.com/photo-1618403088890-3d9ff6f4c8db?w=1000&q=80',
    ],
    description:
      'A bold and modern paperclip link chain in solid 14k yellow gold, perfect for layering or wearing as a standalone statement.',
    specs: { Metal: '14k Yellow Gold', Type: 'Paperclip Link', Length: '20 inches', LinkWidth: '3.5mm' },
  },
  {
    id: 'er-001',
    categoryId: 'earrings',
    name: 'Seraphim Diamond Studs',
    price: 1599.0,
    rating: 4.9,
    reviewCount: 156,
    stock: 9,
    images: [
      'https://images.unsplash.com/photo-1635767798638-3e25273a8236?w=1000&q=80',
    ],
    description:
      'Classic four-prong round brilliant diamond studs totaling 1.0 carat weight, set in hypoallergenic and enduring platinum.',
    specs: { Metal: 'Platinum', Stone: 'Natural Diamonds', Cut: 'Very Good', Carat: '1.0 ct (total weight)', Backing: 'Screw Back' },
  },
  {
    id: 'er-002',
    categoryId: 'earrings',
    name: 'Helios Ribbed Gold Hoops',
    price: 420.0,
    rating: 4.7,
    reviewCount: 88,
    stock: 30,
    images: [
      'https://images.unsplash.com/photo-1630019852942-f89202989a59?w=1000&q=80',
    ],
    description:
      'Chunky, vintage-inspired ribbed hoop earrings crafted in 18k yellow gold-plated sterling silver for a bold daily accessory.',
    specs: { Metal: '18k Gold Plated Silver', Diameter: '25mm', Weight: '8.5g', Closure: 'Hinge Back' },
  },
  {
    id: 'er-003',
    categoryId: 'earrings',
    name: 'Dewdrop Aquamarine Earrings',
    price: 680.0,
    rating: 4.8,
    reviewCount: 39,
    stock: 7,
    images: [
      'https://images.unsplash.com/photo-1588444839799-eb0c2a238612?w=1000&q=80',
    ],
    description:
      'Shimmering pear-shaped aquamarine droplets suspended from dainty diamond-accented 14k white gold hooks.',
    specs: { Metal: '14k White Gold', Stone: 'Aquamarine & Diamond', AquamarineCarat: '1.6 ct (total weight)', Length: '22mm' },
  },
  {
    id: 'b-001',
    categoryId: 'bracelets',
    name: 'Imperial Diamond Tennis Bracelet',
    price: 3800.0,
    rating: 5.0,
    reviewCount: 34,
    stock: 4,
    images: [
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=1000&q=80',
    ],
    description:
      'A breathtaking line of round brilliant-cut diamonds totaling 4.0 carats, hand-set in highly polished 18k white gold.',
    specs: { Metal: '18k White Gold', Stone: 'Natural Diamonds', Carat: '4.0 ct', Length: '7 inches', Clasp: 'Double-safety box clasp' },
  },
  {
    id: 'b-002',
    categoryId: 'bracelets',
    name: 'Odyssey Textured Cuff',
    price: 890.0,
    rating: 4.6,
    reviewCount: 52,
    stock: 11,
    images: [
      'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=1000&q=80',
    ],
    description:
      'A bold, hand-carved open cuff bracelet in solid sterling silver with a unique brushed texture and organic silhouette.',
    specs: { Metal: 'Sterling Silver', Finish: 'Brushed Antique', Width: '1.2 inches', Size: 'Adjustable' },
  },
];
