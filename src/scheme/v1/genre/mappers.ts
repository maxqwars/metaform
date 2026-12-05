import type { GenreApiScheme, Genre } from './types'
import { Image } from '@/scheme/v1'

export function toGenre(dto: GenreApiScheme): Genre {
  return {
    id: dto.id ?? null,
    name: dto.name ?? null,
    image: dto.image !== undefined ? Image.mappers.toImageWithOptimized(dto.image) : null,
    totalReleases: dto.total_releases ?? null,
  }
}
