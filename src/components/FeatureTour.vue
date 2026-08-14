<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useLocale } from '../composables/useLocale'

const { t } = useLocale()

const props = defineProps<{ active: boolean }>()
const emit = defineEmits<{ close: [] }>()

const router = useRouter()
const index = ref(0)
const rect = ref<DOMRect | null>(null)

const steps = [
  {
    selector: '#semantic-search',
    title: 'tour.1.title',
    copy: 'tour.1.copy'
  },
  {
    selector: '#memory-prompts',
    title: 'tour.2.title',
    copy: 'tour.2.copy'
  },
  {
    selector: '#filter-control',
    title: 'tour.3.title',
    copy: 'tour.3.copy'
  },
  {
    selector: '#photo-grid',
    title: 'tour.4.title',
    copy: 'tour.4.copy'
  },
  {
    selector: '#selection-tray',
    title: 'tour.5.title',
    copy: 'tour.5.copy'
  }
]

const step = computed(() => steps[index.value]!)
const isLast = computed(() => index.value === steps.length - 1)

const updateRect = () => {
  const element = document.querySelector(step.value.selector)
  if (!element) {
    rect.value = null
    return
  }
  element.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' })
  window.setTimeout(() => { rect.value = element.getBoundingClientRect() }, 180)
}

const prepare = async () => {
  if (!props.active) return
  if (router.currentRoute.value.path !== '/search') await router.push('/search')
  await nextTick()
  updateRect()
}

const close = (completed = false) => {
  localStorage.setItem('semantic-lens-tour-seen', completed ? 'completed' : 'dismissed')
  emit('close')
}

const next = () => {
  if (isLast.value) return close(true)
  index.value += 1
}

const back = () => {
  if (index.value > 0) index.value -= 1
}

watch(() => props.active, (active) => {
  if (active) {
    index.value = 0
    document.body.classList.add('tour-open')
    void prepare()
  } else {
    document.body.classList.remove('tour-open')
  }
}, { immediate: true })

watch(index, () => { void nextTick(updateRect) })

const onResize = () => updateRect()
window.addEventListener('resize', onResize)
onBeforeUnmount(() => {
  window.removeEventListener('resize', onResize)
  document.body.classList.remove('tour-open')
})
</script>

<template>
  <Teleport to="body">
    <div v-if="active" class="feature-tour" aria-live="polite">
      <div class="tour-wash" aria-hidden="true"></div>
      <div
        v-if="rect"
        class="tour-spotlight"
        :style="{ top: `${rect.top - 8}px`, left: `${rect.left - 8}px`, width: `${rect.width + 16}px`, height: `${rect.height + 16}px` }"
        aria-hidden="true"
      ></div>
      <section class="tour-card" role="dialog" aria-modal="false" :aria-labelledby="`tour-title-${index}`">
        <div class="tour-progress" :aria-label="t('tour.progress')">
          <span v-for="(_, itemIndex) in steps" :key="itemIndex" :class="{ active: itemIndex <= index }"></span>
        </div>
        <button class="tour-close" type="button" :aria-label="t('tour.exit')" @click="close(false)">×</button>
        <p class="eyebrow">{{ t('tour.feature') }} {{ index + 1 }} {{ t('tour.of') }} {{ steps.length }}</p>
        <h2 :id="`tour-title-${index}`">{{ t(step.title) }}</h2>
        <p>{{ t(step.copy) }}</p>
        <div class="tour-actions">
          <button class="text-button" type="button" @click="close(false)">{{ t('tour.skip') }}</button>
          <span>
            <button v-if="index > 0" class="secondary-button" type="button" @click="back">{{ t('tour.back') }}</button>
            <button class="primary-button" type="button" @click="next">{{ isLast ? t('tour.finish') : t('tour.next') }}</button>
          </span>
        </div>
      </section>
    </div>
  </Teleport>
</template>
