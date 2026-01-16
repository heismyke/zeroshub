<template>
  <main class="pt-24 pb-20 max-w-7xl mx-auto px-6">
    <!-- Hero / Concept -->
    <header class="mb-24 mt-10 md:mt-20">
      <h1 class="text-5xl md:text-7xl font-medium tracking-tighter leading-[0.9] text-zinc-900 mb-6">
        Texture as<br>
        <span class="text-zinc-400">Architecture.</span>
      </h1>
      <p class="text-zinc-500 text-lg max-w-md leading-relaxed font-light">
        Curated raw hair bundles designed for volume, longevity, and form. Zero processing. Zero compromises.
      </p>
    </header>

    <!-- Layout Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">
      
      <!-- Sidebar Filters -->
      <FilterSidebar
        :filters="filters"
        :is-mobile="isMobile"
        :is-mobile-open="isFilterOpen"
        @update:filters="updateFilters"
        @close="isFilterOpen = false"
      />

      <!-- Product Grid -->
      <div class="col-span-1 lg:col-span-9">
        
        <!-- Toolbar Mobile -->
        <div class="lg:hidden flex items-center justify-between mb-8 pb-4 border-b border-zinc-100">
          <button 
            class="flex items-center gap-2 text-sm font-medium text-zinc-900"
            @click="isFilterOpen = !isFilterOpen"
          >
            <span class="iconify" data-icon="lucide:sliders-horizontal" data-width="16"></span>
            Filter
            <span v-if="hasActiveFilters" class="ml-1 text-zinc-400">({{ activeFilterCount }})</span>
          </button>
          <span class="text-xs text-zinc-400">{{ filteredBundles.length }} Items</span>
        </div>

        <!-- Loading State -->
        <div v-if="loading" class="text-center py-20 text-zinc-500">
          Loading...
        </div>

        <!-- Error State -->
        <div v-else-if="error" class="text-center py-20 text-zinc-500">
          {{ error }}
        </div>

        <!-- Empty State -->
        <div v-else-if="filteredBundles.length === 0" class="text-center py-20">
          <p class="text-zinc-500 mb-4">No bundles match your filters</p>
          <button 
            v-if="hasActiveFilters" 
            class="px-4 py-2 text-sm font-medium text-zinc-600 border border-zinc-200 rounded-md hover:border-zinc-400 hover:text-zinc-900 transition-all"
            @click="clearAllFilters"
          >
            Clear Filters
          </button>
        </div>

        <!-- Grid -->
        <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-12">
          <div 
            v-for="bundle in filteredBundles" 
            :key="bundle.id"
            class="group cursor-pointer"
            @click="$router.push(`/bundle/${bundle.id}`)"
          >
            <div class="relative aspect-[3/4] overflow-hidden bg-zinc-100 rounded-sm mb-4">
              <img 
                :src="bundle.imageUrl" 
                :alt="bundle.name" 
                class="w-full h-full object-cover object-center grayscale contrast-[1.1] group-hover:scale-105 transition-transform duration-700 ease-out img-fade-in"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <!-- Quick Action -->
              <div class="absolute bottom-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <button class="bg-white/90 backdrop-blur text-zinc-900 p-3 rounded-full shadow-lg hover:bg-zinc-900 hover:text-white transition-colors">
                  <span class="iconify" data-icon="lucide:plus" data-width="18" style="stroke-width: 1.5;"></span>
                </button>
              </div>
              
              <!-- Tag -->
              <div v-if="bundle.featured" class="absolute top-4 left-4">
                <span class="bg-white/80 backdrop-blur px-2 py-1 text-[10px] uppercase tracking-widest font-semibold rounded-sm">Best Seller</span>
              </div>
            </div>
            <div class="flex justify-between items-start">
              <div>
                <h3 class="text-base font-medium text-zinc-900 tracking-tight group-hover:text-zinc-600 transition-colors">
                  {{ bundle.name }}
                </h3>
                <p class="text-sm text-zinc-500 font-light mt-0.5">
                  {{ getBundleSubtitle(bundle) }}
                </p>
              </div>
              <span class="text-sm font-medium text-zinc-900">${{ bundle.price.toFixed(2) }}</span>
            </div>
            <!-- Options preview -->
            <div class="flex gap-2 mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div 
                v-for="(color, idx) in getColorOptions(bundle)" 
                :key="idx"
                class="w-3 h-3 rounded-full border border-white ring-1 ring-zinc-200"
                :style="{ backgroundColor: color }"
              ></div>
            </div>
          </div>
        </div>

        <!-- Pagination / Load More -->
        <div class="mt-20 flex justify-center">
          <button class="group flex items-center gap-3 px-6 py-3 border border-zinc-200 rounded-full hover:border-zinc-900 transition-colors duration-300">
            <span class="text-sm font-medium text-zinc-600 group-hover:text-zinc-900">View All Textures</span>
            <span class="iconify text-zinc-400 group-hover:text-zinc-900 transition-colors" data-icon="lucide:arrow-right" data-width="16" style="stroke-width: 1.5;"></span>
          </button>
        </div>
      </div>
    </div>

    <!-- Abstract Feature Section -->
    <section class="mt-32 border-t border-zinc-200 pt-20">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div class="space-y-4">
          <div class="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center mb-6">
            <span class="iconify text-zinc-900" data-icon="lucide:aperture" data-width="20" style="stroke-width: 1.5;"></span>
          </div>
          <h4 class="text-lg font-medium tracking-tight text-zinc-900">Single Donor</h4>
          <p class="text-sm text-zinc-500 font-light leading-relaxed">
            Ethically sourced from single donors to ensure cuticle alignment and longevity. Uniformity in every bundle.
          </p>
        </div>
        <div class="space-y-4">
          <div class="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center mb-6">
            <span class="iconify text-zinc-900" data-icon="lucide:layers" data-width="20" style="stroke-width: 1.5;"></span>
          </div>
          <h4 class="text-lg font-medium tracking-tight text-zinc-900">Double Drawn</h4>
          <p class="text-sm text-zinc-500 font-light leading-relaxed">
            Fullness from root to tip. Our rigorous sorting process eliminates shorter strands for maximum volume.
          </p>
        </div>
        <div class="space-y-4">
          <div class="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center mb-6">
            <span class="iconify text-zinc-900" data-icon="lucide:infinity" data-width="20" style="stroke-width: 1.5;"></span>
          </div>
          <h4 class="text-lg font-medium tracking-tight text-zinc-900">3+ Year Lifespan</h4>
          <p class="text-sm text-zinc-500 font-light leading-relaxed">
            Engineered for endurance. With proper maintenance, zerohub extensions retain their luster for years.
          </p>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useBundleStore } from '@/stores/bundle'
import { storeToRefs } from 'pinia'
import FilterSidebar from '@/components/common/FilterSidebar.vue'
import type { BundleFilters, Bundle } from '@/types/bundle'

const bundleStore = useBundleStore()
const { bundles, loading, error } = storeToRefs(bundleStore)

const filters = ref<BundleFilters>({})
const isFilterOpen = ref(false)
const isMobile = ref(false)

// Check if mobile on mount and resize
function checkMobile() {
  isMobile.value = window.innerWidth < 1024 // lg breakpoint
}

onMounted(() => {
  bundleStore.fetchBundles()
  checkMobile()
  window.addEventListener('resize', checkMobile)
})

onUnmounted(() => {
  window.removeEventListener('resize', checkMobile)
})

// Filter bundles based on selected filters
const filteredBundles = computed(() => {
  if (!bundles.value.length) return []
  
  return bundles.value.filter((bundle) => {
    // Hair Texture filter
    if (filters.value.hairTexture && filters.value.hairTexture.length > 0) {
      if (!bundle.hairTexture || !filters.value.hairTexture.includes(bundle.hairTexture)) {
        return false
      }
    }

    // Hair Origin filter
    if (filters.value.hairOrigin && filters.value.hairOrigin.length > 0) {
      if (!bundle.hairOrigin || !filters.value.hairOrigin.includes(bundle.hairOrigin)) {
        return false
      }
    }

    return true
  })
})

const hasActiveFilters = computed(() => {
  return !!(
    (filters.value.hairTexture && filters.value.hairTexture.length > 0) ||
    (filters.value.hairOrigin && filters.value.hairOrigin.length > 0)
  )
})

const activeFilterCount = computed(() => {
  let count = 0
  if (filters.value.hairTexture) count += filters.value.hairTexture.length
  if (filters.value.hairOrigin) count += filters.value.hairOrigin.length
  return count
})

function updateFilters(newFilters: BundleFilters) {
  filters.value = { ...newFilters }
}

function clearAllFilters() {
  filters.value = {}
  updateFilters({})
}

function getBundleSubtitle(bundle: Bundle): string {
  const parts: string[] = []
  if (bundle.hairOrigin) {
    const origin = bundle.hairOrigin.charAt(0).toUpperCase() + bundle.hairOrigin.slice(1)
    parts.push(origin)
  }
  if (bundle.hairTexture) {
    const texture = bundle.hairTexture.charAt(0).toUpperCase() + bundle.hairTexture.slice(1)
    parts.push(texture)
  }
  return parts.join(' ') || bundle.description
}

function getColorOptions(bundle: Bundle): string[] {
  // Return color options based on bundle hair color
  const colorMap: Record<string, string[]> = {
    black: ['#27272a'],
    brown: ['#27272a', '#524037'],
    blonde: ['#3f3f46'],
  }
  return colorMap[bundle.hairColor || 'black'] || ['#27272a']
}
</script>
