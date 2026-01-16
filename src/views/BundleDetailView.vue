<template>
  <main class="pt-24 pb-20 max-w-7xl mx-auto px-6">
    <div v-if="loading" class="text-center py-20 text-zinc-500">
      Loading...
    </div>
    <div v-else-if="error" class="text-center py-20 text-zinc-500">
      {{ error }}
    </div>
    <div v-else-if="!currentBundle" class="text-center py-20 text-zinc-500">
      Bundle not found
    </div>
    
    <div v-else class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
      <div class="sticky top-32">
        <div class="relative aspect-[3/4] overflow-hidden bg-zinc-100 rounded-sm">
          <img 
            :src="currentBundle.imageUrl" 
            :alt="currentBundle.name" 
            class="w-full h-full object-cover object-center grayscale contrast-[1.1]"
          />
        </div>
      </div>
      
      <div class="py-5">
        <h1 class="text-4xl lg:text-5xl font-medium tracking-tighter text-zinc-900 mb-6">
          {{ currentBundle.name }}
        </h1>
        <p class="text-lg text-zinc-500 font-light leading-relaxed mb-8">
          {{ currentBundle.description }}
        </p>
        
        <div class="flex items-center gap-4 mb-10 pb-10 border-b border-zinc-200">
          <span class="text-3xl font-medium text-zinc-900">
            ${{ currentBundle.price.toFixed(2) }}
          </span>
          <span 
            v-if="currentBundle.originalPrice" 
            class="text-xl text-zinc-400 line-through"
          >
            ${{ currentBundle.originalPrice.toFixed(2) }}
          </span>
        </div>

        <div v-if="currentBundle.items && currentBundle.items.length > 0" class="mb-10">
          <h2 class="text-sm font-semibold uppercase tracking-widest text-zinc-400 mb-6">What's Included</h2>
          <ul class="space-y-4">
            <li 
              v-for="item in currentBundle.items" 
              :key="item.id" 
              class="flex justify-between items-center text-base text-zinc-600"
            >
              <span class="font-light">{{ item.name }}</span>
              <span 
                v-if="item.quantity > 1" 
                class="text-sm text-zinc-400"
              >
                x{{ item.quantity }}
              </span>
            </li>
          </ul>
        </div>

        <button class="w-full py-4 px-8 text-base font-medium text-white bg-zinc-900 border-0 rounded-sm hover:bg-zinc-800 transition-colors duration-200 mb-6">
          Add to Cart
        </button>

        <div class="text-xs text-zinc-400 font-light space-y-2">
          <p>Free shipping on orders over $200</p>
          <p>30-day return policy</p>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { useBundleStore } from '@/stores/bundle'
import { storeToRefs } from 'pinia'

const route = useRoute()
const bundleStore = useBundleStore()
const { currentBundle, loading, error } = storeToRefs(bundleStore)

onMounted(() => {
  const bundleId = route.params.id as string
  bundleStore.fetchBundleById(bundleId)
})

onUnmounted(() => {
  bundleStore.clearCurrentBundle()
})
</script>
