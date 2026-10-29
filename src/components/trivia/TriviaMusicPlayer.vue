<script setup lang="ts">
import { Howl } from 'howler'
import { computed, onMounted, ref, toRaw } from 'vue'

import type { Question } from '@/types/question'
import { QuestionDifficulty } from '@/types/questionDifficulty'

const props = defineProps<Question>()
const completed = ref(props.difficulty)
const currentDifficulty = ref<QuestionDifficulty>(QuestionDifficulty.HARD)
const soundManager = ref()
const isPlaying = ref(false)

const emit = defineEmits<{
  'update:questionDifficulty': [value: QuestionDifficulty]
  'update:questionCompleted': []
  'update:questionDNF': []
}>()

onMounted(() => {
  const sprite = toRaw(props.sprite)
  soundManager.value = new Howl({
    src: [props.coverSrc],
    sprite,
    volume: 1,
  })
})

const altMessage = computed(() => `${props.title} : ${props.album}`)

function completeQuestion() {
  emit('update:questionCompleted')
}

function pausePart() {
  if (isPlaying.value) soundManager.value.pause(currentDifficulty.value)
}

function playPart(difficulty: QuestionDifficulty) {
  pausePart()
  currentDifficulty.value = difficulty
  soundManager.value.play(difficulty)
  emit('update:questionDifficulty', difficulty)
  isPlaying.value = true
}

function playHardPart() {
  playPart(QuestionDifficulty.HARD)
}

function playMediumPart() {
  playPart(QuestionDifficulty.MEDIUM)
}

function playEasyPart() {
  playPart(QuestionDifficulty.EASY)
}

function dnf() {
  currentDifficulty.value = QuestionDifficulty.DNF
  emit('update:questionDNF')
}
</script>

<template>
  <UCard
    class="trivia-music-player mt-6"
    variant="soft"
  >
    <div class="question my-8 flex flex-col items-center">
      <div class="flex items-center">
        <div
          v-if="!completed"
          class="flex h-64 w-64 items-center justify-center rounded-xl bg-mist-900/50 text-9xl text-mist-600"
          @click="completeQuestion"
        >
          ?
        </div>
        <img
          v-else
          class="h-64 w-64"
          :src="props.album"
          :alt="altMessage"
        />
      </div>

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
          @click="playHardPart"
        />
        <UButton
          icon="i-lucide-play"
          class="pa-2 rounded-full"
          size="xl"
          color="warning"
          variant="solid"
          @click="playMediumPart"
        />
        <UButton
          icon="i-lucide-play"
          class="pa-2 rounded-full"
          size="xl"
          color="info"
          variant="solid"
          @click="playEasyPart"
        />
      </div>
    </div>
  </UCard>
</template>

<style scoped></style>
