<script setup lang="ts">
import AppHeader from './components/AppHeader.vue'
import FeatureTour from './components/FeatureTour.vue'
import { closeFeatureTour, featureTourActive, startFeatureTour } from './composables/useFeatureTour'
import { useLocale } from './composables/useLocale'

const { t } = useLocale()
</script>

<template>
  <a class="skip-link" href="#main-content">{{ t('skip') }}</a>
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
        <p>{{ t('footer.description') }}</p>
        <a href="https://github.com/erlonL/photo-collection" target="_blank" rel="noreferrer">{{ t('footer.source') }} <span aria-hidden="true">↗</span></a>
      </div>
    </footer>
    <FeatureTour :active="featureTourActive" @close="closeFeatureTour" />
  </div>
</template>
