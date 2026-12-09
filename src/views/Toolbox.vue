<script setup lang="ts">
import { onUnmounted, ref, useTemplateRef, watch } from 'vue'

const value = ref<File | null>(null)
const currentAudio = ref('')

const playerRef = useTemplateRef('playerRef')
const duration = ref(0)
const currentTime = ref(0)

watch(value, async () => {
  if (value === null || value.value === null) return
  URL.revokeObjectURL(currentAudio.value)
  const objectURL = URL.createObjectURL(await value.value)
  currentAudio.value = objectURL
})

function secondsToMiliseconds(seconds: number) {
  return seconds * 1000
}

function onTimeUpdate() {
  duration.value = secondsToMiliseconds(playerRef.value?.duration ?? 0)
  currentTime.value = secondsToMiliseconds(playerRef.value?.currentTime ?? 0)
}

onUnmounted(() => {
  URL.revokeObjectURL(currentAudio.value)
})
</script>

<template>
  <UFileUpload
    v-model="value"
    class="min-h-48 w-96"
  />
  <div v-if="value">
    <div>Nazwa</div>
    <div>{{ value.name }}</div>
  </div>
  <audio
    ref="playerRef"
    :src="currentAudio"
    @timeupdate="onTimeUpdate"
    controls
    class="w-225"
  />
  <div v-if="value && playerRef">
    <div>Duration</div>
    <div>{{ duration }}</div>
    <div>currentTime</div>
    <div>{{ currentTime }}</div>
  </div>
</template>
