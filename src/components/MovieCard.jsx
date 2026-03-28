import { getPosterUrl, getProviderNames, getReleaseYear, toRating, truncateText } from '../utils/movie'

function MovieCard({ movie, onSelectMovie, providers, isSaved = false, onToggleSave, accentLabel }) {
  const posterUrl = getPosterUrl(movie?.poster_path)
  const providerNames = getProviderNames(providers).slice(0, 3)

  return (
    <article
      onClick={() => onSelectMovie?.(movie)}
      className="group cursor-pointer overflow-hidden rounded-[30px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(15,23,42,0.88))] transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_26px_60px_rgba(15,23,42,0.4)]"
    >
      <div className="relative aspect-[5/4] w-full overflow-hidden bg-slate-900">
        {posterUrl ? (
          <img
            src={posterUrl}
            alt={movie?.title ?? 'Movie poster'}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full items-center justify-center px-4 text-center text-xs text-slate-500">
            Poster not available
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/10 to-transparent" />

        <div className="absolute left-4 right-4 top-4 flex items-start justify-between gap-3">
          {accentLabel ? (
            <span className="rounded-full border border-white/10 bg-slate-950/65 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-200 backdrop-blur">
              {accentLabel}
            </span>
          ) : (
            <span />
          )}

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              onToggleSave?.(movie)
            }}
            className={`rounded-full border px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] backdrop-blur transition ${
              isSaved
                ? 'border-slate-50 bg-slate-50 text-slate-950'
                : 'border-white/15 bg-slate-950/60 text-slate-100 hover:border-white/25'
            }`}
          >
            {isSaved ? 'Saved' : 'Save'}
          </button>
        </div>
      </div>

      <div className="space-y-4 p-5">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-3 text-xs uppercase tracking-[0.2em] text-slate-400">
            <span>{getReleaseYear(movie?.release_date)}</span>
            <span>{toRating(movie?.vote_average)} rating</span>
          </div>

          <h3 className="text-xl font-semibold tracking-[-0.03em] text-slate-50">{movie?.title ?? 'Untitled'}</h3>
          <p className="min-h-[48px] text-sm leading-6 text-slate-400">
            {truncateText(movie?.overview || 'No overview available for this title.', 120)}
          </p>
        </div>

        {providerNames.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {providerNames.map((provider) => (
              <span
                key={`${movie?.id}-${provider.provider_id}`}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200"
              >
                {provider.provider_name}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between text-sm text-slate-300">
          <span className="font-medium text-slate-100">Open details</span>
          <span className="text-slate-400">View more</span>
        </div>
      </div>
    </article>
  )
}

export default MovieCard
