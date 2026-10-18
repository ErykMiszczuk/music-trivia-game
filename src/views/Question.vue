<script setup lang="ts">
import { useRoute } from 'vue-router'

import TriviaMusicPlayer from '@/components/trivia/TriviaMusicPlayer.vue'
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import { useTriviaStore } from '@/stores/trivia'

const route = useRoute()
const questionIdUrlParam = route.params.id
if (!questionIdUrlParam) throw new Error('Id URL Path parameter was not found')
const questionId = Array.isArray(questionIdUrlParam) ? questionIdUrlParam[0] : questionIdUrlParam
if (!questionId) throw new Error(`QuestionId is ${typeof questionId}`)

const triviaStore = useTriviaStore()
const question = triviaStore.getQuestion(questionId)
</script>

<template>
  <DefaultLayout>
    <TriviaMusicPlayer
      :album="question?.id!"
      :cover="question?.id!"
      :completed="undefined"
      :title="question?.id!"
    />
  </DefaultLayout>
</template>

<style scoped></style>
