const TMDB_BASE_URL = 'https://api.themoviedb.org/3'
const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY

const defaultParams = {
  language: 'en-US',
  include_adult: 'false',
}

function buildUrl(path, query = {}) {
  const params = new URLSearchParams({
    api_key: TMDB_API_KEY ?? '',
    ...defaultParams,
    ...query,
  })

  return `${TMDB_BASE_URL}${path}?${params.toString()}`
}

async function request(path, query = {}) {
  if (!TMDB_API_KEY) {
    throw new Error('Missing TMDb API key. Add VITE_TMDB_API_KEY to your .env file.')
  }

  const response = await fetch(buildUrl(path, query))

  if (!response.ok) {
    throw new Error(`TMDb request failed with status ${response.status}`)
  }

  return response.json()
}

export function searchMovies(query, page = 1) {
  return request('/search/movie', { query, page })
}

export function fetchMovieDetails(movieId) {
  return request(`/movie/${movieId}`)
}

export function discoverByGenre(genreIds, page = 1) {
  return request('/discover/movie', {
    with_genres: genreIds,
    sort_by: 'popularity.desc',
    vote_count_gte: '200',
    page,
  })
}
