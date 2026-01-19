<script setup lang="ts">
import { computed } from 'vue'
import PhotoCard from './PhotoCard.vue'
import type { Photo } from '../types/photo'

const props = defineProps<{
  photos: Photo[]
  loading?: boolean
}>()
</script>

<template>
  <div class="photo-grid">
    <div v-if="loading" class="loading">
      Carregando...
    </div>
    
    <div v-else-if="photos.length === 0" class="empty">
      Nenhuma imagem encontrada
    </div>
    
    <div v-else class="grid">
      <PhotoCard
        v-for="photo in photos"
        :key="photo.id"
        :img-url="photo.fileUrl"
        :title="photo.fileName"
        :description="photo.description"
      />
    </div>
  </div>
</template>

<style scoped>
.photo-grid {
  width: 100%;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
}

.loading,
.empty {
  text-align: center;
  padding: 3rem;
  color: #6b7280;
  font-size: 1.125rem;
}

@media (max-width: 768px) {
  .grid {
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: 1rem;
  }
}
</style>