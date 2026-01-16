/**
 * Bundles API
 * 
 * API methods for bundle-related operations
 */

import { apiClient } from './client'
import type { Bundle, BundleDetail } from '@/types/bundle'

export const bundlesApi = {
  /**
   * Get all bundles
   */
  getAll: async (): Promise<Bundle[]> => {
    const response = await apiClient.get<Bundle[]>('/bundles')
    return response.data
  },

  /**
   * Get bundle by ID
   */
  getById: async (id: string): Promise<BundleDetail> => {
    const response = await apiClient.get<BundleDetail>(`/bundles/${id}`)
    return response.data
  },

  /**
   * Create a new bundle (admin only)
   */
  create: async (bundle: Partial<Bundle>): Promise<Bundle> => {
    const response = await apiClient.post<Bundle>('/bundles', bundle)
    return response.data
  },

  /**
   * Update bundle (admin only)
   */
  update: async (id: string, bundle: Partial<Bundle>): Promise<Bundle> => {
    const response = await apiClient.put<Bundle>(`/bundles/${id}`, bundle)
    return response.data
  },

  /**
   * Delete bundle (admin only)
   */
  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/bundles/${id}`)
  },
}

