import {ref, computed} from 'vue';
import type { Photo, SearchFilters } from '../types/photo';

export function usePhotoSearch() {
    const allPhotos = ref<Photo[]>([]);
    const loading = ref(false);
    const searchQuery = ref('');
    const filters = ref<Partial<SearchFilters>>({})

    const filteredPhotos = computed(() => {
        let results = allPhotos.value;

        if (searchQuery.value) {
            const query = searchQuery.value.toLowerCase();
            results = results.filter(photo =>
                photo.fileName.toLowerCase().includes(query) ||
                (photo.description && photo.description.toLowerCase().includes(query)) ||
                (photo.filters?.tags && photo.filters.tags.some(tag => tag.toLowerCase().includes(query)))
            );
        }

        if (filters.value.tags && filters.value.tags.length > 0) {
            results = results.filter(photo =>
                photo.filters?.tags && filters.value.tags!.every(tag => photo.filters!.tags!.includes(tag))
            );
        }

        if (filters.value.dateFrom) {
            results = results.filter(photo =>
                new Date(photo.dateTaken) >= new Date(filters.value.dateFrom!)
            );
        }

        if (filters.value.dateTo) {
            results = results.filter(photo =>
                new Date(photo.dateTaken) <= new Date(filters.value.dateTo!)
            );
        }

        return results
    })

    const setPhotos = (photos: Photo[]) => {
        allPhotos.value = photos;
    }

    const updateFilters = (newFilters: Partial<SearchFilters>) => {
        filters.value = {...filters.value, ...newFilters};
    }

    const updateSearchQuery = (query: string) => {
        searchQuery.value = query;
    }

    return {
        allPhotos,
        loading,
        searchQuery,
        filters,
        filteredPhotos,
        setPhotos,
        updateFilters,
        updateSearchQuery
    }
}