const TONES = {
  gray: 'text-slate-400 border-white/10',
  amber: 'text-amber-400 border-amber-400/30',
  green: 'text-emerald-400 border-emerald-400/30',
  red: 'text-red-400 border-red-400/30',
  cyan: 'text-cyan-300 border-cyan-300/30',
  violet: 'text-violet-300 border-violet-300/30',
}

export const Badge = ({ tone = 'gray', children }) => (
  <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border bg-white/5 px-2.5 py-0.5 text-xs font-medium ${TONES[tone]}`}>
    {children}
  </span>
)

export const StatusBadge = ({ s }) => {
  const m = { completed: ['green', 'Completed'], recovered: ['amber', 'Recovered (simulated)'], failed: ['red', 'Failed'], running: ['cyan', 'Running'] }[s] || ['gray', s]
  return <Badge tone={m[0]}>{m[1]}</Badge>
}

export const Button = ({ variant = 'ghost', className = '', ...p }) => (
  <button
    className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium transition active:scale-95 disabled:pointer-events-none disabled:opacity-50 ${
      variant === 'pri'
        ? 'bg-gradient-to-r from-violet-500 to-blue-500 shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40'
        : 'border border-white/10 bg-white/5 hover:border-violet-400/60'
    } ${className}`}
    {...p}
  />
)

export const Card = ({ className = '', ...p }) => (
  <div className={`rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md ${className}`} {...p} />
)