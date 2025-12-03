import { Product } from './types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Cashmere Trench Coat',
    brand: 'Aurum',
    price: 3200,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=600',
    category: 'Apparel',
    tags: ['classic', 'beige', 'winter'],
  },
  {
    id: 'p2',
    name: 'Leather Weekend Bag',
    brand: 'Vessel',
    price: 1850,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=600',
    category: 'Accessories',
    tags: ['travel', 'leather', 'brown'],
  },
  {
    id: 'p3',
    name: 'Silk Scarf "Héritage"',
    brand: 'Maison Soie',
    price: 450,
    image: 'https://images.unsplash.com/photo-1601924994987-69e2c83a54a0?auto=format&fit=crop&q=80&w=600',
    category: 'Accessories',
    tags: ['silk', 'pattern', 'luxury'],
  },
  {
    id: 'p4',
    name: 'Minimalist Chronograph',
    brand: 'Tempo',
    price: 8500,
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=600',
    category: 'Jewelry',
    tags: ['watch', 'gold', 'timepiece'],
  },
  {
    id: 'p5',
    name: 'Suede Loafers',
    brand: 'Caldwell',
    price: 680,
    image: 'https://images.unsplash.com/photo-1616406432452-07bc5928089c?auto=format&fit=crop&q=80&w=600',
    category: 'Shoes',
    tags: ['suede', 'casual', 'comfort'],
  },
  {
    id: 'p6',
    name: 'Signet Ring',
    brand: 'Aurum',
    price: 1200,
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=600',
    category: 'Jewelry',
    tags: ['gold', 'ring', 'minimal'],
  },
  {
    id: 'p7',
    name: 'Wool Fedora',
    brand: 'Chapeau',
    price: 320,
    image: 'https://images.unsplash.com/photo-1514327605112-b887c0e61c0a?auto=format&fit=crop&q=80&w=600',
    category: 'Accessories',
    tags: ['hat', 'black', 'structured'],
  },
  {
    id: 'p8',
    name: 'Oxford Shirt',
    brand: 'Standard',
    price: 240,
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=600',
    category: 'Apparel',
    tags: ['white', 'cotton', 'essential'],
  }
];

export const INITIAL_CLIENT_PROFILE = {
  name: 'Isabella V.',
  occasion: 'Weekend in Aspen',
  preferences: 'Quiet luxury, neutral tones, cashmere focus.',
};
