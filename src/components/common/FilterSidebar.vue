<template>
  <aside 
    class="hidden lg:block lg:col-span-3 sticky top-32 self-start space-y-12 lg:sticky lg:top-32 lg:self-start fixed top-0 -left-full w-80 max-w-[85vw] h-screen max-h-screen z-[1000] bg-zinc-50 border-r border-zinc-200 transition-[left] duration-300 overflow-y-auto"
    :class="{ '!left-0': isMobileOpen && isMobile }"
  >
    <!-- Structure / Texture -->
    <div>
      <h3 class="text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-4">Structure</h3>
      <div class="space-y-2">
        <label 
          v-for="texture in hairTextures" 
          :key="texture.value"
          class="flex items-center gap-3 cursor-pointer group"
        >
          <div class="custom-checkbox relative w-4 h-4">
            <input 
              type="checkbox" 
              class="absolute opacity-0 w-full h-full cursor-pointer"
              :checked="selectedFilters.hairTexture?.includes(texture.value)"
              @change="toggleFilter('hairTexture', texture.value)"
            >
            <div class="w-4 h-4 border border-zinc-300 rounded-[4px] transition-colors flex items-center justify-center group-hover:border-zinc-400">
              <svg class="w-2.5 h-2.5 text-white opacity-0 transition-opacity" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
          </div>
          <span class="text-sm text-zinc-600 group-hover:text-zinc-900 transition-colors">{{ texture.label }}</span>
        </label>
      </div>
    </div>

    <!-- Origin -->
    <div>
      <h3 class="text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-4">Origin</h3>
      <div class="flex flex-wrap gap-2">
        <button
          v-for="origin in hairOrigins"
          :key="origin.value"
          class="px-3 py-1.5 border rounded-md text-xs font-medium transition-all"
          :class="selectedFilters.hairOrigin?.includes(origin.value) 
            ? 'border-zinc-900 bg-zinc-900 text-white shadow-sm' 
            : 'border-zinc-200 text-zinc-600 hover:border-zinc-400 hover:text-zinc-900'"
          @click="toggleOriginFilter(origin.value)"
        >
          {{ origin.label }}
        </button>
      </div>
    </div>

    <!-- Length Slider (Visual Only) -->
    <div>
      <h3 class="text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-4">Length</h3>
      <div class="relative w-full h-1 bg-zinc-200 rounded-full">
        <div class="absolute left-0 top-0 h-full bg-zinc-900 w-1/2 rounded-full"></div>
        <div class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-zinc-900 rounded-full shadow-sm cursor-pointer hover:scale-110 transition-transform"></div>
      </div>
      <div class="flex justify-between mt-2 text-xs text-zinc-500 font-medium">
        <span>12"</span>
        <span>30"</span>
      </div>
    </div>

    <!-- Close button for mobile -->
    <button 
      v-if="isMobile" 
      class="lg:hidden absolute top-4 right-4 w-8 h-8 flex items-center justify-center text-zinc-600 hover:text-zinc-900 transition-colors"
      @click="$emit('close')"
      aria-label="Close filters"
    >
      <span class="iconify" data-icon="lucide:x" data-width="20"></span>
    </button>
  </aside>

  <!-- Mobile overlay -->
  <div 
    v-if="isMobile && isMobileOpen" 
    class="fixed inset-0 bg-black/40 backdrop-blur-sm z-[999] lg:hidden"
    @click="$emit('close')"
  ></div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import type { HairTexture, HairOrigin, BundleFilters } from '@/types/bundle'

interface Props {
  filters: BundleFilters
  isMobile?: boolean
  isMobileOpen?: boolean
}

interface Emits {
  (e: 'update:filters', filters: BundleFilters): void
  (e: 'close'): void
}

const props = withDefaults(defineProps<Props>(), {
  isMobile: false,
  isMobileOpen: false,
})

const emit = defineEmits<Emits>()

const selectedFilters = ref<BundleFilters>({ ...props.filters })

const hairTextures = [
  { value: 'straight' as HairTexture, label: 'Straight' },
  { value: 'wavy' as HairTexture, label: 'Body Wave' },
  { value: 'curly' as HairTexture, label: 'Deep Curl' },
  { value: 'coily' as HairTexture, label: 'Coily' },
  { value: 'mixed' as HairTexture, label: 'Mixed' },
]

const hairOrigins = [
  { value: 'brazilian' as HairOrigin, label: 'Brazilian' },
  { value: 'peruvian' as HairOrigin, label: 'Peruvian' },
  { value: 'indian' as HairOrigin, label: 'Indian' },
  { value: 'malaysian' as HairOrigin, label: 'Malaysian' },
  { value: 'mongolian' as HairOrigin, label: 'Mongolian' },
  { value: 'european' as HairOrigin, label: 'European' },
  { value: 'cambodian' as HairOrigin, label: 'Cambodian' },
  { value: 'vietnamese' as HairOrigin, label: 'Vietnamese' },
  { value: 'burmese' as HairOrigin, label: 'Burmese' },
]

function toggleFilter(
  filterType: 'hairTexture',
  value: HairTexture
) {
  const currentArray = selectedFilters.value[filterType] || []
  const index = currentArray.indexOf(value)
  
  if (index > -1) {
    selectedFilters.value[filterType] = currentArray.filter((item) => item !== value)
  } else {
    selectedFilters.value[filterType] = [...currentArray, value]
  }

  if (selectedFilters.value[filterType]?.length === 0) {
    delete selectedFilters.value[filterType]
  }

  emit('update:filters', { ...selectedFilters.value })
}

function toggleOriginFilter(value: HairOrigin) {
  const currentArray = selectedFilters.value.hairOrigin || []
  const index = currentArray.indexOf(value)
  
  if (index > -1) {
    selectedFilters.value.hairOrigin = currentArray.filter((item) => item !== value)
  } else {
    selectedFilters.value.hairOrigin = [...currentArray, value]
  }

  if (selectedFilters.value.hairOrigin?.length === 0) {
    delete selectedFilters.value.hairOrigin
  }

  emit('update:filters', { ...selectedFilters.value })
}

// Watch for prop changes
watch(() => props.filters, (newFilters) => {
  selectedFilters.value = { ...newFilters }
}, { deep: true })
</script>
