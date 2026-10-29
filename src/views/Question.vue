<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import TriviaMusicPlayer from '@/components/trivia/TriviaMusicPlayer.vue'
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import { useTriviaStore } from '@/stores/trivia'
import { QuestionDifficulty } from '@/types/questionDifficulty'

const router = useRouter()
const route = useRoute()

const questionIdUrlParam = route.params.id
if (!questionIdUrlParam) throw new Error('Id URL Path parameter was not found')
const questionId = Array.isArray(questionIdUrlParam) ? questionIdUrlParam[0] : questionIdUrlParam
if (!questionId) throw new Error(`QuestionId is ${typeof questionId}`)

const triviaStore = useTriviaStore()
const question = triviaStore.getQuestion(parseInt(questionId))
if (!question) {
  console.error(`Question ${questionId} was not found`)
  router.push('/complete')
}

const currentDifficulty = ref(QuestionDifficulty.HARD)
const isNextQuestion = triviaStore.isNextQuestion(parseInt(questionId))

function nextQuestion() {
  router.push(`/question/${parseInt(questionId!)}`)
}

function complete() {
  router.push('/complete')
}

function onQuestionCompleted() {
  if (!question) return

  question.difficulty = currentDifficulty.value
}

function onQuestionDNF() {
  if (!question) return

  question.difficulty = QuestionDifficulty.DNF
}

function onUpdateQuestionDifficulty(difficulty: QuestionDifficulty) {
  if (!question) return

  question.difficulty = difficulty
}
</script>

<template>
  <DefaultLayout>
    <TriviaMusicPlayer
      v-bind="question!"
      :difficulty="question?.difficulty!"
      :album="question?.album"
      :cover-src="question?.coverSrc!"
      :title="question?.title!"
      :sprite="question?.sprite!"
      @update:question-completed="onQuestionCompleted"
      @update:question-d-n-f="onQuestionDNF"
      @update:question-difficulty="onUpdateQuestionDifficulty"
    />

    <div class="mt-4 flex justify-center">
      <UButton
        v-if="isNextQuestion"
        @click="nextQuestion"
      >
        Następne pytanie
      </UButton>
      <UButton
        @click="complete"
        v-else
      >
        Zakończ
      </UButton>
    </div>
  </DefaultLayout>
</template>

<style scoped></style>
