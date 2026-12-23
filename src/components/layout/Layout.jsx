import { useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { LayoutDashboard, Sparkles, ListChecks, FileText, History, ShieldCheck, Settings, PanelLeftClose, PanelLeftOpen, Menu, User } from 'lucide-react'
import { useApp } from '@/context/AppContext'
import { Badge } from '@/components/ui'

const NAV = [
  ['/', 'Overview', LayoutDashboard],
  ['/workspace', 'AI Workspace', Sparkles],
  ['/tasks', 'My Tasks', ListChecks],
  ['/documents', 'Documents', FileText],
  ['/history', 'Activity History', History],
  ['/recovery', 'Recovery Center', ShieldCheck],
  ['/settings', 'Settings', Settings],
]
const SCN = [['ok', 'Success'], ['rec', 'Recovered'], ['bad', 'Failed']]

export default function Layout() {
  const [min, setMin] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const { scenario, setScenario, toast } = useApp()
  const title = NAV.find((n) => n[0] === pathname)?.[1] || 'ReAgent AI'

  return (
    <div className="relative flex h-screen overflow-hidden">
      <div className="aurora" aria-hidden="true" />
      {open && <div className="fixed inset-0 z-30 bg-black/60 md:hidden" onClick={() => setOpen(false)} />}

      <aside
        className={`z-40 flex flex-col border-r border-white/10 bg-[#0a0d1c]/90 p-3 backdrop-blur-xl transition-all duration-300 max-md:fixed max-md:inset-y-0 max-md:left-0 max-md:w-64 ${
          open ? 'max-md:translate-x-0' : 'max-md:-translate-x-full'
        } ${min ? 'md:w-[72px]' : 'md:w-64'}`}
      >
        <div className="flex items-center gap-3 px-2 pb-5 pt-1">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-violet-500 to-blue-500 font-bold shadow-[0_0_22px_-2px_#8B5CF6]">R</span>
          {!min && <span className="text-lg font-bold">ReAgent AI</span>}
        </div>

        <nav className="flex flex-col gap-1">
          {NAV.map(([to, label, Icon]) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)} title={label}
              className={({ isActive }) => `relative flex h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium transition-colors ${isActive ? 'text-white' : 'text-slate-400 hover:text-white'}`}
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span layoutId="nav-ind" className="absolute inset-0 rounded-xl border border-violet-400/40 bg-gradient-to-r from-violet-500/25 to-blue-500/5" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />
                  )}
                  <Icon size={18} className={`relative shrink-0 transition-transform hover:scale-110 ${isActive ? 'text-cyan-300' : ''}`} />
                  {!min && <span className="relative">{label}</span>}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto space-y-2">
          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-2">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-violet-500 to-blue-500"><User size={16} /></span>
            {!min && <div className="text-sm leading-tight"><b>Demo User</b><div className="text-xs text-slate-400">Demo plan · placeholder</div></div>}
          </div>
          <button onClick={() => setMin(!min)} className="hidden size-9 place-items-center rounded-lg text-slate-400 hover:bg-white/10 hover:text-white md:grid" aria-label="Collapse sidebar">
            {min ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
          </button>
        </div>
      </aside>

      <div className="relative z-10 flex min-w-0 flex-1 flex-col">
        <header className="flex items-center gap-3 border-b border-white/10 px-4 py-3 backdrop-blur-md md:px-8">
          <button className="rounded-lg p-2 hover:bg-white/10 md:hidden" onClick={() => setOpen(true)} aria-label="Open menu"><Menu size={20} /></button>
          <h2 className="text-[15px] font-semibold">{title}</h2>
          <span className="flex-1" />
          <div className="hidden rounded-xl border border-white/10 bg-white/5 p-1 sm:flex" title="Which simulated scenario the next task will play">
            {SCN.map(([k, l]) => (
              <button key={k} onClick={() => { setScenario(k); toast(`Next task plays: ${l.toLowerCase()} (simulated)`) }}
                className={`rounded-lg px-3 py-1 text-xs font-medium transition ${scenario === k ? 'bg-gradient-to-r from-violet-500 to-blue-500 text-white' : 'text-slate-400 hover:text-white'}`}>
                {l}
              </button>
            ))}
          </div>
          <Badge tone="amber">Simulated demo</Badge>
        </header>

        <main className="flex-1 overflow-y-auto px-4 py-6 md:px-8">
          <motion.div key={pathname} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: 'easeOut' }} className="mx-auto max-w-4xl">
            <Outlet />
          </motion.div>
        </main>
      </div>
    </div>
  )
}