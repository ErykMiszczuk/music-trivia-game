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
  <DefaultLayout>
    <UButton @click="goToQuiz"> Start </UButton>
  </DefaultLayout>
</template>

<style scoped></style>
