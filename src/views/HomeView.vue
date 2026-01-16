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

    <!-- Featured Bundles Grid -->
    <div v-if="featuredBundles.length > 0" class="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-12 mb-32">
      <div 
        v-for="bundle in featuredBundles" 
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
import { onMounted } from 'vue'
import { useBundleStore } from '@/stores/bundle'
import { storeToRefs } from 'pinia'
import type { Bundle } from '@/types/bundle'

const bundleStore = useBundleStore()
const { featuredBundles } = storeToRefs(bundleStore)

onMounted(() => {
  bundleStore.fetchBundles()
})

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
</script>
