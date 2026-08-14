<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'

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
        <button ref="closeButton" class="icon-button share-close" type="button" aria-label="Close share preview" @click="$emit('close')">×</button>
        <p class="eyebrow">Static demo preview</p>
        <h2 id="share-title">Your {{ count }}-photo memory set is ready.</h2>
        <p>In the full product, this creates a private, single-use link with a time-limited viewing session.</p>
        <div class="demo-link">
          <span>{{ demoLink }}</span>
          <button type="button" @click="copyLink">{{ copied ? 'Copied' : 'Copy demo link' }}</button>
        </div>
        <p class="demo-disclosure"><strong>No link was issued.</strong> This deterministic preview does not contact a server or expose your selection.</p>
        <button class="primary-button wide" type="button" @click="$emit('close')">Keep exploring</button>
      </section>
    </div>
  </Teleport>
</template>
