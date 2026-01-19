<script setup lang="ts">
import { ref } from 'vue'
import SearchBar from '../components/SearchBar.vue'
import FilterPanel from '../components/FilterPanel.vue'
import PhotoGrid from '../components/PhotoGrid.vue'
import type { Photo, SearchFilters } from '../types/photo'

const photos = ref<Photo[]>([])
const loading = ref(false)
const filters = ref<Partial<SearchFilters>>({})

const handleSearch = async (query: string) => {
  loading.value = true
  // Aqui você faria a chamada à API
  // Por enquanto, dados mockados:
  setTimeout(() => {
    photos.value = [
      { id: '1', url: 'https://picsum.photos/400/300', thumbnailUrl: 'https://picsum.photos/400/300', title: 'Foto 1' },
      { id: '2', url: 'https://picsum.photos/400/301', thumbnailUrl: 'https://picsum.photos/400/301', title: 'Foto 2' },
      { id: '3', url: 'https://picsum.photos/400/302', thumbnailUrl: 'https://picsum.photos/400/302', title: 'Foto 3' },
    ]
    loading.value = false
  }, 1000)
}

const updateFilters = (newFilters: Partial<SearchFilters>) => {
  filters.value = { ...filters.value, ...newFilters }
  // Reexecutar pesquisa com novos filtros
}
</script>

<template>
  <div class="search-view">
    <div class="search-header">
      <h1>Pesquisar Imagens</h1>
      <SearchBar @search="handleSearch" />
    </div>

    <div class="search-content">
      <aside class="filters">
        <FilterPanel @update:filters="updateFilters" />
      </aside>

      <main class="results">
        <PhotoGrid :photos="photos" :loading="loading" />
      </main>
    </div>
  </div>
</template>

<style scoped>
.search-view {
  padding: 2rem;
}

.search-header {
  margin-bottom: 2rem;
}

.search-header h1 {
  margin-bottom: 1.5rem;
}

.search-content {
  display: grid;
  grid-template-columns: 250px 1fr;
  gap: 2rem;
}

.filters {
  position: sticky;
  top: 80px;
  height: fit-content;
}

@media (max-width: 768px) {
  .search-content {
    grid-template-columns: 1fr;
  }
  
  .filters {
    position: static;
  }
}
</style>