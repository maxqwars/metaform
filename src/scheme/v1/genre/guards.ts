import type { GenreApiScheme } from './types'
import { isPlainObject, isOptionalDecimalNumber, isOptionalString, isNullableOptional, isOptional } from '@/helpers/type-guards'
import { Image } from '@/scheme/v1'

export function isGenreApiScheme(value: unknown): value is GenreApiScheme {
  if (!isPlainObject(value)) return false
  return (
    isOptionalDecimalNumber(value.id) &&
    isOptionalString(value.name) &&
    Image.guards.isNullableOptionalImageWithOptimizedApiScheme(value.image) &&
    isOptionalDecimalNumber(value.total_releases)
  )
}

export const isOptionalGenreApiScheme = isOptional(isGenreApiScheme)
export const isNullableOptionalGenreApiScheme = isNullableOptional(isGenreApiScheme)
