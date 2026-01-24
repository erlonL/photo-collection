<script setup lang="ts">
import { onMounted } from 'vue'
import SearchBar from '../components/SearchBar.vue'
import FilterPanel from '../components/FilterPanel.vue'
import PhotoGrid from '../components/PhotoGrid.vue'
import { usePhotoSearch } from '../composables/usePhotoSearch'
import type { SearchFilters } from '../types/photo'

const { 
  loading, 
  filteredPhotos, 
  updateFilters, 
  updateSearchQuery,
  setPhotos 
} = usePhotoSearch()

// Carrega as fotos da pasta ao montar o componente
onMounted(async () => {
  loading.value = true
  try {
    // Aqui você deve implementar a leitura das fotos da pasta
    // Por exemplo, usando Electron API ou uma chamada ao backend
    // const photos = await loadPhotosFromFolder()
    // setPhotos(photos)
    
    // Mock temporário:
    setPhotos([
      { 
        id: '1', 
        fileName: 'sunset.jpg',
        fileUrl: 'https://picsum.photos/400/300', 
        dateTaken: new Date('2024-01-15'),
        description: 'Beautiful sunset',
        filters: {
          tags: ['nature', 'sunset'],
          colors: [{ name: 'orange', hex: '#FFA500' }]
        }
      },
      { 
        id: '2', 
        fileName: 'ocean.jpg',
        fileUrl: 'https://picsum.photos/400/301', 
        dateTaken: new Date('2024-02-20'),
        description: 'Ocean view',
        filters: {
          tags: ['nature', 'ocean'],
          colors: [{ name: 'blue', hex: '#0000FF' }]
        }
      },
      {
        id: '3', 
        fileName: 'city.jpg',
        fileUrl: 'https://picsum.photos/400/302', 
        dateTaken: new Date('2024-03-10'),
        description: 'City skyline',
        filters: {
          tags: ['urban', 'city'],
          colors: [{ name: 'gray', hex: '#808080' }]
        },
      },
      {
        id: '4', 
        fileName: 'forest.jpg',
        fileUrl: 'https://picsum.photos/400/303', 
        dateTaken: new Date('2024-04-05'),
        description: 'Green forest',
        filters: {
          tags: ['nature', 'forest'],
          colors: [{ name: 'green', hex: '#008000' }]
        },
      },
      {
        id: '5', 
        fileName: 'mountains.jpg',
        fileUrl: 'https://picsum.photos/400/304', 
        dateTaken: new Date('2024-05-12'),
        description: 'Mountain range',
        filters: {
          tags: ['nature', 'mountains'],
          colors: [{ name: 'brown', hex: '#A52A2A' }]
        },
      },
      {
        id: '6', 
        fileName: 'desert.jpg',
        fileUrl: 'https://picsum.photos/400/305', 
        dateTaken: new Date('2024-06-18'),
        description: 'Desert landscape',
        filters: {
          tags: ['nature', 'desert'],
          colors: [{ name: 'yellow', hex: '#FFFF00' }]
        },
      },
      {
        id: '7', 
        fileName: 'river.jpg',
        fileUrl: 'https://picsum.photos/400/306', 
        dateTaken: new Date('2024-07-22'),
        description: 'Flowing river',
        filters: {
          tags: ['nature', 'river'],
          colors: [{ name: 'blue', hex: '#0000FF' }]
        },
      }
    ])
  } finally {
    loading.value = false
  }
})

const handleSearch = (query: string) => {
  updateSearchQuery(query)
}

const handleUpdateFilters = (newFilters: Partial<SearchFilters>) => {
  updateFilters(newFilters)
}
</script>

<template>
  <div class="bg-slate-300 w-screen min-h-screen p-4 flex flex-row gap-6">
    <div class="flex flex-col">
      <div>
        <FilterPanel class="text-2xl text-slate-700 flex flex-col gap-4 p-4" @update:filters="handleUpdateFilters" />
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