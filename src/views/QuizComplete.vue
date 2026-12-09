<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

function goToStart() {
  router.push('/')
}
</script>
<template>
  <div>Ukończono poziom</div>
  <UButton @click="goToStart">Restart</UButton>
</template>

<style scoped></style>
