function SearchBar({ query, onQueryChange, onSubmit, onClear, isLoading = false }) {
  return (
    <form
      onSubmit={onSubmit}
      className="flex flex-col gap-3 rounded-[28px] border border-white/12 bg-white/7 p-3 shadow-[0_30px_80px_rgba(15,23,42,0.28)] backdrop-blur xl:flex-row"
    >
      <div className="flex-1">
        <label
          htmlFor="movie-query"
          className="mb-2 block px-2 text-xs font-semibold uppercase tracking-[0.28em] text-slate-400"
        >
          Search
        </label>
        <input
          id="movie-query"
          type="text"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Search by title, franchise, or classic favorite"
          className="w-full rounded-2xl border border-white/10 bg-slate-950/65 px-5 py-4 text-base text-slate-50 placeholder:text-slate-500 focus:border-slate-300 focus:outline-none focus:ring-2 focus:ring-white/20"
        />
      </div>

      <div className="flex gap-3 xl:self-end">
        <button
          type="submit"
          disabled={isLoading}
          className="flex-1 rounded-2xl bg-slate-50 px-6 py-4 text-sm font-semibold text-slate-950 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isLoading ? 'Searching' : 'Search'}
        </button>
        <button
          type="button"
          onClick={onClear}
          className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm font-semibold text-slate-200 transition hover:border-white/20 hover:bg-white/10"
        >
          Clear
        </button>
      </div>
    </form>
  )
}

export default SearchBar
