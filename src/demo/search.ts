import type { Photo, SearchFilters } from '../types/photo'

const aliases: Record<string, string[]> = {
  sunset: ['sunset', 'dusk', 'evening', 'pôr', 'sol', 'horizon', 'golden'],
  city: ['city', 'cidade', 'urban', 'street', 'rua', 'downtown', 'bairro'],
  quiet: ['quiet', 'calm', 'empty', 'silence', 'tranquilo', 'nostalgia'],
  blue: ['blue', 'azul', 'sky', 'céu'],
  architecture: ['architecture', 'building', 'facade', 'prédio', 'geometry']
}

const stopWords = new Set(['a', 'an', 'and', 'at', 'da', 'de', 'do', 'em', 'in', 'of', 'on', 'the'])

export const normalizeText = (value: string) => value
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/[^a-z0-9\s]/g, ' ')
  .replace(/\s+/g, ' ')
  .trim()

export function getSearchTerms(query: string) {
  const words = normalizeText(query).split(' ')
    .filter((word) => word.length > 1 && !stopWords.has(word))
  const expanded = new Set(words)
  words.forEach((word) => {
    Object.entries(aliases).forEach(([key, values]) => {
      if (key === word || values.some((value) => normalizeText(value) === word)) {
        expanded.add(key)
      }
    })
  })
  return [...expanded]
}

export function matchesQuery(photo: Photo, query: string) {
  if (!query.trim()) return true
  const haystack = normalizeText([
    photo.fileName,
    photo.description,
    photo.location,
    photo.note,
    ...photo.searchTerms,
    ...(photo.filters?.tags ?? []),
    ...Object.values(photo.localized ?? {}).flatMap((copy) => copy ? [copy.description, copy.location, copy.note] : [])
  ].join(' '))
  return getSearchTerms(query).some((term) => haystack.includes(term))
}

export function filterPhotos(photos: Photo[], query: string, filters: SearchFilters) {
  return photos.filter((photo) => {
    if (!matchesQuery(photo, query)) return false
    if (filters.tags?.length && !filters.tags.some((tag) => photo.filters?.tags?.includes(tag))) return false
    if (filters.colors?.length && !filters.colors.some((family) => photo.filters?.colors?.some((color) => color.family === family))) return false
    if (filters.day && photo.dateTaken.toISOString().slice(0, 10) !== filters.day) return false
    return true
  })
}
