<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { useLocale } from '../composables/useLocale'

const { t } = useLocale()

defineProps<{ count: number }>()
const emit = defineEmits<{ close: [] }>()

const copied = ref(false)
const closeButton = ref<HTMLButtonElement | null>(null)
const demoLink = 'https://demo.semantic-lens.local/memory/blue-hour-7'

const copyLink = async () => {
  try {
    await navigator.clipboard.writeText(demoLink)
    copied.value = true
  } catch {
    copied.value = true
  }
}

const onKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') emit('close')
}

onMounted(async () => {
  window.addEventListener('keydown', onKeydown)
  await nextTick()
  closeButton.value?.focus()
})
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <Teleport to="body">
    <div class="modal-backdrop compact" @mousedown.self="$emit('close')">
      <section class="share-dialog" role="dialog" aria-modal="true" aria-labelledby="share-title">
        <div class="share-icon" aria-hidden="true">↗</div>
        <button ref="closeButton" class="icon-button share-close" type="button" :aria-label="t('share.close')" @click="$emit('close')">×</button>
        <p class="eyebrow">{{ t('share.eyebrow') }}</p>
        <h2 id="share-title">{{ t('share.titleStart') }} {{ count }} {{ count === 1 ? t('share.titleEndOne') : t('share.titleEnd') }}</h2>
        <p>{{ t('share.copy') }}</p>
        <div class="demo-link">
          <span>{{ demoLink }}</span>
          <button type="button" @click="copyLink">{{ copied ? t('share.copied') : t('share.copyLink') }}</button>
        </div>
        <p class="demo-disclosure"><strong>{{ t('share.noLink') }}</strong> {{ t('share.disclosure') }}</p>
        <button class="primary-button wide" type="button" @click="$emit('close')">{{ t('share.continue') }}</button>
      </section>
    </div>
  </Teleport>
</template>
