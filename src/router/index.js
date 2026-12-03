import { createRouter, createWebHistory, createMemoryHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
  },
  // Future routes can be added cleanly here, e.g.:
  // { path: '/videos', name: 'videos', component: () => import('@/views/VideosView.vue') },
  // { path: '/blog',   name: 'blog',   component: () => import('@/views/BlogView.vue') },
]

const router = createRouter({
  // Memory history during the build-time prerender (no window in Node).
  history: import.meta.env.SSR ? createMemoryHistory() : createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0, behavior: 'smooth' }
  },
})

export default router
