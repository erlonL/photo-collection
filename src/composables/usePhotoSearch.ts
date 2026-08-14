import { computed, ref } from 'vue'
import type { Photo, SearchFilters } from '../types/photo'
import { photoRepository } from '../demo/photoRepository'
import { filterPhotos } from '../demo/search'

export function usePhotoSearch() {
  const allPhotos = ref<Photo[]>([])
  const loading = ref(false)
  const error = ref('')
  const searchQuery = ref('')
  const filters = ref<SearchFilters>({ tags: [], colors: [], day: '' })

  const loadPhotos = async () => {
    loading.value = true
    error.value = ''
    try {
      allPhotos.value = await photoRepository.list()
    } catch (caughtError) {
      console.error('Unable to load demo photos:', caughtError)
      error.value = 'The archive could not be opened. Please refresh and try again.'
    } finally {
      loading.value = false
    }
  }

  const filteredPhotos = computed(() =>
    filterPhotos(allPhotos.value, searchQuery.value, filters.value)
  )

  const updateFilters = (newFilters: Partial<SearchFilters>) => {
    filters.value = { ...filters.value, ...newFilters }
  }

  const clearFilters = () => {
    filters.value = { tags: [], colors: [], day: '' }
  }

  void loadPhotos()

  return {
    allPhotos,
    loading,
    error,
    searchQuery,
    filters,
    filteredPhotos,
    updateFilters,
    clearFilters
  }
}
