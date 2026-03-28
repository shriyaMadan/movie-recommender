function SectionHeader({ title, subtitle }) {
  return (
    <header className="space-y-2 text-center sm:text-left">
      <p className="inline-block rounded-full border border-brand-500/30 bg-brand-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand-400">
        Movie Discovery
      </p>
      <h1 className="text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
        {title}
      </h1>
      <p className="max-w-2xl text-sm text-slate-300 sm:text-base">{subtitle}</p>
    </header>
  )
}

export default SectionHeader
