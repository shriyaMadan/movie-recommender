function StateMessage({ title, message }) {
  return (
    <div className="rounded-[28px] border border-white/10 bg-white/6 p-6 text-left backdrop-blur">
      <h2 className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-200 sm:text-base">{title}</h2>
      <p className="mt-3 text-sm leading-6 text-slate-400">{message}</p>
    </div>
  )
}

export default StateMessage
