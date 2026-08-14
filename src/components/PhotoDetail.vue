<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { Photo } from '../types/photo'
import PolaroidPhoto3D from './PolaroidPhoto3D.vue'
import { useLocale } from '../composables/useLocale'

const { locale, t } = useLocale()

const props = defineProps<{ photo: Photo; selected: boolean }>()
const emit = defineEmits<{ close: []; toggle: [photo: Photo] }>()

const closeButton = ref<HTMLButtonElement | null>(null)
const stillView = ref(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
const formattedDate = computed(() => new Intl.DateTimeFormat(locale.value === 'pt-BR' ? 'pt-BR' : 'en-US', {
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
            <p class="eyebrow">{{ t('detail.memory') }} {{ photo.id.padStart(2, '0') }}</p>
            <p class="detail-file">{{ photo.fileName }}</p>
          </div>
          <button ref="closeButton" class="icon-button" type="button" :aria-label="t('detail.close')" @click="$emit('close')">×</button>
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
              {{ stillView ? t('detail.tactile') : t('detail.still') }}
            </button>
            <p v-if="!stillView" class="drag-hint"><span aria-hidden="true">↔</span> {{ t('detail.drag') }}</p>
          </div>

          <div class="detail-copy">
            <p class="detail-kicker">{{ photo.location }}</p>
            <h2 :id="`photo-title-${photo.id}`">{{ photo.description }}</h2>
            <blockquote>“{{ photo.note }}”</blockquote>

            <dl class="metadata-list">
              <div><dt>{{ t('detail.captured') }}</dt><dd>{{ formattedDate }}</dd></div>
              <div><dt>{{ t('detail.camera') }}</dt><dd>{{ photo.camera }}</dd></div>
              <div><dt>{{ t('detail.indexed') }}</dt><dd>{{ photo.filters?.tags?.map((tag) => t(`tag.${tag}`)).join(' · ') }}</dd></div>
            </dl>

            <div class="detail-palette" :aria-label="t('detail.colors')">
              <span
                v-for="color in photo.filters?.colors"
                :key="color.hex"
                :style="{ backgroundColor: color.hex }"
                :title="t(`color.${color.family}`)"
              ></span>
            </div>

            <button class="primary-button wide" type="button" @click="$emit('toggle', photo)">
              {{ selected ? t('detail.added') : t('detail.add') }}
            </button>
            <p class="demo-disclosure">{{ t('detail.disclosure') }}</p>
          </div>
        </div>
      </section>
    </div>
  </Teleport>
</template>
