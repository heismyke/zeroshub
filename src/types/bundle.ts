/**
 * Bundle Types
 * 
 * Type definitions for bundle-related data structures
 */

export interface Bundle {
  id: string
  name: string
  description: string
  price: number
  originalPrice?: number
  imageUrl: string
  thumbnailUrl?: string
  items: BundleItem[]
  category?: string
  tags?: string[]
  featured?: boolean
  // Filter properties
  hairColor?: HairColor
  hairTexture?: HairTexture
  hairOrigin?: HairOrigin
  createdAt: string
  updatedAt: string
}

export interface BundleDetail extends Bundle {
  longDescription?: string
  specifications?: Record<string, unknown>
  reviews?: Review[]
  rating?: number
  stock?: number
}

export interface BundleItem {
  id: string
  name: string
  description?: string
  quantity: number
  imageUrl?: string
}

export interface Review {
  id: string
  userId: string
  userName: string
  rating: number
  comment: string
  createdAt: string
}

// Filter types
export type HairColor = 
  | 'black'
  | 'brown'
  | 'blonde'
  | 'red'
  | 'auburn'
  | 'mixed'
  | 'other'

export type HairTexture = 
  | 'straight'
  | 'wavy'
  | 'curly'
  | 'coily'
  | 'mixed'
  | 'other'

export type HairOrigin = 
  | 'brazilian'
  | 'peruvian'
  | 'indian'
  | 'malaysian'
  | 'mongolian'
  | 'european'
  | 'cambodian'
  | 'vietnamese'
  | 'burmese'
  | 'mixed'
  | 'other'

export interface BundleFilters {
  hairColor?: HairColor[]
  hairTexture?: HairTexture[]
  hairOrigin?: HairOrigin[]
}
