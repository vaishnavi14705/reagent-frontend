import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, animate } from 'framer-motion'
import { Send, Upload, FileText, ListChecks, Table2, BarChart3, LineChart, Sparkles } from 'lucide-react'
import { useApp } from '@/context/AppContext'
import { Badge, Card, StatusBadge } from '@/components/ui'

const ACTIONS = [
  ['Analyse a PDF', FileText, 'Analyse the attached PDF and prepare a summary of the important findings.'],
  ['Summarise a Document', ListChecks, 'Summarise the attached document in a clear, structured way.'],
  ['Extract Information', Table2, 'Extract the key names, dates and amounts from the attached document.'],
  ['Generate a Report', BarChart3, 'Generate a short report from the attached document.'],
  ['Analyse Data', LineChart, 'Analyse the attached data and highlight the main trends.'],
  ['Custom AI Task', Sparkles, ''],
]

function Count({ to }) {
  const [n, setN] = useState(0)
  useEffect(() => { const c = animate(0, to, { duration: 0.9, onUpdate: (v) => setN(Math.round(v)) }); return () => c.stop() }, [to])
  return <>{n}</>
}

export default function Overview() {
  const nav = useNavigate()
  const { tasks, addDocs } = useApp()
  const [text, setText] = useState('')
  const [over, setOver] = useState(false)
  const file = useRef(null)
  const go = (prompt) => nav('/workspace', { state: prompt ? { prompt } : null })
  const n = (s) => tasks.filter((t) => t.status === s).length
  const kpis = [['Total Tasks', tasks.length], ['Completed Tasks', n('completed')], ['Tasks Recovered', n('recovered')], ['Failed Tasks', n('failed')]]

  return (
    <div className="space-y-6">
      <div className="grid items-center gap-6 md:grid-cols-[1.4fr_1fr]">
        <div>
          <h1 className="bg-gradient-to-r from-white via-cyan-300 to-violet-400 bg-clip-text text-4xl font-bold leading-tight tracking-tight text-transparent md:text-5xl">
            Your AI. Your Tasks. Your Control.
          </h1>
          <p className="mt-3 max-w-lg text-slate-400">Let AI handle the work. ReAgent monitors, learns from failures and attempts to recover automatically.</p>
        </div>
        <div className="relative mx-auto hidden size-52 place-items-center md:grid" aria-hidden="true">
          <motion.span className="absolute size-52 rounded-full border border-dashed border-white/15" animate={{ rotate: -360 }} transition={{ duration: 28, repeat: Infinity, ease: 'linear' }} />
          <motion.span className="absolute size-36 rounded-full border border-violet-400/50" animate={{ rotate: 360 }} transition={{ duration: 14, repeat: Infinity, ease: 'linear' }} />
          <span className="grid size-16 place-items-center rounded-full bg-gradient-to-br from-violet-500 to-blue-500 text-2xl font-bold shadow-[0_0_40px_-4px_#8B5CF6]">R</span>
          <motion.span className="absolute left-6 top-10 size-2.5 rounded-full bg-cyan-300 shadow-[0_0_14px_#22D3EE]" animate={{ y: [0, -12, 0] }} transition={{ duration: 4, repeat: Infinity }} />
        </div>
      </div>

      <div className="flex items-end gap-2 rounded-2xl border border-white/10 bg-[#10162b] p-3 shadow-xl focus-within:border-violet-400/70">
        <textarea rows={1} value={text} onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); text.trim() && go(text.trim()) } }}
          placeholder="What would you like ReAgent to do today?"
          className="max-h-36 flex-1 resize-none bg-transparent px-2 py-2 text-[15px] outline-none placeholder:text-slate-500" />
        <button onClick={() => text.trim() && go(text.trim())} className="grid size-10 place-items-center rounded-xl bg-gradient-to-r from-violet-500 to-blue-500 transition hover:scale-105" aria-label="Start task"><Send size={17} /></button>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {ACTIONS.map(([label, Icon, prompt]) => (
          <motion.button key={label} whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }} onClick={() => go(prompt)}
            className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-left transition hover:border-violet-400/60">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-violet-500/15 text-violet-300"><Icon size={18} /></span>
            <b className="text-sm">{label}</b>
          </motion.button>
        ))}
      </div>

      <div
        onClick={() => file.current.click()}
        onDragOver={(e) => { e.preventDefault(); setOver(true) }} onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); addDocs(e.dataTransfer.files) }}
        className={`flex cursor-pointer flex-col items-center gap-1 rounded-2xl border-[1.5px] border-dashed p-7 text-center text-sm text-slate-400 transition ${over ? 'scale-[1.01] border-cyan-300 bg-cyan-300/5' : 'border-white/15 hover:border-cyan-300/60'}`}>
        <input ref={file} type="file" accept=".pdf,.docx,.txt" multiple hidden onChange={(e) => { addDocs(e.target.files); e.target.value = '' }} />
        <Upload className="text-cyan-300" />
        <b className="text-white">Drag and drop files here, or click to browse</b>
        PDF, DOCX or TXT · kept in this browser session only
      </div>

      <div>
        <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">Overview <Badge tone="amber">Demo data</Badge></div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {kpis.map(([l, v]) => (
            <Card key={l} className="transition hover:-translate-y-1 hover:border-violet-400/50">
              <div className="text-xs text-slate-400">{l}</div>
              <div className="text-3xl font-bold"><Count to={v} /></div>
            </Card>
          ))}
        </div>
      </div>

      <div>
        <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Recent activity</div>
        <Card className="divide-y divide-white/10 !p-2">
          {tasks.slice(0, 4).map((t) => (
            <div key={t.id} className="flex items-center gap-3 px-3 py-3">
              <div className="min-w-0 flex-1"><div className="truncate text-sm font-medium">{t.name}</div><div className="text-xs text-slate-400">{t.type} · {t.date}</div></div>
              <StatusBadge s={t.status} />
            </div>
          ))}
        </Card>
      </div>
    </div>
  )
}