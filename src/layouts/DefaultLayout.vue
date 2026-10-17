<template>
  <UHeader title="Jaka to melodia?">
    <slot name="app-header" />
  </UHeader>
  <main>
    <Ucontainer>
      <slot />
    </Ucontainer>
  </main>
  <UFooter>
    <slot name="app-footer" />
  </UFooter>
</template>
