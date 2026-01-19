export interface Photo {
  id: string
  url: string
  thumbnailUrl: string
  title: string
  author?: string
  tags?: string[]
  createdAt?: Date
}

export interface SearchFilters {
  tags?: string[]
  author?: string
  dateFrom?: Date
  dateTo?: Date
}