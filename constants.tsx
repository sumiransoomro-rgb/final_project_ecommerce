
import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Aura Minimalist Lamp',
    price: 129.99,
    description: 'A sculptural lighting piece that blends seamless aluminum with warm LED technology. Perfect for modern workspaces.',
    category: 'Home',
    image: 'https://picsum.photos/800/800?random=1',
    features: ['Dimmable LED', 'Touch Control', 'Energy Efficient'],
    stock: 15
  },
  {
    id: '2',
    name: 'Zenith Wireless ANC',
    price: 349.00,
    description: 'Studio-grade sound quality with industry-leading active noise cancellation. 40-hour battery life.',
    category: 'Tech',
    image: 'https://picsum.photos/800/800?random=2',
    features: ['Active Noise Cancelling', '40h Battery', 'Hi-Res Audio'],
    stock: 10
  },
  {
    id: '3',
    name: 'Terra Ceramic Set',
    price: 85.00,
    description: 'Hand-thrown stoneware finished with a unique reactive glaze. Includes 4 plates and 4 bowls.',
    category: 'Home',
    image: 'https://picsum.photos/800/800?random=3',
    features: ['Dishwasher Safe', 'Handmade', 'Non-toxic Glaze'],
    stock: 22
  },
  {
    id: '4',
    name: 'Nova Smart Watch',
    price: 199.50,
    description: 'The ultimate health and productivity companion. Track your vitals and stay connected effortlessly.',
    category: 'Tech',
    image: 'https://picsum.photos/800/800?random=4',
    features: ['Heart Rate Monitor', 'GPS Tracking', 'Water Resistant'],
    stock: 8
  },
  {
    id: '5',
    name: 'Kanso Linen Throw',
    price: 55.00,
    description: 'Ultra-soft European linen throw for those cozy evenings. Sustainable and breathable fabric.',
    category: 'Lifestyle',
    image: 'https://picsum.photos/800/800?random=5',
    features: ['100% Organic Linen', 'Breathable', 'Sustainable'],
    stock: 30
  },
  {
    id: '6',
    name: 'Focus Mechanical Keyboard',
    price: 159.00,
    description: 'Compact 75% layout with hot-swappable switches and customizable RGB lighting.',
    category: 'Tech',
    image: 'https://picsum.photos/800/800?random=6',
    features: ['Hot-swappable', 'Aluminum Case', 'Wireless/Wired'],
    stock: 12
  }
];
