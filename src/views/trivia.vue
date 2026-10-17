<script setup lang="ts">
import type { StepperItem } from '@nuxt/ui'
import { ref } from 'vue'

import TriviaMusicPlayer from '@/components/trivia/TriviaMusicPlayer.vue'
import DefaultLayout from '@/layouts/DefaultLayout.vue'

const questions = ref<StepperItem[]>([
  {
    title: 'Utwór 1',
  },
  {
    title: 'Utwór 2',
  },
  {
    title: 'Utwór 3',
  },
  {
    title: 'Utwór 4',
  },
  {
    title: 'Utwór 5',
  },
  {
    title: 'Utwór 6',
  },
  {
    title: 'Utwór 7',
  },
  {
    title: 'Utwór 8',
  },
  {
    title: 'Utwór 9',
  },
  {
    title: 'Utwór 10',
  },
  {
    title: 'Utwór 11',
  },
  {
    title: 'Utwór 12',
  },
  {
    title: 'Utwór 13',
  },
  {
    title: 'Utwór 14',
  },
  {
    title: 'Utwór 15',
  },
  {
    title: 'Utwór 16',
  },
  {
    title: 'Utwór 17',
  },
  {
    title: 'Utwór 18',
  },
  {
    title: 'Utwór 19',
  },
  {
    title: 'Utwór 20',
  },
])
</script>

<template>
  <DefaultLayout>
    <UCarousel
      v-slot="{ item }"
      :items="questions"
      arrows
      class-names
      :ui="{
        item: 'basis-[70%] transition-opacity [&:not(.is-snapped)]:opacity-10',
      }"
      class="mx-auto mt-4 max-w-md"
    >
      <TriviaMusicPlayer
        :album="item.title!"
        :cover="item.title!"
        :completed="undefined"
        :title="item.title!"
      />
    </UCarousel>
  </DefaultLayout>
</template>

<style scoped></style>
