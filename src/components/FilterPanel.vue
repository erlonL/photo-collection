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

const getTagEmoji = (tag: string) => {
  return tag.charAt(0)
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
          :title="tag"
        >
          <span v-if="showFullTags">{{ tag }}</span>
          <span v-else>{{ getTagEmoji(tag) }}</span>
        </button>
      </div>
    </div>

    <div class="filter-group">
      <label>Cores</label>
      <div class="colors">
        <label v-for="color in availableColors" :key="color.hex" class="color-option">
          <input
            type="checkbox"
            :value="color"
            v-model="selectedColors"
            @change="updateFilters"
          />
          <span :style="{ color: color.hex }">{{ color.label }}</span>
        </label>
      </div>
    </div>

    <div class="filter-group">
      <label>Data inicial</label>
      <input v-model="dateFrom" type="date" @change="updateFilters" />
    </div>

    <div class="filter-group">
      <label>Data final</label>
      <input v-model="dateTo" type="date" @change="updateFilters" />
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

.tags {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  gap: 0.5rem;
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

.color-option {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
}

.color-swatch {
  width: 1.5rem;
  height: 1.5rem;
  border-radius: 0.25rem;
  border: 1px solid #e5e7eb;
}
</style>