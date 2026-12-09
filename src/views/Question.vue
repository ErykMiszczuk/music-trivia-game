<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import TriviaMusicPlayer from '@/components/trivia/TriviaMusicPlayer.vue'
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import { useTriviaStore } from '@/stores/trivia'

const router = useRouter()
const route = useRoute()

// @ts-expect-error route typing is fine
const questionId = computed(() => parseInt(route.params.id))

const triviaStore = useTriviaStore()
const question = computed(() => triviaStore.getQuestion(questionId.value))

watch(
  () => question.value,
  () => {
    console.log(question.value)
    if (question.value === undefined) {
      console.error(`Question ${questionId} was not found`)
      router.push('/complete')
    }
  },
)

function nextQuestion() {
  const nextQuestionId = questionId.value + 1
  router.push(`/question/${nextQuestionId}`)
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
    />

    <div class="mt-4 flex justify-center">
      <UButton @click="nextQuestion"> Następne pytanie </UButton>
    </div>
  </DefaultLayout>
</template>

<style scoped></style>
