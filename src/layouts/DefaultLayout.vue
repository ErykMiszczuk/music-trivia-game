<template>
  <UHeader title="Jaka to melodia?">
    <slot name="app-header" />
  </UHeader>
  <main>
    <UContainer>
      <slot />
    </UContainer>
  </main>
  <UFooter>
    <slot name="app-footer" />
  </UFooter>
</template>
