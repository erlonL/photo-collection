<script setup lang="ts">
import { computed } from 'vue'
import logoUrl from '../../docs/semantic-lens-logo.svg?url'
import { useLocale } from '../composables/useLocale'
import LocaleToggle from './LocaleToggle.vue'

defineEmits<{ 'start-tour': [] }>()

const { t } = useLocale()
const links = computed(() => [
  { label: t('nav.discover'), to: '/' },
  { label: t('nav.explore'), to: '/search' }
])
</script>

<template>
  <header class="app-header">
    <div class="site-shell header-inner">
      <RouterLink class="brand" to="/" :aria-label="t('nav.brand')">
        <span class="brand-logo"><img :src="logoUrl" alt="" /></span>
        <span>semantic lens</span>
      </RouterLink>

      <nav :aria-label="t('nav.primary')">
        <RouterLink v-for="link in links" :key="link.to" :to="link.to">{{ link.label }}</RouterLink>
        <LocaleToggle />
        <button class="tour-trigger" type="button" @click="$emit('start-tour')">
          <span aria-hidden="true">✦</span> {{ t('nav.guide') }}
        </button>
      </nav>
    </div>
  </header>
</template>
