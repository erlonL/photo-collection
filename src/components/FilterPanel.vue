<script setup lang="ts">
import type { SearchFilters } from '../types/photo'
import { useLocale } from '../composables/useLocale'

const { t } = useLocale()

const props = defineProps<{
  filters: SearchFilters
  availableTags: string[]
  availableColors: { family: string; label: string; hex: string }[]
}>()

const emit = defineEmits<{
  'update:filters': [filters: Partial<SearchFilters>]
  clear: []
}>()

const toggleTag = (tag: string) => {
  const selected = props.filters.tags ?? []
  emit('update:filters', {
    tags: selected.includes(tag) ? selected.filter((item) => item !== tag) : [...selected, tag]
  })
}

const toggleColor = (family: string) => {
  const selected = props.filters.colors ?? []
  emit('update:filters', {
    colors: selected.includes(family) ? selected.filter((item) => item !== family) : [...selected, family]
  })
}

const hasFilters = () => Boolean(
  props.filters.tags?.length || props.filters.colors?.length || props.filters.day
)
</script>

<template>
  <section class="filter-panel" aria-labelledby="filter-heading">
    <div class="filter-heading">
      <div>
        <p class="eyebrow">{{ t('filter.eyebrow') }}</p>
        <h2 id="filter-heading">{{ t('filter.title') }}</h2>
      </div>
      <button v-if="hasFilters()" class="text-button" type="button" @click="$emit('clear')">{{ t('filter.reset') }}</button>
    </div>

    <fieldset>
      <legend>{{ t('filter.subject') }}</legend>
      <div class="tag-filter-list">
        <button
          v-for="tag in availableTags"
          :key="tag"
          type="button"
          class="filter-chip"
          :class="{ active: filters.tags?.includes(tag) }"
          :aria-pressed="filters.tags?.includes(tag)"
          @click="toggleTag(tag)"
        >{{ t(`tag.${tag}`) }}</button>
      </div>
    </fieldset>

    <fieldset>
      <legend>{{ t('filter.feeling') }}</legend>
      <div class="palette-list">
        <button
          v-for="color in availableColors"
          :key="color.family"
          type="button"
          class="palette-button"
          :class="{ active: filters.colors?.includes(color.family) }"
          :aria-pressed="filters.colors?.includes(color.family)"
          @click="toggleColor(color.family)"
        >
          <span class="palette-swatch" :style="{ background: color.hex }" aria-hidden="true"></span>
          {{ t(`color.${color.family}`) }}
        </button>
      </div>
    </fieldset>

    <label class="date-filter">
      <span>{{ t('filter.when') }}</span>
      <select :value="filters.day" @change="$emit('update:filters', { day: ($event.target as HTMLSelectElement).value })">
        <option value="">{{ t('filter.anyDay') }}</option>
        <option value="2026-01-21">{{ t('filter.jan21') }}</option>
        <option value="2026-01-22">{{ t('filter.jan22') }}</option>
        <option value="2026-01-26">{{ t('filter.jan26') }}</option>
      </select>
    </label>

    <p class="filter-note"><span aria-hidden="true">●</span> {{ t('filter.note') }}</p>
  </section>
</template>
