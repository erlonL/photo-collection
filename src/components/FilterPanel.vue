<script setup lang="ts">
import { ref } from 'vue'
import type { SearchFilters } from '../types/photo'

const emit = defineEmits<{
  'update:filters': [filters: Partial<SearchFilters>]
}>()

const selectedTags = ref<string[]>([])
const selectedColors = ref<{ hex: string, label: string }[]>([])
const dateFrom = ref('')
const dateTo = ref('')
const showFullTags = ref(false)

defineProps<{
  availableTags: string[]
  availableColors: { hex: string, label: string }[]
}>()

const updateFilters = () => {
  emit('update:filters', {
    tags: selectedTags.value,
    colors: selectedColors.value.map(c => c.hex),
    dateFrom: dateFrom.value ? new Date(dateFrom.value) : undefined,
    dateTo: dateTo.value ? new Date(dateTo.value) : undefined
  })
}

const toggleTag = (tag: string) => {
  const index = selectedTags.value.indexOf(tag)
  if (index > -1) {
    selectedTags.value.splice(index, 1)
  } else {
    selectedTags.value.push(tag)
  }
  updateFilters()
}

const toggleColor = (color: { hex: string, label: string }) => {
  const index = selectedColors.value.findIndex(c => c.hex === color.hex)
  if (index > -1) {
    selectedColors.value.splice(index, 1)
  } else {
    selectedColors.value.push(color)
  }
  updateFilters()
}

const isColorSelected = (colorHex: string) => {
  return selectedColors.value.some(c => c.hex === colorHex)
}

const getTagEmoji = (tag: string) => {
  // Get the first emoji or first character
  const emojiRegex = /\p{Emoji_Presentation}|\p{Emoji}\uFE0F/u
  const match = tag.match(emojiRegex)
  return match ? match[0] : tag.charAt(0)
}
</script>

<template>
  <div class="filter-panel flex flex-col gap-4 p-4">
    <h3>Filtros</h3>
    
    <div class="filter-group">
      <div class="flex items-center justify-between mb-2">
        <label>Tags</label>
        <button 
          class="toggle-button"
          @click="showFullTags = !showFullTags"
        >
          {{ showFullTags ? 'Mostrar menos' : 'Mostrar mais' }}
        </button>
      </div>
      <div :class="['tags', { 'tags-compact': !showFullTags }]">
        <button
          v-for="tag in availableTags"
          :key="tag"
          :class="['tag-pill', { active: selectedTags.includes(tag), compact: !showFullTags }]"
          @click="toggleTag(tag)"
        >
          <span v-if="showFullTags">{{ tag }}</span>
          <span v-else>{{ getTagEmoji(tag) }}</span>
          <span v-if="!showFullTags" class="tag-tooltip">{{ tag }}</span>
        </button>
      </div>
    </div>

    <div class="filter-group">
      <label>Cores</label>
      <div class="color-grid">
        <button
          v-for="color in availableColors"
          :key="color.hex"
          :class="['color-button', { selected: isColorSelected(color.hex) }]"
          @click="toggleColor(color)"
          :style="{ '--color': color.hex }"
          :aria-label="color.label"
        >
          <span class="color-swatch" :style="{ backgroundColor: color.hex }"></span>
          <span class="color-tooltip">{{ color.label }}</span>
          <polyline points="20 6 9 17 4 12"></polyline>
        </button>
      </div>
    </div>

    <div class="filter-group">
      <label>Período</label>
      <div class="date-range">
        <div class="date-input-wrapper">
          <label class="date-label">De</label>
          <input 
            v-model="dateFrom" 
            type="date" 
            class="date-input"
            @change="updateFilters" 
          />
        </div>
        <div class="date-input-wrapper">
          <label class="date-label">Até</label>
          <input 
            v-model="dateTo" 
            type="date" 
            class="date-input"
            @change="updateFilters" 
          />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.filter-panel {
  padding: 1.5rem;
  background: white;
  border-radius: 0.5rem;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.filter-group {
  margin-bottom: 1.5rem;
}

.filter-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
}

.filter-group input[type="text"],
.filter-group input[type="date"] {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #e5e7eb;
  border-radius: 0.25rem;
}

/* Date Range Styles */
.date-range {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.date-input-wrapper {
  flex: 1;
  min-width: 140px;
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
}

.date-label {
  font-size: 0.75rem;
  color: #6b7280;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.025em;
  margin: 0;
}

.date-input {
  width: 100%;
  padding: 0.625rem 0.75rem;
  border: 2px solid #e5e7eb;
  border-radius: 0.5rem;
  background: white;
  font-size: 0.875rem;
  color: #1f2937;
  transition: all 0.2s ease;
  cursor: pointer;
}

.date-input:hover {
  border-color: #d1d5db;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.date-input:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.date-input::-webkit-calendar-picker-indicator {
  cursor: pointer;
  opacity: 0.6;
  transition: opacity 0.2s;
}

.date-input::-webkit-calendar-picker-indicator:hover {
  opacity: 1;
}

.date-separator {
  color: #9ca3af;
  font-weight: 500;
  font-size: 1.25rem;
  padding-top: 1.25rem;
  flex-shrink: 0;
}

.tags {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  gap: 0.5rem;
  transition: all 0.3s ease;
}

.tags.tags-compact {
  grid-template-columns: repeat(auto-fill, minmax(50px, 1fr));
}

.tag-pill {
  padding: 0.5rem 1rem;
  border: 1px solid #e5e7eb;
  border-radius: 9999px;
  background: white;
  cursor: pointer;
  transition: all 0.2s;
  font-size: 0.875rem;
  text-align: center;
  min-height: 2.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.tag-pill.compact {
  padding: 0.5rem;
  font-size: 1.5rem;
  aspect-ratio: 1;
  border-radius: 0.5rem;
}

.tag-pill:hover {
  border-color: #3b82f6;
  background: #eff6ff;
}

.tag-pill.active {
  background: #3b82f6;
  color: white;
  border-color: #3b82f6;
}

/* Tag Tooltip */
.tag-tooltip {
  position: absolute;
  bottom: 100%;
  left: 50%;
  transform: translateX(-50%) translateY(-0.5rem);
  background: rgba(0, 0, 0, 0.9);
  color: white;
  padding: 0.375rem 0.75rem;
  border-radius: 0.375rem;
  font-size: 0.75rem;
  white-space: nowrap;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.2s ease, transform 0.2s ease;
  z-index: 10;
}

.tag-tooltip::after {
  content: '';
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  border: 4px solid transparent;
  border-top-color: rgba(0, 0, 0, 0.9);
}

.tag-pill:hover .tag-tooltip {
  opacity: 1;
  transform: translateX(-50%) translateY(-0.75rem);
}

.toggle-button {
  padding: 0.25rem 0.75rem;
  font-size: 0.75rem;
  color: #3b82f6;
  background: transparent;
  border: 1px solid #3b82f6;
  border-radius: 0.25rem;
  cursor: pointer;
  transition: all 0.2s;
}

.toggle-button:hover {
  background: #eff6ff;
}

/* Color Grid Styles */
.color-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(50px, 1fr));
  gap: 0.75rem;
}

.color-button {
  position: relative;
  aspect-ratio: 1;
  border: 3px solid transparent;
  border-radius: 0.5rem;
  background: white;
  cursor: pointer;
  padding: 0.25rem;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  outline: none;
}

.color-button:hover {
  transform: scale(1.1);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
}

.color-button:active {
  transform: scale(0.95);
}

.color-button.selected {
  border-color: var(--color);
  box-shadow: 0 0 0 2px white, 0 0 0 4px var(--color), 0 8px 20px rgba(0, 0, 0, 0.2);
  transform: scale(1.05);
}

.color-button.selected:hover {
  transform: scale(1.15);
}

.color-swatch {
  width: 100%;
  height: 100%;
  border-radius: 0.5rem;
  display: block;
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.color-button:hover .color-swatch {
  box-shadow: inset 0 2px 8px rgba(0, 0, 0, 0.15);
}

/* Tooltip */
.color-tooltip {
  position: absolute;
  bottom: 100%;
  left: 50%;
  transform: translateX(-50%) translateY(-0.5rem);
  background: rgba(0, 0, 0, 0.9);
  color: white;
  padding: 0.375rem 0.75rem;
  border-radius: 0.375rem;
  font-size: 0.75rem;
  white-space: nowrap;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.2s ease, transform 0.2s ease;
  z-index: 10;
}

.color-tooltip::after {
  content: '';
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  border: 4px solid transparent;
  border-top-color: rgba(0, 0, 0, 0.9);
}

.color-button:hover .color-tooltip {
  opacity: 1;
  transform: translateX(-50%) translateY(-0.75rem);
}

/* Checkmark */
.checkmark {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%) scale(0);
  width: 60%;
  height: 60%;
  color: white;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3));
  opacity: 0;
  transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
  pointer-events: none;
}

.color-button.selected .checkmark {
  opacity: 1;
  transform: translate(-50%, -50%) scale(1);
  animation: pop 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

@keyframes pop {
  0% {
    transform: translate(-50%, -50%) scale(0);
    opacity: 0;
  }
  50% {
    transform: translate(-50%, -50%) scale(1.3);
    opacity: 1;
  }
  100% {
    transform: translate(-50%, -50%) scale(1);
    opacity: 1;
  }
}
</style>