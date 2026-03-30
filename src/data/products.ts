import { Product } from '../types'

export const products: Product[] = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 89.99,
    description: 'Premium sound with active noise cancellation and 30-hour battery life.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    category: 'Audio',
    badge: 'Best Seller',
  },
  {
    id: 2,
    name: 'Mechanical Keyboard',
    price: 129.99,
    description: 'Tactile brown switches, RGB backlight, and aluminum frame.',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=400&fit=crop',
    category: 'Accessories',
  },
  {
    id: 3,
    name: 'Minimalist Watch',
    price: 199.99,
    description: 'Swiss movement, sapphire glass, and genuine leather strap.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
    category: 'Wearables',
    badge: 'New',
  },
  {
    id: 4,
    name: 'Desk Lamp',
    price: 49.99,
    description: 'USB-C charging pad built-in, adjustable warm/cool light temperature.',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop',
    category: 'Home',
  },
  {
    id: 5,
    name: 'Leather Wallet',
    price: 39.99,
    description: 'Slim profile, RFID blocking, holds up to 8 cards.',
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=400&fit=crop',
    category: 'Accessories',
  },
  {
    id: 6,
    name: 'Portable Charger',
    price: 59.99,
    description: '20,000 mAh, 65W fast charging, charges 3 devices at once.',
    image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&h=400&fit=crop',
    category: 'Tech',
    badge: 'Sale',
  },
  {
    id: 7,
    name: 'Ceramic Mug',
    price: 24.99,
    description: 'Hand-thrown, dishwasher safe, 12 oz capacity.',
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&h=400&fit=crop',
    category: 'Home',
  },
  {
    id: 8,
    name: 'Sunglasses',
    price: 74.99,
    description: 'Polarized UV400 lenses, titanium frame, unisex design.',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop',
    category: 'Fashion',
    badge: 'New',
  },
]

export const categories = ['All', ...Array.from(new Set(products.map((p) => p.category)))]
