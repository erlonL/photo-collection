<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { useRouter } from 'vue-router'

const props = defineProps<{ active: boolean }>()
const emit = defineEmits<{ close: [] }>()

const router = useRouter()
const index = ref(0)
const rect = ref<DOMRect | null>(null)

const steps = [
  {
    selector: '#semantic-search',
    title: 'Search the way memory works',
    copy: 'Describe a feeling, place, object, or moment. Try “quiet street at blue hour” or even “pôr do sol.”'
  },
  {
    selector: '#memory-prompts',
    title: 'Start with a half-remembered clue',
    copy: 'These prompts are real searches, not canned screenshots. Choose one and watch the archive respond.'
  },
  {
    selector: '#filter-control',
    title: 'Layer in visual signals',
    copy: 'Color, theme, and date can narrow a fuzzy recollection without requiring a filename.'
  },
  {
    selector: '#photo-grid',
    title: 'Open a memory, not a file',
    copy: 'Each result carries its context. Open a photo, then drag the tactile print to discover the note on its back.'
  },
  {
    selector: '#selection-tray',
    title: 'Curate a private memory set',
    copy: 'Add a few photographs and preview the future secure-sharing flow. In this demo, every selection stays local.'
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
        <div class="tour-progress" aria-label="Tour progress">
          <span v-for="(_, itemIndex) in steps" :key="itemIndex" :class="{ active: itemIndex <= index }"></span>
        </div>
        <button class="tour-close" type="button" aria-label="Exit feature tour" @click="close(false)">×</button>
        <p class="eyebrow">Feature {{ index + 1 }} of {{ steps.length }}</p>
        <h2 :id="`tour-title-${index}`">{{ step.title }}</h2>
        <p>{{ step.copy }}</p>
        <div class="tour-actions">
          <button class="text-button" type="button" @click="close(false)">Skip</button>
          <span>
            <button v-if="index > 0" class="secondary-button" type="button" @click="back">Back</button>
            <button class="primary-button" type="button" @click="next">{{ isLast ? 'Finish' : 'Next' }}</button>
          </span>
        </div>
      </section>
    </div>
  </Teleport>
</template>
