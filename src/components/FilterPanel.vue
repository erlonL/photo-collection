<script setup lang="ts">
import type { SearchFilters } from '../types/photo'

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
        <p class="eyebrow">Refine the memory</p>
        <h2 id="filter-heading">Filters</h2>
      </div>
      <button v-if="hasFilters()" class="text-button" type="button" @click="$emit('clear')">Reset</button>
    </div>

    <fieldset>
      <legend>What was in it?</legend>
      <div class="tag-filter-list">
        <button
          v-for="tag in availableTags"
          :key="tag"
          type="button"
          class="filter-chip"
          :class="{ active: filters.tags?.includes(tag) }"
          :aria-pressed="filters.tags?.includes(tag)"
          @click="toggleTag(tag)"
        >{{ tag }}</button>
      </div>
    </fieldset>

    <fieldset>
      <legend>What did it feel like?</legend>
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
          {{ color.label }}
        </button>
      </div>
    </fieldset>

    <label class="date-filter">
      <span>When was it?</span>
      <select :value="filters.day" @change="$emit('update:filters', { day: ($event.target as HTMLSelectElement).value })">
        <option value="">Any day</option>
        <option value="2026-01-21">January 21</option>
        <option value="2026-01-22">January 22</option>
        <option value="2026-01-26">January 26</option>
      </select>
    </label>

    <p class="filter-note"><span aria-hidden="true">●</span> Local demo data · no upload required</p>
  </section>
</template>
