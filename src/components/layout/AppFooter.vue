<template>
  <footer class="bg-white border-t border-zinc-200 py-16">
    <div class="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-start gap-12">
      <div class="space-y-6">
        <router-link to="/" class="hover:opacity-70 transition-opacity">
          <img src="/brandlogo.png" alt="zerohub" class="h-6 w-auto" />
        </router-link>
        <p class="text-sm text-zinc-400 font-light max-w-xs">
          Redefining the standard for raw hair extensions through minimal design and maximum quality.
        </p>
        <div class="flex gap-4">
          <a href="#" class="text-zinc-400 hover:text-zinc-900 transition-colors">
            <span class="iconify" data-icon="lucide:instagram" data-width="18"></span>
          </a>
          <a href="#" class="text-zinc-400 hover:text-zinc-900 transition-colors">
            <span class="iconify" data-icon="lucide:twitter" data-width="18"></span>
          </a>
        </div>
      </div>
      
      <div class="flex gap-16">
        <div class="space-y-4">
          <h5 class="text-xs font-semibold uppercase tracking-widest text-zinc-900">Shop</h5>
          <ul class="space-y-2 text-sm text-zinc-500 font-light">
            <li><router-link to="/bundles" class="hover:text-zinc-900 transition-colors">All Textures</router-link></li>
            <li><router-link to="/bundles" class="hover:text-zinc-900 transition-colors">Bundles</router-link></li>
            <li><a href="#" class="hover:text-zinc-900 transition-colors">Closures</a></li>
            <li><a href="#" class="hover:text-zinc-900 transition-colors">Frontals</a></li>
          </ul>
        </div>
        <div class="space-y-4">
          <h5 class="text-xs font-semibold uppercase tracking-widest text-zinc-900">Support</h5>
          <ul class="space-y-2 text-sm text-zinc-500 font-light">
            <li><a href="#" class="hover:text-zinc-900 transition-colors">Shipping</a></li>
            <li><a href="#" class="hover:text-zinc-900 transition-colors">Returns</a></li>
            <li><a href="#" class="hover:text-zinc-900 transition-colors">FAQ</a></li>
            <li><a href="#" class="hover:text-zinc-900 transition-colors">Contact</a></li>
          </ul>
        </div>
      </div>
    </div>
    <div class="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-zinc-100 flex flex-col md:flex-row justify-between items-center text-[10px] text-zinc-400 uppercase tracking-widest">
      <span>© 2024 zerohub Inc.</span>
      <div class="flex gap-6 mt-4 md:mt-0">
        <a href="#" class="hover:text-zinc-600">Privacy</a>
        <a href="#" class="hover:text-zinc-600">Terms</a>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
// Footer component
</script>
