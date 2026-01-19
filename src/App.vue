<script setup lang="ts">
import AppHeader from './components/AppHeader.vue'
</script>

<template>
  <div id="app" class="w-full min-h-screen flex flex-col items-center">
    <AppHeader />
    <main>
      <router-view />
    </main>
  </div>
</template>

<style scoped>
</style>
