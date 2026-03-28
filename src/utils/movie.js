const POSTER_BASE_URL = 'https://image.tmdb.org/t/p/w500'
const BACKDROP_BASE_URL = 'https://image.tmdb.org/t/p/w1280'

export function getPosterUrl(path) {
  return path ? `${POSTER_BASE_URL}${path}` : ''
}

export function getBackdropUrl(path) {
  return path ? `${BACKDROP_BASE_URL}${path}` : ''
}

export function getReleaseYear(releaseDate) {
  if (!releaseDate) return 'N/A'

  const year = new Date(releaseDate).getFullYear()
  return Number.isNaN(year) ? 'N/A' : year
}

export function toRating(value) {
  if (typeof value !== 'number') return 'N/A'
  return value.toFixed(1)
}

export function formatRuntime(minutes) {
  if (!minutes || typeof minutes !== 'number') return 'N/A'

  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60

  if (!hours) return `${mins}m`
  return `${hours}h ${mins}m`
}

export function formatVoteCount(value) {
  if (typeof value !== 'number' || Number.isNaN(value)) return 'N/A'
  return new Intl.NumberFormat('en-US', { notation: 'compact' }).format(value)
}

export function getTrailer(videos) {
  const results = videos?.results ?? []

  return (
    results.find((video) => video.site === 'YouTube' && video.type === 'Trailer' && video.official) ||
    results.find((video) => video.site === 'YouTube' && video.type === 'Trailer') ||
    null
  )
}

export function getProviderNames(providerData) {
  const providers = [
    ...(providerData?.flatrate ?? []),
    ...(providerData?.rent ?? []),
    ...(providerData?.buy ?? []),
    ...(providerData?.ads ?? []),
  ]

  return [...new Map(providers.map((provider) => [provider.provider_id, provider])).values()]
}

export function truncateText(value, maxLength = 140) {
  if (!value) return ''
  if (value.length <= maxLength) return value
  return `${value.slice(0, maxLength).trim()}...`
}
