<script setup lang="ts">
type Props = {
  color: 'error' | 'info' | 'neutral' | 'primary' | 'secondary' | 'success' | 'warning'
}
defineProps<Props>()
const model = defineModel<boolean>({ default: false })
</script>

<template>
  <UButton
    :icon="model ? 'i-lucide-pause' : 'i-lucide-play'"
    class="pa-2 rounded-full"
    size="xl"
    variant="solid"
    :color
  />
</template>

<style scoped></style>
