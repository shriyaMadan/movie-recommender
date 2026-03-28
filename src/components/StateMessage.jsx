function StateMessage({ title, message }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-600 bg-slate-800/50 p-5 text-left">
      <h2 className="text-sm font-semibold text-slate-200 sm:text-base">{title}</h2>
      <p className="mt-2 text-sm text-slate-400">{message}</p>
    </div>
  )
}

export default StateMessage
