<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount, nextTick } from "vue";
import PhotoCard from './PhotoCard.vue'
import PolaroidPhoto3D from "./PolaroidPhoto3D.vue";
import type { Photo } from '../types/photo'

const props = defineProps<{
  photos: Photo[]
  loading?: boolean
}>()

const containerRef = ref<HTMLElement | null>(null);
const columns = ref(4);

const PHOTO_WIDTH = 270;
const GAP = 16;

function updateColumns() {
  const el = containerRef.value;
  if (!el) return;

  const containerWidth = el.offsetWidth;
  const cols = Math.max(
    1,
    Math.floor((containerWidth + GAP) / (PHOTO_WIDTH + GAP))
  );
  columns.value = cols;
}

const gridStyle = computed(() => ({
  gridTemplateColumns: `repeat(${columns.value}, minmax(0, ${PHOTO_WIDTH}px))`,
}));

let ro: ResizeObserver | null = null;

onMounted(async () => {
  await nextTick();
  updateColumns();

  if ("ResizeObserver" in window) {
    ro = new ResizeObserver(() => updateColumns());
    if (containerRef.value) ro.observe(containerRef.value);
  } else {
    window.addEventListener("resize", updateColumns, { passive: true });
  }
});

onBeforeUnmount(() => {
  if (ro) {
    ro.disconnect();
    ro = null;
  } else {
    window.removeEventListener("resize", updateColumns);
  }
});

// add timestamp to photos to force re-render
const photosWithTimestamps = computed(() => {
  return props.photos.map(photo => ({
    ...photo,
    fileUrl: `${photo.fileUrl}?t=${Date.now()}`
  }))
})

</script>

<template>
  <div v-if="loading" class="loading">
    Carregando...
  </div>
  
  <div v-else-if="photos.length === 0" class="empty">
    Nenhuma imagem encontrada
  </div>
  
  <div v-else ref="containerRef" class="photo-grid" :style="gridStyle">
    <PhotoCard 
      v-for="photo in photosWithTimestamps" 
      :id="photo.id"
      :imgUrl="photo.fileUrl" 
      :thumbUrl="photo.thumbUrl"
      :description="photo.description"
    />
  </div>
</template>

<style scoped>
.photo-grid {
  display: grid;
  gap: 1rem;
  padding: 1rem;
  width: 100%;
}

.loading,
.empty {
  text-align: center;
  padding: 3rem;
  color: #6b7280;
  font-size: 1.125rem;
}

@media (max-width: 768px) {
  .photo-grid {
    gap: 0.5rem;
  }
}
</style>