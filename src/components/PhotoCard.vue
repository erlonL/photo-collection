<script setup lang="ts">
import { ref, watch } from 'vue'
import PolaroidPhoto3D from "./PolaroidPhoto3D.vue";

defineProps<{ thumbUrl: string, imgUrl: string, description: string, id: string }>()

const isZoomed = ref(false)
const scale = ref(1)
const position = ref({ x: 0, y: 0 })

const toggleZoom = () => {
  isZoomed.value = !isZoomed.value
  scale.value = 1
  position.value = { x: 0, y: 0 }
}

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
    :class="{ 'inset-0 bg-gray-500/60': isZoomed }"
  >
    <img :src="thumbUrl" alt="Photo" @click="toggleZoom" />
  </div>

  <!-- Overlay com imagem em zoom -->
  <Teleport to="body">
    <transition name="fade">
      <div v-if="isZoomed" class="fixed inset-0 z-50 justify-center items-center flex">
        <!-- backdrop -->
        <div
          class="absolute inset-0 bg-slate-950/30 backdrop-blur-sm"
          @click="isZoomed = false"
        ></div>

        <!-- content -->
        <div class="z-10 flex h-5/6 w-8/12 items-center justify-center p-6">
          <PolaroidPhoto3D
            :id="id"
            :imageUrl="imgUrl"
            :backText="description"
          />
        </div>
      </div>
    </transition>
  </Teleport>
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