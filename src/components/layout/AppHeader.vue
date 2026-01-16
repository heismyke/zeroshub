<template>
  <nav class="fixed top-0 left-0 right-0 z-50 border-b border-zinc-200/60 bg-zinc-50/80 backdrop-blur-md">
    <div class="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
      <div class="flex items-center gap-8">
        <router-link to="/" class="hover:opacity-70 transition-opacity">
          <img src="/brandlogo.png" alt="zerohub" class="h-8 w-auto" />
        </router-link>
        <div class="hidden md:flex items-center gap-6 text-sm text-zinc-500 font-medium">
          <router-link to="/bundles" class="hover:text-zinc-900 transition-colors">Origins</router-link>
          <router-link to="/bundles" class="text-zinc-900">Collection 01</router-link>
          <a href="#" class="hover:text-zinc-900 transition-colors">Care</a>
        </div>
      </div>
      
      <div class="flex items-center gap-4">
        <button class="p-2 hover:bg-zinc-100 rounded-full transition-colors group">
          <span class="iconify text-zinc-600 group-hover:text-zinc-900" data-icon="lucide:search" data-width="20" style="stroke-width: 1.5;"></span>
        </button>
        <button class="relative p-2 hover:bg-zinc-100 rounded-full transition-colors group">
          <span class="iconify text-zinc-600 group-hover:text-zinc-900" data-icon="lucide:shopping-bag" data-width="20" style="stroke-width: 1.5;"></span>
          <span class="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-zinc-900 rounded-full"></span>
        </button>
        <button class="md:hidden p-2 hover:bg-zinc-100 rounded-full transition-colors">
          <span class="iconify text-zinc-900" data-icon="lucide:menu" data-width="20" style="stroke-width: 1.5;"></span>
        </button>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
// Header component
</script>
