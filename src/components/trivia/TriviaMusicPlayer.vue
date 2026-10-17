<script setup lang="ts">
import { ref } from 'vue'

import type { QuestionDifficulty } from '@/types/questionDifficulty'

type Props = {
  title: string
  album: string
  cover: string
  completed: QuestionDifficulty | undefined
}
const props = defineProps<Props>()
const completed = ref(props.completed)
</script>

<template>
  <UCard
    class="trivia-music-player"
    variant="soft"
  >
    <div class="question my-8 flex flex-col items-center">
      <div
        v-if="!completed"
        class="h-48 w-48 rounded-xs bg-mist-900/50"
      />
      <img
        v-else
        :src="props.cover"
        :alt="props.title + ' : ' + props.album"
      />

      <div
        v-if="completed"
        class="audio-title-and-cover mt-4 flex flex-col items-center justify-center align-middle"
      >
        <div class="audio-title font-bold">
          {{ props.title }}
        </div>
        <div class="audio-album">
          {{ props.album }}
        </div>
      </div>

      <div class="play-buttons mt-4 grid grid-cols-3 grid-rows-1 gap-2">
        <UButton
          icon="i-lucide-play"
          class="pa-2 rounded-full"
          size="xl"
          color="error"
          variant="solid"
        />
        <UButton
          icon="i-lucide-play"
          class="pa-2 rounded-full"
          size="xl"
          color="warning"
          variant="solid"
        />
        <UButton
          icon="i-lucide-play"
          class="pa-2 rounded-full"
          size="xl"
          color="info"
          variant="solid"
        />
      </div>
    </div>
  </UCard>
</template>

<style scoped></style>
