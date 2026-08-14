<script setup lang="ts">
import PhotoCard from './PhotoCard.vue'
import type { Photo } from '../types/photo'
import { useLocale } from '../composables/useLocale'

const { t } = useLocale()

defineProps<{ photos: Photo[]; loading?: boolean; selectedIds: string[]; selectionMode?: boolean }>()

defineEmits<{
  open: [photo: Photo]
  toggle: [photo: Photo]
  clear: []
}>()
</script>

<template>
  <div v-if="loading" class="photo-grid" :aria-label="t('grid.loading')" aria-busy="true">
    <div v-for="item in 6" :key="item" class="photo-skeleton" aria-hidden="true">
      <span></span><i></i><i></i>
    </div>
  </div>

  <section v-else-if="photos.length === 0" class="empty-state">
    <span class="empty-glyph" aria-hidden="true">⌁</span>
    <p class="eyebrow">{{ t('grid.eyebrow') }}</p>
    <h2>{{ t('grid.title') }}</h2>
    <p>{{ t('grid.copy') }}</p>
    <button class="primary-button" type="button" @click="$emit('clear')">{{ t('grid.action') }}</button>
  </section>

  <div v-else id="photo-grid" class="photo-grid" aria-live="polite">
    <PhotoCard
      v-for="(photo, index) in photos"
      :key="photo.id"
      :photo="photo"
      :selected="selectedIds.includes(photo.id)"
      :selection-mode="selectionMode"
      :priority="index < 3"
      @open="$emit('open', $event)"
      @toggle="$emit('toggle', $event)"
    />
  </div>
</template>
