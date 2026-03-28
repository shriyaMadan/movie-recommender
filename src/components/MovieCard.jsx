import { getPosterUrl, getReleaseYear, toRating } from '../utils/movie'

function MovieCard({ movie, onSelectMovie }) {
  const posterUrl = getPosterUrl(movie?.poster_path)

  return (
    <article
      onClick={() => onSelectMovie?.(movie)}
      className="group relative cursor-pointer overflow-hidden rounded-xl border border-slate-700/70 bg-slate-900/80 transition duration-300 hover:-translate-y-1 hover:border-slate-500 hover:shadow-glow"
    >
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-slate-800">
        {posterUrl ? (
          <img
            src={posterUrl}
            alt={movie?.title ?? 'Movie poster'}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full items-center justify-center px-4 text-center text-xs text-slate-500">
            Poster not available
          </div>
        )}

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/95 via-slate-900/40 to-transparent" />

        <div className="absolute bottom-2 right-2 rounded-md bg-slate-950/85 px-2 py-1 text-[11px] font-semibold text-slate-100 backdrop-blur-sm">
          ⭐ {toRating(movie?.vote_average)}
        </div>
      </div>

      <div className="space-y-1 p-3">
        <h3 className="truncate text-sm font-semibold text-slate-100">
          {movie?.title ?? 'Untitled'}
        </h3>
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>{getReleaseYear(movie?.release_date)}</span>
          <span className="rounded bg-slate-800/80 px-2 py-0.5 text-[10px] uppercase tracking-wide text-slate-300">
            Movie
          </span>
        </div>
      </div>
    </article>
  )
}

export default MovieCard
