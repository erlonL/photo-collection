import { describe, expect, it } from 'vitest'
import { demoPhotos } from './photos'
import { filterPhotos, getSearchTerms, normalizeText } from './search'

describe('semantic demo search', () => {
  it('normalizes accents and expands bilingual sunset language', () => {
    expect(normalizeText('Pôr do Sol')).toBe('por do sol')
    expect(getSearchTerms('pôr do sol')).toContain('sunset')
  })

  it('finds memories from conceptual natural-language clues', () => {
    const results = filterPhotos(demoPhotos, 'quiet street before dark', {})
    expect(results.map((photo) => photo.id)).toEqual(expect.arrayContaining(['3', '5']))
  })

  it('combines semantic text with visual filters', () => {
    const results = filterPhotos(demoPhotos, 'architecture', {
      colors: ['rose'],
      day: '2026-01-22'
    })
    expect(results.map((photo) => photo.id)).toEqual(['2'])
  })

  it('returns the full archive for an empty search', () => {
    expect(filterPhotos(demoPhotos, '', {})).toHaveLength(demoPhotos.length)
  })
})
