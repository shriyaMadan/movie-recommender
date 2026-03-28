function MoodButtons({ moods, activeMood, onSelectMood }) {
  return (
    <div className="flex flex-wrap gap-2">
      {moods.map((mood) => {
        const isActive = activeMood === mood.key

        return (
          <button
            key={mood.key}
            type="button"
            onClick={() => onSelectMood(mood.key)}
            className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-wide transition sm:text-sm ${
              isActive
                ? 'border-brand-400 bg-brand-500/20 text-brand-400'
                : 'border-slate-600 bg-slate-800/80 text-slate-300 hover:border-slate-400 hover:text-white'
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
