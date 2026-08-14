import { demoPhotos } from './photos'
import type { Photo } from '../types/photo'

export interface PhotoRepository {
  list(): Promise<Photo[]>
}

class StaticDemoPhotoRepository implements PhotoRepository {
  async list() {
    // A deterministic pause exposes the loading state without implying a backend call.
    await new Promise((resolve) => window.setTimeout(resolve, 240))
    return demoPhotos
  }
}

export const photoRepository: PhotoRepository = new StaticDemoPhotoRepository()
