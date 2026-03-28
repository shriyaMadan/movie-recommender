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

export function discoverMovies(options = {}) {
  const {
    page = 1,
    genres,
    sortBy = 'popularity.desc',
    watchProviders,
    releaseYear,
    voteAverageGte,
    withRuntimeGte,
    withRuntimeLte,
  } = options

  return request('/discover/movie', {
    page,
    sort_by: sortBy,
    vote_count_gte: '150',
    with_genres: genres,
    with_watch_providers: watchProviders,
    watch_region: watchProviders ? 'US' : undefined,
    primary_release_year: releaseYear,
    'vote_average.gte': voteAverageGte,
    with_runtime_gte: withRuntimeGte,
    with_runtime_lte: withRuntimeLte,
  })
}

export function discoverByGenre(genreIds, page = 1) {
  return discoverMovies({
    genres: genreIds,
    sortBy: 'popularity.desc',
    page,
  })
}

export function fetchTrendingMovies(page = 1) {
  return request('/trending/movie/week', { page })
}

export async function fetchMovieDetailsBundle(movieId, region = 'US') {
  const [details, providers] = await Promise.all([
    request(`/movie/${movieId}`, {
      append_to_response: 'videos,credits,recommendations,similar',
    }),
    request(`/movie/${movieId}/watch/providers`),
  ])

  return {
    ...details,
    watchProviders: providers?.results?.[region] ?? null,
  }
}

export async function fetchMovieProviders(movieId, region = 'US') {
  const data = await request(`/movie/${movieId}/watch/providers`)
  return data?.results?.[region] ?? null
}
