<script setup lang="ts">
import { Howl } from 'howler'
import { onBeforeUnmount, onMounted, onUpdated, ref, toRaw } from 'vue'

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
  isPlaying.value = false
  const sprite = toRaw(props.sprite)
  soundManager.value = new Howl({
    src: [props.coverSrc],
    sprite,
    volume: 1,
  })
})

onUpdated(() => {
  isPlaying.value = false
  completed.value = null
  currentDifficulty.value = QuestionDifficulty.HARD
  const sprite = toRaw(props.sprite)
  soundManager.value = new Howl({
    src: [props.coverSrc],
    sprite,
    volume: 1,
  })
})

onBeforeUnmount(() => {
  isPlaying.value = false
  soundManager.value = null
})

// const altMessage = computed(() => `${props.title} : ${props.album}`)

function completeQuestion() {
  emit('update:questionCompleted')
  completed.value = currentDifficulty.value
}

function playPart(difficulty: QuestionDifficulty) {
  if (isPlaying.value) {
    soundManager.value.pause()
    isPlaying.value = false
    return
  }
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
        <div
          v-else
          class="flex h-64 w-64 items-center justify-center rounded-xl bg-mist-900/50 text-9xl text-mist-600"
          @click="completeQuestion"
        >
          ✓
        </div>
      </div>

      <div
        v-if="completed"
        class="audio-title-and-cover mt-4 flex flex-col items-center justify-center align-middle"
      >
        <div class="audio-title font-bold">
          {{ props.title }}
        </div>
      </div>

      <div class="play-buttons mt-4 grid grid-cols-3 grid-rows-1 gap-2">
        <UButton
          :icon="
            isPlaying === true && currentDifficulty === QuestionDifficulty.HARD
              ? 'i-lucide-pause'
              : 'i-lucide-play'
          "
          class="pa-2 rounded-full"
          size="xl"
          color="error"
          variant="solid"
          @click="playHardPart"
        />
        <UButton
          :icon="
            isPlaying === true && currentDifficulty === QuestionDifficulty.MEDIUM
              ? 'i-lucide-pause'
              : 'i-lucide-play'
          "
          class="pa-2 rounded-full"
          size="xl"
          color="warning"
          variant="solid"
          @click="playMediumPart"
        />
        <UButton
          :icon="
            isPlaying === true && currentDifficulty === QuestionDifficulty.EASY
              ? 'i-lucide-pause'
              : 'i-lucide-play'
          "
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
