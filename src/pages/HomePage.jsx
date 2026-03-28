import { useEffect, useMemo, useState } from 'react'
import FilterBar from '../components/FilterBar'
import MoodButtons from '../components/MoodButtons'
import MovieCard from '../components/MovieCard'
import MovieGrid from '../components/MovieGrid'
import MovieModal from '../components/MovieModal'
import SearchBar from '../components/SearchBar'
import SectionHeader from '../components/SectionHeader'
import StateMessage from '../components/StateMessage'
import { MOOD_OPTIONS } from '../constants/moods'
import useDebounce from '../hooks/useDebounce'
import { discoverByGenre, fetchMovieDetailsBundle, fetchMovieProviders, fetchTrendingMovies, searchMovies } from '../services/tmdb'
import { formatRuntime, formatVoteCount, getPosterUrl, getProviderNames, getReleaseYear, getTrailer, toRating } from '../utils/movie'

const SAVED_KEY = 'cine-luxe-saved'
const RECENT_KEY = 'cine-luxe-recent'
const readStore = (key) => JSON.parse(window.localStorage.getItem(key) || '[]')
const writeStore = (key, value) => window.localStorage.setItem(key, JSON.stringify(value))
const matchYear = (movie, value) => {
  const year = Number(getReleaseYear(movie?.release_date))
  return value === 'all' || (value === '2020s' && year >= 2020) || (value === '2010s' && year >= 2010 && year < 2020) || (value === '2000s' && year >= 2000 && year < 2010) || (value === '1990s' && year >= 1990 && year < 2000)
}
const matchRuntime = (movie, value) => value === 'all' || typeof movie?.runtime !== 'number' || (value === 'short' && movie.runtime < 100) || (value === 'standard' && movie.runtime >= 100 && movie.runtime <= 140) || (value === 'epic' && movie.runtime > 140)

function HomePage() {
  const [query, setQuery] = useState('')
  const [activeMood, setActiveMood] = useState('')
  const [searchList, setSearchList] = useState([])
  const [trending, setTrending] = useState([])
  const [moodList, setMoodList] = useState([])
  const [providerMap, setProviderMap] = useState({})
  const [sortBy, setSortBy] = useState('match')
  const [minRating, setMinRating] = useState('all')
  const [yearFilter, setYearFilter] = useState('all')
  const [runtimeFilter, setRuntimeFilter] = useState('all')
  const [providerFilter, setProviderFilter] = useState('all')
  const [savedOnly, setSavedOnly] = useState(false)
  const [savedMovies, setSavedMovies] = useState(() => readStore(SAVED_KEY))
  const [recentMovies, setRecentMovies] = useState(() => readStore(RECENT_KEY))
  const [selectedMovie, setSelectedMovie] = useState(null)
  const [details, setDetails] = useState(null)
  const [loading, setLoading] = useState(false)
  const [detailsLoading, setDetailsLoading] = useState(false)
  const [error, setError] = useState('')
  const debouncedQuery = useDebounce(query.trim(), 450)

  useEffect(() => writeStore(SAVED_KEY, savedMovies), [savedMovies])
  useEffect(() => writeStore(RECENT_KEY, recentMovies), [recentMovies])

  useEffect(() => {
    fetchTrendingMovies().then((data) => setTrending(data?.results ?? [])).catch((e) => setError(e.message))
  }, [])

  useEffect(() => {
    if (!debouncedQuery) return void setSearchList([])
    setLoading(true)
    searchMovies(debouncedQuery)
      .then((data) => setSearchList(data?.results ?? []))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [debouncedQuery])

  useEffect(() => {
    if (!activeMood) return void setMoodList([])
    const mood = MOOD_OPTIONS.find((item) => item.key === activeMood)
    if (!mood) return
    setLoading(true)
    discoverByGenre(mood.genres)
      .then((data) => setMoodList(data?.results ?? []))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [activeMood])

  useEffect(() => {
    if (!selectedMovie?.id) return void setDetails(null)
    setDetailsLoading(true)
    fetchMovieDetailsBundle(selectedMovie.id)
      .then(setDetails)
      .catch((e) => setError(e.message))
      .finally(() => setDetailsLoading(false))
  }, [selectedMovie])

  const sourceMovies = useMemo(() => {
    if (savedOnly) return savedMovies
    if (debouncedQuery) return searchList
    if (activeMood) return moodList
    return trending
  }, [activeMood, debouncedQuery, moodList, savedMovies, savedOnly, searchList, trending])

  useEffect(() => {
    Promise.allSettled(sourceMovies.slice(0, 12).map(async (movie) => [movie.id, await fetchMovieProviders(movie.id)]))
      .then((results) => setProviderMap((current) => results.reduce((next, result) => {
        if (result.status === 'fulfilled') next[result.value[0]] = result.value[1]
        return next
      }, { ...current })))
  }, [sourceMovies])

  const providerOptions = useMemo(() => [...new Map(sourceMovies.flatMap((movie) => getProviderNames(providerMap[movie.id])).map((item) => [item.provider_id, item])).values()], [providerMap, sourceMovies])
  const movies = useMemo(() => {
    const list = sourceMovies.filter((movie) => (providerFilter === 'all' || getProviderNames(providerMap[movie.id]).some((item) => String(item.provider_id) === providerFilter)) && (minRating === 'all' || (movie.vote_average ?? 0) >= Number(minRating)) && matchYear(movie, yearFilter) && matchRuntime(movie, runtimeFilter))
    if (sortBy === 'rating') list.sort((a, b) => (b.vote_average ?? 0) - (a.vote_average ?? 0))
    if (sortBy === 'newest') list.sort((a, b) => new Date(b.release_date || 0) - new Date(a.release_date || 0))
    if (sortBy === 'oldest') list.sort((a, b) => new Date(a.release_date || 0) - new Date(b.release_date || 0))
    if (sortBy === 'title') list.sort((a, b) => (a.title || '').localeCompare(b.title || ''))
    if (sortBy === 'popularity') list.sort((a, b) => (b.popularity ?? 0) - (a.popularity ?? 0))
    return list
  }, [minRating, providerFilter, providerMap, runtimeFilter, sortBy, sourceMovies, yearFilter])

  const openMovie = (movie) => {
    setSelectedMovie(movie)
    setRecentMovies((current) => [movie, ...current.filter((item) => item.id !== movie.id)].slice(0, 5))
  }

  const toggleSave = (movie) => {
    setSavedMovies((current) => current.some((item) => item.id === movie.id) ? current.filter((item) => item.id !== movie.id) : [movie, ...current].slice(0, 20))
  }

  const movieDetails = details ?? selectedMovie
  const trailer = getTrailer(movieDetails?.videos)
  const detailProviders = getProviderNames(movieDetails?.watchProviders).slice(0, 8)

  return (
    <main className="mx-auto min-h-screen max-w-[1450px] px-4 py-6 sm:px-6 lg:px-8">
      <section className="space-y-6 rounded-[40px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(2,6,23,0.84))] p-6 shadow-[0_40px_120px_rgba(2,6,23,0.45)] backdrop-blur md:p-10">
        <SectionHeader title="Simple, stylish movie discovery with streaming-aware search." subtitle="Search instantly, browse by mood, sort results cleanly, and open any title to see where it is available across major apps and storefronts." />
        <SearchBar query={query} onQueryChange={setQuery} onSubmit={(e) => e.preventDefault()} onClear={() => setQuery('')} isLoading={loading} />
        <MoodButtons moods={MOOD_OPTIONS} activeMood={activeMood} onSelectMood={setActiveMood} />
        <FilterBar sortBy={sortBy} onSortByChange={setSortBy} minRating={minRating} onMinRatingChange={setMinRating} yearFilter={yearFilter} onYearFilterChange={setYearFilter} runtimeFilter={runtimeFilter} onRuntimeFilterChange={setRuntimeFilter} providerFilter={providerFilter} onProviderFilterChange={setProviderFilter} providerOptions={providerOptions} savedOnly={savedOnly} onSavedOnlyChange={setSavedOnly} />
        <div className="grid gap-4 sm:grid-cols-3">
          <StateMessage title="Results" message={`${movies.length} titles in the current lane`} />
          <StateMessage title="Saved" message={`${savedMovies.length} movies in your watchlist`} />
          <StateMessage title="Recent" message={`${recentMovies.length} recently opened titles`} />
        </div>
      </section>

      <section className="mt-8 space-y-5">
        {error && <StateMessage title="TMDb error" message={error} />}
        {!error && !loading && movies.length === 0 && <StateMessage title="No matches" message="Try a new search, another mood, or a different provider filter." />}
        {movies.length > 0 && (
          <MovieGrid>
            {movies.map((movie, index) => (
              <MovieCard key={movie.id} movie={movie} providers={providerMap[movie.id]} onSelectMovie={openMovie} onToggleSave={toggleSave} isSaved={savedMovies.some((item) => item.id === movie.id)} accentLabel={index === 0 ? 'Top Pick' : ''} />
            ))}
          </MovieGrid>
        )}
      </section>

      {(savedMovies.length > 0 || recentMovies.length > 0) && (
        <section className="mt-8 grid gap-6 lg:grid-cols-2">
          {savedMovies.length > 0 && <StateMessage title="Saved Titles" message={savedMovies.slice(0, 4).map((movie) => movie.title).join(', ')} />}
          {recentMovies.length > 0 && <StateMessage title="Recent Titles" message={recentMovies.slice(0, 4).map((movie) => movie.title).join(', ')} />}
        </section>
      )}

      <MovieModal isOpen={Boolean(selectedMovie)} onClose={() => setSelectedMovie(null)}>
        {detailsLoading && <StateMessage title="Loading details" message="Fetching cast, trailer, recommendations, and streaming providers." />}
        {!detailsLoading && movieDetails && (
          <div className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
              <div className="overflow-hidden rounded-[28px] border border-white/10 bg-slate-900/80">
                {movieDetails.poster_path ? <img src={getPosterUrl(movieDetails.poster_path)} alt={movieDetails.title} className="h-full w-full object-cover" /> : <div className="flex min-h-80 items-center justify-center text-sm text-slate-500">Poster not available</div>}
              </div>
              <div className="space-y-4">
                <h3 className="text-4xl font-semibold tracking-[-0.05em] text-slate-50">{movieDetails.title}</h3>
                <p className="text-sm leading-7 text-slate-300">{movieDetails.overview || 'No overview available for this movie.'}</p>
                <div className="flex flex-wrap gap-3 text-sm text-slate-200">
                  <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">{getReleaseYear(movieDetails.release_date)}</span>
                  <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">{toRating(movieDetails.vote_average)} rating</span>
                  <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">{formatRuntime(movieDetails.runtime)}</span>
                  <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">{formatVoteCount(movieDetails.vote_count)} votes</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {detailProviders.length > 0 ? detailProviders.map((item) => <span key={item.provider_id} className="rounded-full border border-white/10 bg-slate-950/45 px-4 py-2 text-sm text-slate-100">{item.provider_name}</span>) : <span className="text-sm text-slate-400">No US provider data available.</span>}
                </div>
                <div className="flex flex-wrap gap-3">
                  {trailer && <a href={`https://www.youtube.com/watch?v=${trailer.key}`} target="_blank" rel="noreferrer" className="rounded-full bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-950">Watch trailer</a>}
                  {movieDetails.watchProviders?.link && <a href={movieDetails.watchProviders.link} target="_blank" rel="noreferrer" className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-100">Open streaming options</a>}
                </div>
              </div>
            </div>
            {(movieDetails.credits?.cast ?? []).length > 0 && <StateMessage title="Top Cast" message={movieDetails.credits.cast.slice(0, 5).map((person) => `${person.name} as ${person.character}`).join(', ')} />}
          </div>
        )}
      </MovieModal>
    </main>
  )
}

export default HomePage
