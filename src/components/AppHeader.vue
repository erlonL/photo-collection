<script setup lang="ts">
import logoUrl from '../assets/port-icon-nobg.png'

defineEmits<{ 'start-tour': [] }>()

const links = [
  { label: 'Discover', to: '/' },
  { label: 'Explore archive', to: '/search' }
]
</script>

<template>
  <header class="app-header">
    <div class="site-shell header-inner">
      <RouterLink class="brand" to="/" aria-label="semantic lens home">
        <img :src="logoUrl" alt="" width="42" height="42" />
        <span>semantic lens</span>
      </RouterLink>

      <nav aria-label="Primary navigation">
        <RouterLink v-for="link in links" :key="link.to" :to="link.to">{{ link.label }}</RouterLink>
        <button class="tour-trigger" type="button" @click="$emit('start-tour')">
          <span aria-hidden="true">✦</span> Guide me
        </button>
      </nav>
    </div>
  </header>
</template>
