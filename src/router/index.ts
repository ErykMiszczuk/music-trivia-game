import { createRouter, createWebHistory } from 'vue-router'

import Trivia from '@/views/trivia.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Trivia',
      component: Trivia,
    },
  ],
})

export default router
