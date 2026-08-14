<script setup lang="ts">
import { computed, defineAsyncComponent, onBeforeUnmount, onMounted, ref } from 'vue'
import FilterPanel from '../components/FilterPanel.vue'
import PhotoGrid from '../components/PhotoGrid.vue'
import ShareDialog from '../components/ShareDialog.vue'
import { demoColors, demoTags } from '../demo/photos'
import { usePhotoSearch } from '../composables/usePhotoSearch'
import { localizePhoto, useLocale } from '../composables/useLocale'
import type { Photo } from '../types/photo'

const PhotoDetail = defineAsyncComponent(() => import('../components/PhotoDetail.vue'))

const { loading, error, searchQuery, filters, filteredPhotos, updateFilters, clearFilters } = usePhotoSearch()
const { locale, t } = useLocale()

const searchInput = ref<HTMLInputElement | null>(null)
const filterOpen = ref(false)
const activePhoto = ref<Photo | null>(null)
const selectedIds = ref<string[]>([])
const shareOpen = ref(false)
const selectionMode = ref(false)
const promptIndex = ref(0)

const prompts = computed(() => [
  t('search.prompt.1'),
  t('search.prompt.2'),
  t('search.prompt.3'),
  t('search.prompt.4')
])

const selectedPhotos = computed(() => selectedIds.value.length)
const displayedPhotos = computed(() => filteredPhotos.value.map((photo) => localizePhoto(photo, locale.value)))
const activeFilterCount = computed(() =>
  (filters.value.tags?.length ?? 0) + (filters.value.colors?.length ?? 0) + (filters.value.day ? 1 : 0)
)

const runPrompt = (prompt: string) => {
  searchQuery.value = prompt
  searchInput.value?.focus()
}

const surpriseMe = () => {
  promptIndex.value = (promptIndex.value + 1) % prompts.value.length
  runPrompt(prompts.value[promptIndex.value]!)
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
        <p class="eyebrow"><span class="live-dot" aria-hidden="true"></span> {{ t('search.eyebrow') }}</p>
        <h1>{{ t('search.title') }}</h1>
        <p>{{ t('search.deck') }}</p>
      </div>
      <button class="surprise-button" type="button" :title="t('search.shortcutR')" @click="surpriseMe">
        <span aria-hidden="true">↻</span> {{ t('search.surprise') }}
      </button>
    </section>

    <section class="search-workspace site-shell">
      <div class="search-zone">
        <form id="semantic-search" class="semantic-search" role="search" @submit.prevent>
          <label for="archive-query">{{ t('search.label') }}</label>
          <div class="search-input-wrap">
            <span class="search-icon" aria-hidden="true">⌕</span>
            <input
              id="archive-query"
              ref="searchInput"
              v-model="searchQuery"
              type="search"
              autocomplete="off"
              :placeholder="t('search.placeholder')"
            />
            <kbd :title="t('search.shortcut')">/</kbd>
          </div>
        </form>

        <div id="memory-prompts" class="memory-prompts">
          <span>{{ t('search.try') }}</span>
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
            <span aria-hidden="true">☷</span> {{ t('search.refine') }}
            <b v-if="activeFilterCount">{{ activeFilterCount }}</b>
          </button>
          <button
            class="select-mode-toggle"
            :class="{ active: selectionMode }"
            type="button"
            :aria-pressed="selectionMode"
            :title="selectionMode ? t('selection.modeHint') : t('selection.mode')"
            @click="selectionMode = !selectionMode"
          ><span aria-hidden="true">{{ selectionMode ? '✓' : '□' }}</span> {{ selectionMode ? t('selection.modeOn') : t('selection.mode') }}</button>
          <p><strong>{{ filteredPhotos.length }}</strong> {{ filteredPhotos.length === 1 ? t('search.memory') : t('search.memories') }} {{ filteredPhotos.length === 1 ? t('search.foundOne') : t('search.found') }}</p>
        </div>
        <p class="local-note"><span aria-hidden="true">○</span> {{ t('search.local') }}</p>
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
          <div v-if="error" class="error-state" role="alert">{{ t('error.archive') }}</div>
          <PhotoGrid
            v-else
            :photos="displayedPhotos"
            :loading="loading"
            :selected-ids="selectedIds"
            :selection-mode="selectionMode"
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
        <span><strong>{{ selectedPhotos ? `${selectedPhotos} ${selectedPhotos === 1 ? t('selection.photo') : t('selection.photos')}` : t('selection.empty') }}</strong><small>{{ selectedPhotos ? t('selection.inSet') : t('selection.prompt') }}</small></span>
      </div>
      <div>
        <button v-if="selectedPhotos" class="text-button" type="button" @click="selectedIds = []">{{ t('selection.clear') }}</button>
        <button class="primary-button" type="button" :disabled="!selectedPhotos" @click="shareOpen = true">{{ t('selection.share') }} <span aria-hidden="true">↗</span></button>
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
