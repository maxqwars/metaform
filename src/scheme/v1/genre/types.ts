import type { components } from '@/generated/scheme.v1'
import type { NestedKeyOf } from '@/helpers/nestedKeyOf'
import type { scheme as Image } from '@/scheme/v1/image'

export type GenreApiScheme = components['schemas']['models.anime.genres.v1.genre']

export interface Genre {
  id: number | null
  name: string | null
  image: Image.ImageWithOptimized | null
  totalReleases: number | null
}

export type GenreFieldsPaths = NestedKeyOf<GenreApiScheme>
