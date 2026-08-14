export interface Photo {
  id: string
  fileName: string
  imgUrl: string
  thumbUrl: string
  dateTaken: Date
  description: string
  location: string
  camera: string
  note: string
  searchTerms: string[]
  localized?: Partial<Record<'en' | 'pt-BR', {
    description: string
    location: string
    note: string
  }>>
  filters?: {
    tags?: string[]
    colors?: Array<{
      label: string
      hex: string
      family: string
    }>
  }
  cameraProperties?: any
}

export interface SearchFilters {
  tags?: string[]
  colors?: string[]
  day?: string
}

export interface PhotoColor {
  label: string
  hex: string
  family: string
}
