<script setup lang="ts">
import { ref } from 'vue'
import type { SearchFilters } from '../types/photo'

const emit = defineEmits<{
  'update:filters': [filters: Partial<SearchFilters>]
}>()

const selectedTags = ref<string[]>([])
const author = ref('')
const dateFrom = ref('')
const dateTo = ref('')

const availableTags = ['natureza', 'paisagem', 'retrato', 'urbano', 'animais']

const updateFilters = () => {
  emit('update:filters', {
    tags: selectedTags.value,
    author: author.value || undefined,
    dateFrom: dateFrom.value ? new Date(dateFrom.value) : undefined,
    dateTo: dateTo.value ? new Date(dateTo.value) : undefined
  })
}
</script>

<template>
  <div class="filter-panel">
    <h3>Filtros</h3>
    
    <div class="filter-group">
      <label>Tags</label>
      <div class="tags">
        <label v-for="tag in availableTags" :key="tag" class="tag-option">
          <input
            type="checkbox"
            :value="tag"
            v-model="selectedTags"
            @change="updateFilters"
          />
          {{ tag }}
        </label>
      </div>
    </div>

    <div class="filter-group">
      <label>Autor</label>
      <input
        v-model="author"
        type="text"
        @input="updateFilters"
        placeholder="Nome do autor"
      />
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
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.tag-option {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
}
</style>