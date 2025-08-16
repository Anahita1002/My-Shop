import type { Product } from '../type';

export const products: Product[] = [
  {
    id: 'p-001',
    title: 'Noise-Canceling Headphones',
    price: 899900, // ₹8,999.00
    rating: 4.5,
    stock: 12,
    category: 'Electronics',
    image: 'https://picsum.photos/seed/hp/800/600',
    description: 'Wireless over-ear ANC headphones with 30h battery life.'
  },
  {
    id: 'p-002',
    title: 'Mechanical Keyboard',
    price: 499900,
    rating: 4.3,
    stock: 8,
    category: 'Electronics',
    image: 'https://picsum.photos/seed/kb/800/600',
    description: 'Hot-swappable keys, RGB, and aluminum frame.'
  },
  {
    id: 'p-003',
    title: 'Ceramic Coffee Mug',
    price: 49900,
    rating: 4.7,
    stock: 25,
    category: 'Home',
    image: 'https://picsum.photos/seed/mug/800/600',
    description: 'Matte finish 350ml mug. Dishwasher safe.'
  },
  {
    id: 'p-004',
    title: 'Running Shoes',
    price: 299900,
    rating: 4.1,
    stock: 0,
    category: 'Fashion',
    image: 'https://picsum.photos/seed/shoes/800/600',
    description: 'Lightweight trainers for daily runs.'
  }
];
