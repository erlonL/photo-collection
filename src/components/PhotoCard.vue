<script setup lang="ts">
import type { Photo } from '../types/photo'
import { onBeforeUnmount } from 'vue'
import { useLocale } from '../composables/useLocale'

const props = defineProps<{ photo: Photo; selected: boolean; priority?: boolean; selectionMode?: boolean }>()

const emit = defineEmits<{
  open: [photo: Photo]
  toggle: [photo: Photo]
}>()

const { locale, t } = useLocale()
let selectTimer: ReturnType<typeof window.setTimeout> | undefined

const formatDate = (date: Date) => new Intl.DateTimeFormat(locale.value === 'pt-BR' ? 'pt-BR' : 'en-US', {
  month: 'short', day: 'numeric', year: 'numeric'
}).format(date)

const handlePhotoClick = () => {
  if (!props.selectionMode) return emit('open', props.photo)
  window.clearTimeout(selectTimer)
  selectTimer = window.setTimeout(() => emit('toggle', props.photo), 220)
}

const handlePhotoDoubleClick = () => {
  window.clearTimeout(selectTimer)
  emit('open', props.photo)
}

onBeforeUnmount(() => window.clearTimeout(selectTimer))
</script>

<template>
  <article class="photo-card" :class="{ selected, 'select-mode': selectionMode }">
    <button class="photo-open" type="button" @click="handlePhotoClick" @dblclick="handlePhotoDoubleClick">
      <span class="photo-frame">
        <img
          :src="photo.thumbUrl"
          :alt="photo.description"
          :loading="priority ? 'eager' : 'lazy'"
          :fetchpriority="priority ? 'high' : 'auto'"
          width="760"
          height="428"
        />
        <span class="photo-reveal">{{ selectionMode ? t('selection.modeHint') : t('card.open') }} <span aria-hidden="true">↗</span></span>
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
      :aria-label="`${selected ? t('card.remove') : t('card.add')} ${photo.fileName} ${selected ? t('card.fromSelection') : t('card.toSelection')}`"
      :aria-pressed="selected"
      @click="$emit('toggle', photo)"
    >
      <span aria-hidden="true">{{ selected ? '✓' : '+' }}</span>
    </button>

    <button
      v-if="selectionMode"
      class="open-photo"
      type="button"
      :aria-label="`${t('card.open')} ${photo.fileName}`"
      :title="t('card.open')"
      @click="$emit('open', photo)"
    ><span aria-hidden="true">↗</span></button>
  </article>
</template>
