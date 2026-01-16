/**
 * Bundle Store
 * 
 * Pinia store for managing bundle state
 */

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Bundle, BundleDetail } from '@/types/bundle'
import { mockBundles } from '@/data/mockBundles'

export const useBundleStore = defineStore('bundle', () => {
  // State
  const bundles = ref<Bundle[]>([])
  const currentBundle = ref<BundleDetail | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  // Getters
  const featuredBundles = computed(() => 
    bundles.value.filter(bundle => bundle.featured)
  )

  const bundlesByCategory = computed(() => {
    const grouped: Record<string, Bundle[]> = {}
    bundles.value.forEach(bundle => {
      const category = bundle.category || 'uncategorized'
      if (!grouped[category]) {
        grouped[category] = []
      }
      grouped[category].push(bundle)
    })
    return grouped
  })

  // Actions
  async function fetchBundles() {
    loading.value = true
    error.value = null
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500))
      // Use mock data instead of API
      bundles.value = [...mockBundles]
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to fetch bundles'
      console.error('Error fetching bundles:', err)
    } finally {
      loading.value = false
    }
  }

  async function fetchBundleById(id: string) {
    loading.value = true
    error.value = null
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 300))
      // Find bundle in mock data
      const bundle = mockBundles.find(b => b.id === id)
      if (bundle) {
        // Convert to BundleDetail with additional info
        currentBundle.value = {
          ...bundle,
          longDescription: `${bundle.description} This premium bundle includes everything you need for a perfect hair installation.`,
          rating: 4.5,
          stock: 10,
        } as BundleDetail
      } else {
        error.value = 'Bundle not found'
      }
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to fetch bundle'
      console.error('Error fetching bundle:', err)
    } finally {
      loading.value = false
    }
  }

  function clearCurrentBundle() {
    currentBundle.value = null
  }

  return {
    // State
    bundles,
    currentBundle,
    loading,
    error,
    // Getters
    featuredBundles,
    bundlesByCategory,
    // Actions
    fetchBundles,
    fetchBundleById,
    clearCurrentBundle,
  }
})
