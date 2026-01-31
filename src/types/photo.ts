export interface Photo {
  id: string
  fileName: string
  fileUrl: string
  thumbUrl: string
  dateTaken: Date
  description: string
  filters?: {
    tags?: string[]
    colors?: Array<{
      label: string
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