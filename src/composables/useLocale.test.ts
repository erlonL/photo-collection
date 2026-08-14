import { describe, expect, it } from 'vitest'
import type { Photo } from '../types/photo'
import { localizePhoto, resolvePreferredLocale } from './useLocale'

const photo: Photo = {
  id: 'memory',
  fileName: 'memory.jpg',
  imgUrl: '/memory.jpg',
  thumbUrl: '/memory-thumb.jpg',
  dateTaken: new Date('2026-01-21T17:51:11'),
  description: 'Pink sky',
  location: 'João Pessoa',
  camera: 'Kodak Charmera',
  note: 'A remembered evening.',
  searchTerms: ['sky'],
  localized: {
    'pt-BR': {
      description: 'Céu rosa',
      location: 'João Pessoa',
      note: 'Uma tarde lembrada.'
    }
  }
}

describe('locale preference', () => {
  it('prioritizes a saved choice over browser languages', () => {
    expect(resolvePreferredLocale('en', ['pt-BR'])).toBe('en')
    expect(resolvePreferredLocale('pt-BR', ['en-US'])).toBe('pt-BR')
  })

  it('uses Portuguese for any Portuguese browser locale', () => {
    expect(resolvePreferredLocale(null, ['es-AR', 'pt-PT'])).toBe('pt-BR')
  })

  it('falls back to English for unsupported browser locales', () => {
    expect(resolvePreferredLocale(null, ['fr-FR'])).toBe('en')
  })
})

describe('localized photo content', () => {
  it('uses translated memory copy without mutating the fixture', () => {
    const localized = localizePhoto(photo, 'pt-BR')
    expect(localized.description).toBe('Céu rosa')
    expect(photo.description).toBe('Pink sky')
  })

  it('keeps the original copy when no localized version exists', () => {
    expect(localizePhoto(photo, 'en')).toBe(photo)
  })
})
