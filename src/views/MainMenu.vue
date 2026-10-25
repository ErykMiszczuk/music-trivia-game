<script setup lang="ts">
// #region imports
import { useRouter } from 'vue-router'

import DefaultLayout from '@/layouts/DefaultLayout.vue'
import { QuizService } from '@/services/Quiz'
import { useTriviaStore } from '@/stores/trivia'
// #endregion

const router = useRouter()
const triviaStore = useTriviaStore()

function goToQuiz() {
  const questions = QuizService.loadQuestions()
  triviaStore.loadTrivia(questions)

  const firstQuestion = questions[0]
  if (!firstQuestion) return
  router.push(`/question/${firstQuestion.id}`)
}
</script>

<template>
  <UMain class="relative">
    <img
      src="@/assets/questions/start-background-2.jpg"
      alt="Main menu background"
      class="w-dvw"
    />
    <UButton
      class="absolute right-20 bottom-20 rounded-4xl p-10 text-9xl"
      size="xl"
      @click="goToQuiz"
    >
      Start
    </UButton>
  </UMain>
</template>

<style scoped></style>
