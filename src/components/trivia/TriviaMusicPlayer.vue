<script setup lang="ts">
import { Howl } from 'howler'
import { computed, ref } from 'vue'

import type { Question } from '@/types/typesProxy'

const props = defineProps<Question>()
const completed = ref(props.difficulty)

const soundManager = new Howl({
  src: [props.coverSrc],
})

const altMessage = computed(() => `${props.title} : ${props.album}`)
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
        :src="props.title"
        :alt="altMessage"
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
          @click="soundManager.play()"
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
