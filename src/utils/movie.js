const POSTER_BASE_URL = 'https://image.tmdb.org/t/p/w500'

export function getPosterUrl(path) {
  return path ? `${POSTER_BASE_URL}${path}` : ''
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
