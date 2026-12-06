import type { components } from '@/generated/scheme.v1'
import type { NestedKeyOf } from '@/helpers/nestedKeyOf'
import type { scheme as Image } from '@/scheme/v1/image'
import type { scheme as Genre } from '@/scheme/v1/genre'

export type ReleaseApiScheme = components['schemas']['models.anime.releases.v1.release'] & { genres?: readonly components['schemas']['models.anime.genres.v1.genre'][] }
export type ReleaseTypeApiScheme = components['schemas']['models.anime.releases.v1.release.type']
export type ReleaseTypeValueApiScheme = components['schemas']['enums.anime.releases.release.type']
export type ReleaseNameApiScheme = components['schemas']['models.anime.releases.v1.release.name']
export type ReleaseSeasonApiScheme = components['schemas']['models.anime.releases.v1.release.season']
export type ReleaseAgeRatingApiScheme = components['schemas']['models.anime.releases.v1.release.ageRating']
export type ReleasePublishDayApiScheme = components['schemas']['models.anime.releases.v1.release.publishDay']
export type ReleaseSeasonValueApiScheme = components['schemas']['enums.anime.releases.release.season']

export interface Release {
  id: number | null
  type: ReleaseType | null
  year: number | null
  bname: ReleaseName | null
  alias: string | null
  season: ReleaseSeason | null
  poster: Image.ImageWithOptimized | null
  freshAt: Date | null
  createdAt: Date | null
  updatedAt: Date | null
  isOngoing: boolean | null
  ageRating: ReleaseAgeRating | null
  publishDay: ReleasePublishDay | null
  description: string | null
  notification: boolean | null
  episodesTotal: number | null
  externalPlayer: string | null
  isInProduction: boolean | null
  isBlockedByGeo: boolean | null
  isBlockedByCopyrights: boolean | null
  addedInUsersFavories: boolean | null
  averageDurationOfEpisodes: number | null
  addedInPlannedCollection: number | null
  addedUnWatchedCollection: number | null
  addedInWathingCollection: number | null
  addedInPostponedCollection: number | null
  addedInAbandonedCollection: number | null
  genres: Genre.Genre[] | null
}

export type ReleaseTypeValueType = components['schemas']['enums.anime.releases.release.type']

export type ReleaseSeasonValueType = components['schemas']['enums.anime.releases.release.season']

export type ReleaseAgeRatingValueType = components['schemas']['enums.anime.releases.release.ageRating']

export type ReleasePublishDayValueType = components['schemas']['enums.anime.releases.release.publishDay']

export interface ReleaseType {
  value: ReleaseTypeValueType | null
  description: string | null
}

export interface ReleaseName {
  main: string | null
  english: string | null
  alternative: string | null
}

export interface ReleaseSeason {
  value: ReleaseSeasonValueType | null
  description: string | null
}

export interface ReleaseAgeRating {
  value: ReleaseAgeRatingValueType | null
  label: string | null
  isAdult: boolean | null
  description: string | null
}

export interface ReleasePublishDay {
  value: ReleasePublishDayValueType | null
  description: string | null
}

export type ReleaseFieldsPaths = NestedKeyOf<ReleaseApiScheme>
export type ReleaseTypeFieldsPaths = NestedKeyOf<ReleaseTypeApiScheme>
export type ReleaseNameFieldsPaths = NestedKeyOf<ReleaseNameApiScheme>
export type ReleaseSeasonFieldsPaths = NestedKeyOf<ReleaseSeasonApiScheme>
export type ReleaseAgeRatingFieldsPaths = NestedKeyOf<ReleaseAgeRatingApiScheme>
export type ReleasePublishDayFieldsPaths = NestedKeyOf<ReleasePublishDayApiScheme>
