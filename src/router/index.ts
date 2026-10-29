import { createRouter, createWebHistory } from 'vue-router'

import MainMenu from '@/views/MainMenu.vue'
import Question from '@/views/Question.vue'
import QuizComplete from '@/views/QuizComplete.vue'
import Toolbox from '@/views/Toolbox.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/toolbox',
      name: 'toolbox',
      component: Toolbox,
    },
    {
      path: '/',
      name: 'MainMenu',
      component: MainMenu,
    },
    {
      path: '/question/:id',
      name: 'Question',
      component: Question,
    },
    {
      path: '/complete',
      name: 'Quiz Complete',
      component: QuizComplete,
    },
  ],
})

export default router
