<script setup lang="ts">
import type { Photo } from '../types/photo'

defineProps<{ photo: Photo; selected: boolean; priority?: boolean }>()

defineEmits<{
  open: [photo: Photo]
  toggle: [photo: Photo]
}>()

const formatDate = (date: Date) => new Intl.DateTimeFormat('en', {
  month: 'short', day: 'numeric', year: 'numeric'
}).format(date)
</script>

<template>
  <article class="photo-card" :class="{ selected }">
    <button class="photo-open" type="button" @click="$emit('open', photo)">
      <span class="photo-frame">
        <img
          :src="photo.thumbUrl"
          :alt="photo.description"
          :loading="priority ? 'eager' : 'lazy'"
          :fetchpriority="priority ? 'high' : 'auto'"
          width="760"
          height="428"
        />
        <span class="photo-reveal">Open memory <span aria-hidden="true">↗</span></span>
      </span>
      <span class="photo-caption">
        <span class="photo-description">{{ photo.description }}</span>
        <span class="photo-meta">{{ formatDate(photo.dateTaken) }} · {{ photo.location }}</span>
      </span>
    </button>

    <button
      class="select-photo"
      type="button"
      :class="{ selected }"
      :aria-label="selected ? `Remove ${photo.fileName} from selection` : `Add ${photo.fileName} to selection`"
      :aria-pressed="selected"
      @click="$emit('toggle', photo)"
    >
      <span aria-hidden="true">{{ selected ? '✓' : '+' }}</span>
    </button>
  </article>
</template>
