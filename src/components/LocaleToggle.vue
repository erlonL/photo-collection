<script setup lang="ts">
import { useLocale, type Locale } from '../composables/useLocale'

const { locale, setLocale, t } = useLocale()

const options: { locale: Locale; flag: string; labelKey: string }[] = [
  { locale: 'pt-BR', flag: '🇧🇷', labelKey: 'language.portuguese' },
  { locale: 'en', flag: '🇺🇸', labelKey: 'language.english' }
]
</script>

<template>
  <div class="locale-toggle" role="group" :aria-label="t('language.label')">
    <button
      v-for="option in options"
      :key="option.locale"
      type="button"
      :class="{ active: locale === option.locale }"
      :aria-label="t(option.labelKey)"
      :aria-pressed="locale === option.locale"
      :title="t(option.labelKey)"
      @click="setLocale(option.locale)"
    >
      <span aria-hidden="true">{{ option.flag }}</span>
    </button>
  </div>
</template>
