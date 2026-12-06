import type { components } from '@/generated/scheme.v1'
import type { scheme as Image } from '@/scheme/v1/image'
import type { NestedKeyOf } from '@/helpers/nestedKeyOf'
import type { scheme as Release } from '@/scheme/v1/release'

export type PromotionApiScheme = components['schemas']['models.media.promotions.v1.promotion']

export interface Promotion {
  id: string | null
  url: string | null
  urlLabel: string | null
  image: Image.ImageWithOptimized | null
  title: string | null
  description: string | null
  isAd: boolean | null
  adErid: string | null
  adOrigin: string | null
  release: Release.Release | null
  hasOverlay: boolean | null
}

export type PromotionFieldsPaths = NestedKeyOf<PromotionApiScheme>
