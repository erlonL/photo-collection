export interface Photo {
  id: string
  fileName: string
  fileUrl: string
  dateTaken: Date
  description: string
  filters?: {
    tags?: string[]
    colors?: Array<{
      name: string
      hex: string
    }>
  }
  cameraProperties?: any
}

export interface SearchFilters {
  tags?: string[]
  colors?: string[]
  dateFrom?: Date
  dateTo?: Date
}