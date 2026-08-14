<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { Photo } from '../types/photo'
import PolaroidPhoto3D from './PolaroidPhoto3D.vue'

const props = defineProps<{ photo: Photo; selected: boolean }>()
const emit = defineEmits<{ close: []; toggle: [photo: Photo] }>()

const closeButton = ref<HTMLButtonElement | null>(null)
const stillView = ref(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
const formattedDate = computed(() => new Intl.DateTimeFormat('en', {
  dateStyle: 'long', timeStyle: 'short'
}).format(props.photo.dateTaken))

const onKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') emit('close')
}

onMounted(async () => {
  document.body.classList.add('modal-open')
  window.addEventListener('keydown', onKeydown)
  await nextTick()
  closeButton.value?.focus()
})

onBeforeUnmount(() => {
  document.body.classList.remove('modal-open')
  window.removeEventListener('keydown', onKeydown)
})

watch(() => props.photo.id, () => { stillView.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches })
</script>

<template>
  <Teleport to="body">
    <div class="modal-backdrop" @mousedown.self="$emit('close')">
      <section class="photo-detail" role="dialog" aria-modal="true" :aria-labelledby="`photo-title-${photo.id}`">
        <header class="detail-header">
          <div>
            <p class="eyebrow">Memory {{ photo.id.padStart(2, '0') }}</p>
            <p class="detail-file">{{ photo.fileName }}</p>
          </div>
          <button ref="closeButton" class="icon-button" type="button" aria-label="Close photo detail" @click="$emit('close')">×</button>
        </header>

        <div class="detail-layout">
          <div class="detail-visual">
            <div v-if="stillView" class="still-polaroid">
              <img :src="photo.imgUrl" :alt="photo.description" />
              <span>{{ photo.dateTaken.getFullYear() }}</span>
            </div>
            <PolaroidPhoto3D
              v-else
              :id="photo.id"
              :image-url="photo.imgUrl"
              :back-text="photo.note"
              :cache-busting="false"
            />
            <button class="view-toggle" type="button" @click="stillView = !stillView">
              {{ stillView ? 'Try tactile 3D view' : 'Use still view' }}
            </button>
            <p v-if="!stillView" class="drag-hint"><span aria-hidden="true">↔</span> Drag to turn the print over</p>
          </div>

          <div class="detail-copy">
            <p class="detail-kicker">{{ photo.location }}</p>
            <h2 :id="`photo-title-${photo.id}`">{{ photo.description }}</h2>
            <blockquote>“{{ photo.note }}”</blockquote>

            <dl class="metadata-list">
              <div><dt>Captured</dt><dd>{{ formattedDate }}</dd></div>
              <div><dt>Camera</dt><dd>{{ photo.camera }}</dd></div>
              <div><dt>Indexed as</dt><dd>{{ photo.filters?.tags?.join(' · ') }}</dd></div>
            </dl>

            <div class="detail-palette" aria-label="Dominant colors">
              <span
                v-for="color in photo.filters?.colors"
                :key="color.hex"
                :style="{ backgroundColor: color.hex }"
                :title="color.label"
              ></span>
            </div>

            <button class="primary-button wide" type="button" @click="$emit('toggle', photo)">
              {{ selected ? '✓ Added to memory set' : '+ Add to memory set' }}
            </button>
            <p class="demo-disclosure">Selections stay in this browser session. Nothing is uploaded.</p>
          </div>
        </div>
      </section>
    </div>
  </Teleport>
</template>
