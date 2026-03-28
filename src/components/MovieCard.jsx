import { getPosterUrl, getReleaseYear, toRating } from '../utils/movie'

function MovieCard({ movie, onSelectMovie }) {
  const posterUrl = getPosterUrl(movie?.poster_path)

  return (
    <article
      onClick={() => onSelectMovie?.(movie)}
      className="group cursor-pointer overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-900/70 transition hover:-translate-y-1 hover:border-slate-500 hover:shadow-glow"
    >
      <div className="aspect-[2/3] w-full overflow-hidden bg-slate-800">
        {posterUrl ? (
          <img
            src={posterUrl}
            alt={movie?.title ?? 'Movie poster'}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full items-center justify-center px-4 text-center text-xs text-slate-500">
            Poster not available
          </div>
        )}
      </div>

      <div className="space-y-1 p-3">
        <h3 className="line-clamp-1 text-sm font-semibold text-slate-100 sm:text-base">
          {movie?.title ?? 'Untitled'}
        </h3>
        <div className="flex items-center justify-between text-xs text-slate-400 sm:text-sm">
          <span>⭐ {toRating(movie?.vote_average)}</span>
          <span>{getReleaseYear(movie?.release_date)}</span>
        </div>
      </div>
    </article>
  )
}

export default MovieCard
