const SORT_OPTIONS = [
  { value: 'match', label: 'Best Match' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'title', label: 'Title A-Z' },
  { value: 'popularity', label: 'Most Popular' },
]

const RATING_OPTIONS = [
  { value: 'all', label: 'Any Rating' },
  { value: '7', label: '7.0+' },
  { value: '8', label: '8.0+' },
  { value: '8.5', label: '8.5+' },
]

const YEAR_OPTIONS = [
  { value: 'all', label: 'Any Year' },
  { value: '2020s', label: '2020s' },
  { value: '2010s', label: '2010s' },
  { value: '2000s', label: '2000s' },
  { value: '1990s', label: '1990s' },
]

const RUNTIME_OPTIONS = [
  { value: 'all', label: 'Any Runtime' },
  { value: 'short', label: 'Under 100m' },
  { value: 'standard', label: '100m-140m' },
  { value: 'epic', label: '140m+' },
]

function FilterSelect({ label, value, onChange, options }) {
  return (
    <label className="flex min-w-[150px] flex-col gap-2">
      <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-white/20"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}

function FilterBar({
  sortBy,
  onSortByChange,
  minRating,
  onMinRatingChange,
  yearFilter,
  onYearFilterChange,
  runtimeFilter,
  onRuntimeFilterChange,
  providerFilter,
  onProviderFilterChange,
  providerOptions,
  savedOnly,
  onSavedOnlyChange,
}) {
  const providerChoices = [
    { value: 'all', label: 'Any Service' },
    ...providerOptions.map((provider) => ({
      value: String(provider.provider_id),
      label: provider.provider_name,
    })),
  ]

  return (
    <section className="rounded-[30px] border border-white/10 bg-white/6 p-5 backdrop-blur">
      <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
        <div className="grid flex-1 gap-4 md:grid-cols-2 xl:grid-cols-5">
          <FilterSelect label="Sort" value={sortBy} onChange={onSortByChange} options={SORT_OPTIONS} />
          <FilterSelect label="Rating" value={minRating} onChange={onMinRatingChange} options={RATING_OPTIONS} />
          <FilterSelect label="Release" value={yearFilter} onChange={onYearFilterChange} options={YEAR_OPTIONS} />
          <FilterSelect label="Runtime" value={runtimeFilter} onChange={onRuntimeFilterChange} options={RUNTIME_OPTIONS} />
          <FilterSelect
            label="Streaming"
            value={providerFilter}
            onChange={onProviderFilterChange}
            options={providerChoices}
          />
        </div>

        <button
          type="button"
          onClick={() => onSavedOnlyChange(!savedOnly)}
          className={`rounded-full border px-5 py-3 text-sm font-semibold uppercase tracking-[0.2em] transition ${
            savedOnly
              ? 'border-slate-50 bg-slate-50 text-slate-950'
              : 'border-white/10 bg-white/5 text-slate-200 hover:border-white/20'
          }`}
        >
          {savedOnly ? 'Saved Only On' : 'Saved Only Off'}
        </button>
      </div>
    </section>
  )
}

export default FilterBar
