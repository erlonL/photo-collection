<script setup lang="ts">
import { ref, watch } from 'vue'

defineProps<{ imgUrl: string }>()

const isZoomed = ref(false)
const scale = ref(1)
const position = ref({ x: 0, y: 0 })
const isDragging = ref(false)
const dragStart = ref({ x: 0, y: 0 })

const toggleZoom = () => {
  isZoomed.value = !isZoomed.value
  scale.value = 1
  position.value = { x: 0, y: 0 }
}

const handleWheel = (e: WheelEvent) => {
  e.preventDefault()
  const delta = e.deltaY > 0 ? -0.1 : 0.1
  scale.value = Math.min(Math.max(0.5, scale.value + delta), 3)
}

const handleMouseDown = (e: MouseEvent) => {
  e.stopPropagation()
  isDragging.value = true
  dragStart.value = {
    x: e.clientX - position.value.x,
    y: e.clientY - position.value.y
  }
}

const handleMouseMove = (e: MouseEvent) => {
  if (isDragging.value) {
    position.value = {
      x: e.clientX - dragStart.value.x,
      y: e.clientY - dragStart.value.y
    }
  }
}

const handleMouseUp = () => {
  isDragging.value = false
}

const handleImageClick = (e: MouseEvent) => {
  e.stopPropagation()
  // Alterna entre zoom in/out ao clicar na imagem
  scale.value = scale.value === 1 ? 2 : 1
}

// Watch for dragging state to add/remove global listeners
watch(isDragging, (newValue) => {
  if (newValue) {
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', handleMouseUp)
  } else {
    window.removeEventListener('mousemove', handleMouseMove)
    window.removeEventListener('mouseup', handleMouseUp)
  }
})

watch(isZoomed, (newValue) => {
  if (newValue) {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        isZoomed.value = false
      }
    }
    window.addEventListener('keydown', handleEscape)
    
    // Cleanup quando o zoom é fechado
    return () => {
      window.removeEventListener('keydown', handleEscape)
    }
  }
})
</script>

<template>
  <div 
    id="img-container" 
    class="shadow-lg hover:scale-105 transition-transform duration-300 ease-in-out rounded-lg overflow-hidden"
    :class="{ 'grayscale': isZoomed }"
  >
    <img :src="imgUrl" alt="Photo" @click="toggleZoom" />
  </div>

  <!-- Overlay com imagem em zoom -->
  <transition name="fade">
    <div
      v-if="isZoomed"
      class="fixed bg-slate-950 inset-0 flex items-center justify-center z-50 cursor-zoom-out"
      @click="toggleZoom"
      @wheel="handleWheel"
    >
      <img 
        :src="imgUrl" 
        alt="Zoomed Photo" 
        class="zoomed max-w-full max-h-full rounded-lg shadow-lg select-none"
        :class="isDragging ? 'cursor-grabbing' : 'cursor-grab'"
        :style="{ 
          transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
          transition: isDragging ? 'none' : 'transform 0.2s'
        }"
        @click="handleImageClick"
        @mousedown="handleMouseDown"
      />
    </div>
  </transition>
</template>

<style scoped>
#img-container img {
  width: 100%;
  height: auto;
  display: block;
  overflow: hidden;
  border-radius: 0.5rem;
  cursor: pointer;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>