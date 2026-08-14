<script setup lang="ts">
import AppHeader from './components/AppHeader.vue'
import FeatureTour from './components/FeatureTour.vue'
import { closeFeatureTour, featureTourActive, startFeatureTour } from './composables/useFeatureTour'
</script>

<template>
  <a class="skip-link" href="#main-content">Skip to content</a>
  <div class="app-frame">
    <AppHeader @start-tour="startFeatureTour" />
    <main id="main-content">
      <RouterView />
    </main>
    <footer class="site-footer">
      <div class="site-shell">
        <div>
          <span class="footer-mark" aria-hidden="true">◉</span>
          <strong>semantic lens</strong>
        </div>
        <p>A research project for finding photographs by meaning, made in João Pessoa.</p>
        <a href="https://github.com/erlonL/photo-collection" target="_blank" rel="noreferrer">View the source <span aria-hidden="true">↗</span></a>
      </div>
    </footer>
    <FeatureTour :active="featureTourActive" @close="closeFeatureTour" />
  </div>
</template>
