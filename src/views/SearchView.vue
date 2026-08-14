<script setup lang="ts">
import { computed, defineAsyncComponent, onBeforeUnmount, onMounted, ref } from 'vue'
import FilterPanel from '../components/FilterPanel.vue'
import PhotoGrid from '../components/PhotoGrid.vue'
import ShareDialog from '../components/ShareDialog.vue'
import { demoColors, demoTags } from '../demo/photos'
import { usePhotoSearch } from '../composables/usePhotoSearch'
import type { Photo } from '../types/photo'

const PhotoDetail = defineAsyncComponent(() => import('../components/PhotoDetail.vue'))

const { loading, error, searchQuery, filters, filteredPhotos, updateFilters, clearFilters } = usePhotoSearch()

const searchInput = ref<HTMLInputElement | null>(null)
const filterOpen = ref(false)
const activePhoto = ref<Photo | null>(null)
const selectedIds = ref<string[]>([])
const shareOpen = ref(false)
const promptIndex = ref(0)

const prompts = [
  'pink clouds over the city',
  'quiet street at blue hour',
  'warm light and architecture',
  'pôr do sol no bairro'
]

const selectedPhotos = computed(() => selectedIds.value.length)
const activeFilterCount = computed(() =>
  (filters.value.tags?.length ?? 0) + (filters.value.colors?.length ?? 0) + (filters.value.day ? 1 : 0)
)

const runPrompt = (prompt: string) => {
  searchQuery.value = prompt
  searchInput.value?.focus()
}

const surpriseMe = () => {
  promptIndex.value = (promptIndex.value + 1) % prompts.length
  runPrompt(prompts[promptIndex.value]!)
}

const toggleSelected = (photo: Photo) => {
  selectedIds.value = selectedIds.value.includes(photo.id)
    ? selectedIds.value.filter((id) => id !== photo.id)
    : [...selectedIds.value, photo.id]
}

const resetSearch = () => {
  searchQuery.value = ''
  clearFilters()
}

const onKeydown = (event: KeyboardEvent) => {
  const target = event.target as HTMLElement
  const isTyping = ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)
  if (event.key === '/' && !isTyping) {
    event.preventDefault()
    searchInput.value?.focus()
  }
  if (event.key.toLowerCase() === 'r' && !isTyping) surpriseMe()
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <div class="archive-view">
    <section class="archive-intro site-shell">
      <div>
        <p class="eyebrow"><span class="live-dot" aria-hidden="true"></span> Interactive local archive</p>
        <h1>What do you remember?</h1>
        <p>Search by meaning, then follow color, place, and time back to the frame.</p>
      </div>
      <button class="surprise-button" type="button" title="Keyboard shortcut: R" @click="surpriseMe">
        <span aria-hidden="true">↻</span> Surprise me
      </button>
    </section>

    <section class="search-workspace site-shell">
      <div class="search-zone">
        <form id="semantic-search" class="semantic-search" role="search" @submit.prevent>
          <label for="archive-query">Search this archive</label>
          <div class="search-input-wrap">
            <span class="search-icon" aria-hidden="true">⌕</span>
            <input
              id="archive-query"
              ref="searchInput"
              v-model="searchQuery"
              type="search"
              autocomplete="off"
              placeholder="a colorful sky behind the wall…"
            />
            <kbd title="Keyboard shortcut">/</kbd>
          </div>
        </form>

        <div id="memory-prompts" class="memory-prompts">
          <span>Try a memory</span>
          <button v-for="prompt in prompts.slice(0, 3)" :key="prompt" type="button" @click="runPrompt(prompt)">{{ prompt }}</button>
        </div>
      </div>

      <div class="archive-toolbar">
        <div>
          <button
            id="filter-control"
            class="filter-toggle"
            type="button"
            :aria-expanded="filterOpen"
            aria-controls="archive-filters"
            @click="filterOpen = !filterOpen"
          >
            <span aria-hidden="true">☷</span> Refine
            <b v-if="activeFilterCount">{{ activeFilterCount }}</b>
          </button>
          <p><strong>{{ filteredPhotos.length }}</strong> {{ filteredPhotos.length === 1 ? 'memory' : 'memories' }} found</p>
        </div>
        <p class="local-note"><span aria-hidden="true">○</span> Search runs entirely in your browser</p>
      </div>

      <div class="archive-layout">
        <aside id="archive-filters" :class="{ open: filterOpen }">
          <FilterPanel
            :filters="filters"
            :available-tags="demoTags"
            :available-colors="demoColors"
            @update:filters="updateFilters"
            @clear="clearFilters"
          />
        </aside>

        <main class="results-area">
          <div v-if="error" class="error-state" role="alert">{{ error }}</div>
          <PhotoGrid
            v-else
            :photos="filteredPhotos"
            :loading="loading"
            :selected-ids="selectedIds"
            @open="activePhoto = $event"
            @toggle="toggleSelected"
            @clear="resetSearch"
          />
        </main>
      </div>
    </section>

    <div id="selection-tray" class="selection-tray" :class="{ populated: selectedPhotos > 0 }">
      <div>
        <span class="selection-stack" aria-hidden="true">
          <i v-for="n in Math.max(1, Math.min(selectedPhotos, 3))" :key="n"></i>
        </span>
        <span><strong>{{ selectedPhotos || 'No' }} {{ selectedPhotos === 1 ? 'photo' : 'photos' }}</strong><small>{{ selectedPhotos ? 'in your memory set' : 'Select photos to build a set' }}</small></span>
      </div>
      <div>
        <button v-if="selectedPhotos" class="text-button" type="button" @click="selectedIds = []">Clear</button>
        <button class="primary-button" type="button" :disabled="!selectedPhotos" @click="shareOpen = true">Preview private share <span aria-hidden="true">↗</span></button>
      </div>
    </div>

    <PhotoDetail
      v-if="activePhoto"
      :photo="activePhoto"
      :selected="selectedIds.includes(activePhoto.id)"
      @close="activePhoto = null"
      @toggle="toggleSelected"
    />
    <ShareDialog v-if="shareOpen" :count="selectedPhotos" @close="shareOpen = false" />
  </div>
</template>
