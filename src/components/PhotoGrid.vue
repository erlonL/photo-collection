<script setup lang="ts">
import PhotoCard from './PhotoCard.vue'
import type { Photo } from '../types/photo'

defineProps<{ photos: Photo[]; loading?: boolean; selectedIds: string[] }>()

defineEmits<{
  open: [photo: Photo]
  toggle: [photo: Photo]
  clear: []
}>()
</script>

<template>
  <div v-if="loading" class="photo-grid" aria-label="Loading photographs" aria-busy="true">
    <div v-for="item in 6" :key="item" class="photo-skeleton" aria-hidden="true">
      <span></span><i></i><i></i>
    </div>
  </div>

  <section v-else-if="photos.length === 0" class="empty-state">
    <span class="empty-glyph" aria-hidden="true">⌁</span>
    <p class="eyebrow">Nothing lost</p>
    <h2>That memory is hiding well.</h2>
    <p>Try fewer words, a broader color, or clear the filters to see the whole archive.</p>
    <button class="primary-button" type="button" @click="$emit('clear')">Show every photo</button>
  </section>

  <div v-else id="photo-grid" class="photo-grid" aria-live="polite">
    <PhotoCard
      v-for="(photo, index) in photos"
      :key="photo.id"
      :photo="photo"
      :selected="selectedIds.includes(photo.id)"
      :priority="index < 3"
      @open="$emit('open', $event)"
      @toggle="$emit('toggle', $event)"
    />
  </div>
</template>
