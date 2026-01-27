<script setup lang="ts">
import FilterPanel from '../components/FilterPanel.vue'
import PhotoGrid from '../components/PhotoGrid.vue'
import { usePhotoSearch } from '../composables/usePhotoSearch'
import type { SearchFilters } from '../types/photo'

const { 
  loading, 
  filteredPhotos,
  availableTags,
  availableColors,
  updateFilters
} = usePhotoSearch()

const handleUpdateFilters = (newFilters: Partial<SearchFilters>) => {
  updateFilters(newFilters)
}
</script>

<template>
  <div class="bg-slate-300 w-screen min-h-screen p-4 flex flex-row gap-6">
    <div class="flex flex-col">
      <div>
        <FilterPanel 
          class="text-2xl text-slate-700 flex flex-col gap-4 p-4" 
          @update:filters="handleUpdateFilters" 
          :availableTags="availableTags" 
          :availableColors="availableColors" 
        />
      </div>
    </div>

    <div id="search-content">
      <main id="results" class="w-full">
        <PhotoGrid :photos="filteredPhotos" :loading="loading" />
      </main>
    </div>
  </div>
</template>

<style scoped>
#search-content aside {
  background-color: aquamarine;
}
</style>