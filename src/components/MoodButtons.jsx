function MoodButtons({ moods, activeMood, onSelectMood }) {
  return (
    <div className="flex flex-wrap gap-3">
      <button
        type="button"
        onClick={() => onSelectMood('')}
        className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] transition sm:text-sm ${
          !activeMood
            ? 'border-slate-100 bg-slate-100 text-slate-950'
            : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/20 hover:text-white'
        }`}
      >
        All moods
      </button>

      {moods.map((mood) => {
        const isActive = activeMood === mood.key

        return (
          <button
            key={mood.key}
            type="button"
            onClick={() => onSelectMood(mood.key)}
            className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] transition sm:text-sm ${
              isActive
                ? 'border-slate-100 bg-slate-100 text-slate-950'
                : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/20 hover:text-white'
            }`}
          >
            {mood.label}
          </button>
        )
      })}
    </div>
  )
}

export default MoodButtons
