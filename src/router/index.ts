import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/HomeView.vue'),
  },
  {
    path: '/bundles',
    name: 'bundles',
    component: () => import('@/views/BundlesView.vue'),
  },
  {
    path: '/bundle/:id',
    name: 'bundle-detail',
    component: () => import('@/views/BundleDetailView.vue'),
  },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})


