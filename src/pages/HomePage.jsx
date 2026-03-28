import { useEffect, useState } from 'react'
import MoodButtons from '../components/MoodButtons'
import MovieCard from '../components/MovieCard'
import MovieGrid from '../components/MovieGrid'
import MovieModal from '../components/MovieModal'
import SearchBar from '../components/SearchBar'
import SectionHeader from '../components/SectionHeader'
import StateMessage from '../components/StateMessage'
import { MOOD_OPTIONS } from '../constants/moods'
import useDebounce from '../hooks/useDebounce'
import { discoverByGenre, fetchMovieDetails, searchMovies } from '../services/tmdb'
import { formatRuntime, getPosterUrl, getReleaseYear, toRating } from '../utils/movie'

function HomePage() {
  const [query, setQuery] = useState('')
  const [activeMood, setActiveMood] = useState('')
  const [movies, setMovies] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [selectedMovie, setSelectedMovie] = useState(null)
  const [movieDetails, setMovieDetails] = useState(null)
  const [isDetailsLoading, setIsDetailsLoading] = useState(false)
  const [detailsError, setDetailsError] = useState('')
  const [moodMovies, setMoodMovies] = useState([])
  const [isMoodLoading, setIsMoodLoading] = useState(false)
  const [moodError, setMoodError] = useState('')

  const debouncedQuery = useDebounce(query.trim(), 500)

  useEffect(() => {
    if (!debouncedQuery) {
      setMovies([])
      setError('')
      setIsLoading(false)
      return
    }

    let cancelled = false

    async function runSearch() {
      try {
        setIsLoading(true)
        setError('')

        const data = await searchMovies(debouncedQuery)

        if (!cancelled) {
          setMovies(data?.results ?? [])
        }
      } catch (requestError) {
        if (!cancelled) {
          setError(requestError.message || 'Failed to search movies.')
          setMovies([])
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false)
        }
      }
    }

    runSearch()

    return () => {
      cancelled = true
    }
  }, [debouncedQuery])

  useEffect(() => {
    if (!selectedMovie?.id) {
      setMovieDetails(null)
      setIsDetailsLoading(false)
      setDetailsError('')
      return
    }

    let cancelled = false

    async function runDetailsFetch() {
      try {
        setIsDetailsLoading(true)
        setDetailsError('')

        const data = await fetchMovieDetails(selectedMovie.id)

        if (!cancelled) {
          setMovieDetails(data)
        }
      } catch (requestError) {
        if (!cancelled) {
          setDetailsError(requestError.message || 'Failed to fetch movie details.')
          setMovieDetails(null)
        }
      } finally {
        if (!cancelled) {
          setIsDetailsLoading(false)
        }
      }
    }

    runDetailsFetch()

    return () => {
      cancelled = true
    }
  }, [selectedMovie])

  useEffect(() => {
    if (!activeMood) {
      setMoodMovies([])
      setMoodError('')
      setIsMoodLoading(false)
      return
    }

    const selectedMoodConfig = MOOD_OPTIONS.find((mood) => mood.key === activeMood)

    if (!selectedMoodConfig) {
      setMoodMovies([])
      setMoodError('')
      setIsMoodLoading(false)
      return
    }

    let cancelled = false

    async function runMoodDiscover() {
      try {
        setIsMoodLoading(true)
        setMoodError('')

        const data = await discoverByGenre(selectedMoodConfig.genres)

        if (!cancelled) {
          setMoodMovies(data?.results ?? [])
        }
      } catch (requestError) {
        if (!cancelled) {
          setMoodError(requestError.message || 'Failed to load mood picks.')
          setMoodMovies([])
        }
      } finally {
        if (!cancelled) {
          setIsMoodLoading(false)
        }
      }
    }

    runMoodDiscover()

    return () => {
      cancelled = true
    }
  }, [activeMood])

  const handleSearchSubmit = (event) => {
    event.preventDefault()

    const trimmed = query.trim()
    if (trimmed !== query) {
      setQuery(trimmed)
    }
  }

  const handleSelectMovie = (movie) => {
    setSelectedMovie(movie)
  }

  const handleCloseModal = () => {
    setSelectedMovie(null)
  }

  const details = movieDetails ?? selectedMovie
  const detailsPosterUrl = getPosterUrl(details?.poster_path)
  const activeMoodConfig = MOOD_OPTIONS.find((mood) => mood.key === activeMood)
  const showSearchGrid = !isLoading && movies.length > 0

  return (
    <main className="mx-auto min-h-screen w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-10">
      <section className="rounded-3xl border border-slate-700/70 bg-slate-900/70 p-6 shadow-2xl backdrop-blur md:p-8">
        <SectionHeader
          title="CineMood Recommender"
          subtitle="Find films instantly, browse consistent Netflix-style cards, and open rich movie details in one click."
        />

        <div className="mt-6 space-y-5">
          <SearchBar
            query={query}
            onQueryChange={setQuery}
            onSubmit={handleSearchSubmit}
            isLoading={isLoading}
          />

          <MoodButtons
            moods={MOOD_OPTIONS}
            activeMood={activeMood}
            onSelectMood={setActiveMood}
          />

          {!debouncedQuery && (
            <StateMessage
              title="Search movies to get started"
              message="Type a title like Interstellar, Inception, or Titanic. Click any card to view detailed info in a modal."
            />
          )}

          {error && (
            <StateMessage
              title="Search failed"
              message={error}
            />
          )}

          {!isLoading && debouncedQuery && !error && movies.length === 0 && (
            <StateMessage
              title="No results found"
              message={`No movies matched “${debouncedQuery}”. Try another title.`}
            />
          )}

          {isLoading && (
            <StateMessage
              title="Searching TMDb"
              message="Finding matching movies..."
            />
          )}

          {showSearchGrid && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-slate-100">Search Results</h3>
                <p className="text-xs text-slate-400 sm:text-sm">
                  {movies.length} movie{movies.length === 1 ? '' : 's'} found
                </p>
              </div>

              <MovieGrid>
                {movies.map((movie) => (
                  <MovieCard
                    key={movie.id}
                    movie={movie}
                    onSelectMovie={handleSelectMovie}
                  />
                ))}
              </MovieGrid>
            </div>
          )}

          {activeMoodConfig && (
            <div className="space-y-4 border-t border-slate-700/70 pt-4">
              <div className="flex flex-col gap-1">
                <h3 className="text-lg font-semibold text-slate-100">
                  {activeMoodConfig.label} Picks
                </h3>
                <p className="text-sm text-slate-400">{activeMoodConfig.description}</p>
              </div>

              {isMoodLoading && (
                <StateMessage
                  title="Loading mood-based recommendations"
                  message="Fetching curated picks from TMDb discover..."
                />
              )}

              {!isMoodLoading && moodError && (
                <StateMessage
                  title="Could not load mood picks"
                  message={moodError}
                />
              )}

              {!isMoodLoading && !moodError && moodMovies.length === 0 && (
                <StateMessage
                  title="No mood picks right now"
                  message="Try another mood button to explore different recommendations."
                />
              )}

              {!isMoodLoading && !moodError && moodMovies.length > 0 && (
                <MovieGrid>
                  {moodMovies.slice(0, 10).map((movie) => (
                    <MovieCard
                      key={`mood-${movie.id}`}
                      movie={movie}
                      onSelectMovie={handleSelectMovie}
                    />
                  ))}
                </MovieGrid>
              )}
            </div>
          )}
        </div>
      </section>

      <MovieModal isOpen={Boolean(selectedMovie)} onClose={handleCloseModal}>
        {isDetailsLoading && (
          <StateMessage
            title="Loading details"
            message="Fetching full movie details from TMDb..."
          />
        )}

        {!isDetailsLoading && detailsError && (
          <StateMessage
            title="Could not load details"
            message={detailsError}
          />
        )}

        {!isDetailsLoading && !detailsError && details && (
          <div className="grid gap-6 md:grid-cols-[240px_1fr]">
            <div className="overflow-hidden rounded-xl border border-slate-700 bg-slate-800/80">
              {detailsPosterUrl ? (
                <img
                  src={detailsPosterUrl}
                  alt={details.title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex min-h-64 items-center justify-center p-4 text-center text-sm text-slate-500">
                  Poster not available
                </div>
              )}
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-2xl font-bold text-slate-100">{details.title}</h3>
                <p className="mt-1 text-sm text-slate-400">
                  {getReleaseYear(details.release_date)} • ⭐ {toRating(details.vote_average)} •{' '}
                  {formatRuntime(details.runtime)}
                </p>
              </div>

              {Array.isArray(details.genres) && details.genres.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {details.genres.map((genre) => (
                    <span
                      key={genre.id}
                      className="rounded-full border border-slate-600 bg-slate-800 px-3 py-1 text-xs text-slate-300"
                    >
                      {genre.name}
                    </span>
                  ))}
                </div>
              )}

              <p className="text-sm leading-relaxed text-slate-300">
                {details.overview || 'No overview available for this movie.'}
              </p>
            </div>
          </div>
        )}
      </MovieModal>
    </main>
  )
}

export default HomePage
