import { ref, computed } from 'vue';
import type { Photo, SearchFilters } from '../types/photo';

export function usePhotoSearch() {
    const getPhotos = async (): Promise<Photo[]> => {
        const response = await fetch('/data/photo-collection.jsonl')
        const text = await response.text()
        const photos = text
            .split('\n')
            .filter(line => line.trim() !== '')
            .map(line => JSON.parse(line))
        return photos
    }

    const allPhotos = ref<Photo[]>([]);
    const loading = ref(false);
    const searchQuery = ref('');
    const filters = ref<Partial<SearchFilters>>({});

    const loadPhotos = async () => {
        loading.value = true;
        try {
            allPhotos.value = await getPhotos();
        } catch (error) {
            console.error('Erro ao carregar fotos:', error);
        } finally {
            loading.value = false;
        }
    }
    loadPhotos();

    // Extrai todas as tags disponíveis
    const availableTags = computed(() => {
        const tagSet = new Set<string>();
        allPhotos.value.forEach(photo => {
            if (photo.filters?.tags) {
                photo.filters.tags.forEach(tag => tagSet.add(tag));
            }
        });
        return Array.from(tagSet).sort();
    });

    // Extrai todas as cores disponíveis
    const availableColors = computed(() => {
        const colorMap = new Map<string, { hex: string, label: string }>();
        allPhotos.value.forEach(photo => {
            if (photo.filters?.colors) {
                photo.filters.colors.forEach(color => {
                    colorMap.set(color.label, color);
                });
            }
        });
        return Array.from(colorMap.values()).sort((a, b) => a.label.localeCompare(b.label));
    });

    const filteredPhotos = computed(() => {
        let results = allPhotos.value;

        // Filtro por texto de busca
        if (searchQuery.value) {
            const query = searchQuery.value.toLowerCase();
            results = results.filter(photo =>
                photo.fileName.toLowerCase().includes(query) ||
                (photo.description && photo.description.toLowerCase().includes(query)) ||
                (photo.filters?.tags && photo.filters.tags.some(tag => tag.toLowerCase().includes(query)))
            );
        }

        // Filtro por tags (lógica OR com prioridade para ALL)
        if (filters.value.tags && filters.value.tags.length > 0) {
            const selectedTags = filters.value.tags;
            
            // Primeiro, tenta encontrar fotos que têm TODAS as tags
            const photosWithAllTags = results.filter(photo =>
                photo.filters?.tags && selectedTags.every(tag => photo.filters!.tags!.includes(tag))
            );

            // Se encontrar fotos com todas as tags, usa apenas essas
            if (photosWithAllTags.length > 0) {
                results = photosWithAllTags;
            } else {
                // Caso contrário, retorna fotos que têm QUALQUER uma das tags
                results = results.filter(photo =>
                    photo.filters?.tags && selectedTags.some(tag => photo.filters!.tags!.includes(tag))
                );
            }
        }

        // Filtro por cores (lógica OR com prioridade para ALL)
        if (filters.value.colors && filters.value.colors.length > 0) {
            const selectedColors = filters.value.colors;
            
            // Primeiro, tenta encontrar fotos que têm TODAS as cores
            const photosWithAllColors = results.filter(photo =>
                photo.filters?.colors && selectedColors.every(colorHex => 
                    photo.filters!.colors!.some(c => c.hex === colorHex)
                )
            );

            // Se encontrar fotos com todas as cores, usa apenas essas
            if (photosWithAllColors.length > 0) {
                results = photosWithAllColors;
            } else {
                // Caso contrário, retorna fotos que têm QUALQUER uma das cores
                results = results.filter(photo =>
                    photo.filters?.colors && selectedColors.some(colorHex =>
                        photo.filters!.colors!.some(c => c.hex === colorHex)
                    )
                );
            }
        }

        // Filtro por data inicial
        if (filters.value.dateFrom) {
            results = results.filter(photo =>
                new Date(photo.dateTaken) >= new Date(filters.value.dateFrom!)
            );
        }

        // Filtro por data final
        if (filters.value.dateTo) {
            results = results.filter(photo =>
                new Date(photo.dateTaken) <= new Date(filters.value.dateTo!)
            );
        }

        return results;
    });

    const updateFilters = (newFilters: Partial<SearchFilters>) => {
        filters.value = { ...filters.value, ...newFilters };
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
        availableTags,
        availableColors,
        updateFilters,
        updateSearchQuery
    }
}