export interface Product {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  price: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Noise-Canceling Headphones',
    description:
      'Premium over-ear headphones with adaptive noise cancellation, 30-hour battery life, and crystal-clear audio. Perfect for travel, work, and deep focus sessions.',
    imageUrl:
      'assets/products/p1.jpg',
    price: '$299',
  },
  {
    id: 'p2',
    name: 'Smart Water Bottle',
    description:
      'An intelligent hydration companion that tracks your daily water intake, glows to remind you to drink, and syncs with your phone via Bluetooth.',
     imageUrl:
      'assets/products/p2.jpg',
     price: '$79',
  },
  {
    id: 'p3',
    name: 'Ergonomic Office Chair',
    description:
      'Designed for long work hours, featuring adjustable lumbar support, breathable mesh backing, and multi-directional armrests for ultimate comfort.',
    imageUrl:
      'assets/products/p3.jpg',
    price: '$549',
  },
  {
    id: 'p4',
    name: 'Modern LED Desk Lamp',
    description:
      'Minimalist desk lamp with adjustable brightness, warm and cool lighting modes, and energy-efficient LED technology for eye-friendly illumination.',
    imageUrl:
      'assets/products/p4.jpg',
      price: '$59',
  },
  {
    id: 'p5',
    name: 'Portable Power Bank (20,000mAh)',
    description:
      'High-capacity fast-charging power bank with dual USB-C ports and smart power delivery. Keeps your devices powered throughout the day.',
    imageUrl:
      'assets/products/p5.jpg',
    price: '$49',
  },
  {
    id: 'p6',
    name: 'Standing Desk Converter',
    description:
      'Transform any desk into a sit-stand workstation with smooth height adjustment, sturdy build quality, and ample space for dual monitors.',
    imageUrl:
      'assets/products/p6.jpg',
    price: '$249',
  },
];