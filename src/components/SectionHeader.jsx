function SectionHeader({ title, subtitle }) {
  return (
    <header className="space-y-5 text-center sm:text-left">
      <p className="inline-block rounded-full border border-white/12 bg-white/8 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.35em] text-slate-300">
        Premium Movie Discovery
      </p>
      <h1 className="max-w-4xl text-4xl font-semibold tracking-[-0.04em] text-slate-50 sm:text-5xl lg:text-6xl">
        {title}
      </h1>
      <p className="max-w-3xl text-base leading-7 text-slate-300 sm:text-lg">{subtitle}</p>
    </header>
  )
}

export default SectionHeader
