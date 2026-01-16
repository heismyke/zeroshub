/**
 * Mock Bundle Data
 * 
 * Sample bundles for development/testing
 * Uses images from public folder: bundle.jpg and bundle_model.jpg
 */

import type { Bundle } from '@/types/bundle'

export const mockBundles: Bundle[] = [
  {
    id: '1',
    name: 'Premium Brazilian Bundle',
    description: 'High-quality Brazilian hair bundle with natural texture and shine. Perfect for extensions and weaves.',
    price: 299.99,
    originalPrice: 399.99,
    imageUrl: '/bundle.jpg',
    thumbnailUrl: '/bundle.jpg',
    items: [
      { id: '1-1', name: 'Brazilian Hair Weave', quantity: 3 },
      { id: '1-2', name: 'Hair Clips', quantity: 1 },
    ],
    category: 'premium',
    tags: ['brazilian', 'premium', 'popular'],
    featured: true,
    hairColor: 'black',
    hairTexture: 'straight',
    hairOrigin: 'brazilian',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
  },
  {
    id: '2',
    name: 'Peruvian Curly Collection',
    description: 'Beautiful Peruvian curly hair bundle with natural curl pattern. Great for curly styles and textures.',
    price: 349.99,
    originalPrice: 449.99,
    imageUrl: '/bundle_model.jpg',
    thumbnailUrl: '/bundle_model.jpg',
    items: [
      { id: '2-1', name: 'Peruvian Curly Hair', quantity: 4 },
      { id: '2-2', name: 'Hair Care Kit', quantity: 1 },
    ],
    category: 'curly',
    tags: ['peruvian', 'curly', 'natural'],
    featured: true,
    hairColor: 'brown',
    hairTexture: 'curly',
    hairOrigin: 'peruvian',
    createdAt: '2024-01-16T10:00:00Z',
    updatedAt: '2024-01-16T10:00:00Z',
  },
  {
    id: '3',
    name: 'Indian Wavy Luxury Set',
    description: 'Premium Indian hair bundle with soft wavy texture. Versatile and easy to style for any occasion.',
    price: 279.99,
    originalPrice: 379.99,
    imageUrl: '/bundle_model.jpg',
    thumbnailUrl: '/bundle_model.jpg',
    items: [
      { id: '3-1', name: 'Indian Wavy Hair', quantity: 3 },
      { id: '3-2', name: 'Styling Tools', quantity: 1 },
    ],
    category: 'wavy',
    tags: ['indian', 'wavy', 'luxury'],
    featured: false,
    hairColor: 'black',
    hairTexture: 'wavy',
    hairOrigin: 'indian',
    createdAt: '2024-01-17T10:00:00Z',
    updatedAt: '2024-01-17T10:00:00Z',
  },
]
