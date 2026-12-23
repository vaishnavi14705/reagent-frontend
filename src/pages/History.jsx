import { useState } from 'react'
import { Search } from 'lucide-react'
import { useApp } from '@/context/AppContext'
import { Badge, Button, Card, StatusBadge } from '@/components/ui'
import Modal from '@/components/ui/Modal'

const FILTERS = [['all', 'All'], ['completed', 'Completed'], ['recovered', 'Recovered'], ['failed', 'Failed'], ['running', 'Running']]

export default function History() {
  const { tasks } = useApp()
  const [q, setQ] = useState('')
  const [f, setF] = useState('all')
  const [sel, setSel] = useState(null)
  const list = tasks.filter((t) => (f === 'all' || t.status === f) && (t.name + t.type + t.out).toLowerCase().includes(q.toLowerCase()))

  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight">Activity History</h1>
      <p className="mb-5 text-sm text-slate-400">Stored in this browser only (local demo storage).</p>

      <div className="mb-4 flex flex-wrap gap-3">
        <div className="flex min-w-[200px] flex-1 items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 focus-within:border-violet-400/70">
          <Search size={16} className="text-slate-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search tasks…" className="w-full bg-transparent py-2.5 text-sm outline-none placeholder:text-slate-500" />
        </div>
        <div className="flex flex-wrap rounded-xl border border-white/10 bg-white/5 p-1">
          {FILTERS.map(([k, l]) => (
            <button key={k} onClick={() => setF(k)} className={`rounded-lg px-3 py-1.5 text-sm transition ${f === k ? 'bg-gradient-to-r from-violet-500 to-blue-500' : 'text-slate-400 hover:text-white'}`}>{l}</button>
          ))}
        </div>
      </div>

      <Card className="overflow-x-auto !p-0">
        {list.length === 0 ? (
          <div className="p-10 text-center text-slate-400">No tasks match your search or filter.</div>
        ) : (
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="text-xs text-slate-400">
              <tr>{['Task', 'Type', 'Date', 'Status', 'Recovery', 'Output preview'].map((h) => <th key={h} className="px-4 py-3 font-medium">{h}</th>)}</tr>
            </thead>
            <tbody>
              {list.map((t) => (
                <tr key={t.id} onClick={() => setSel(t)} className="cursor-pointer border-t border-white/10 transition hover:bg-white/5">
                  <td className="px-4 py-3 font-medium">{t.name}</td>
                  <td className="px-4 py-3">{t.type}</td>
                  <td className="px-4 py-3 text-slate-400">{t.date}</td>
                  <td className="px-4 py-3"><StatusBadge s={t.status} /></td>
                  <td className="px-4 py-3">{t.recovered ? 'Required' : 'No'}</td>
                  <td className="max-w-[220px] truncate px-4 py-3 text-slate-400">{t.out}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>

      <Modal open={!!sel} onClose={() => setSel(null)}>
        {sel && (
          <>
            <h3 className="text-lg font-semibold">{sel.name}</h3>
            <p className="mt-1 text-sm text-slate-400">{sel.type} · {sel.date}</p>
            <div className="mt-3 flex flex-wrap gap-2"><StatusBadge s={sel.status} />{sel.recovered && <Badge tone="amber">Recovery required (simulated)</Badge>}</div>
            <p className="mt-3 text-sm">{sel.out}</p>
            <div className="mt-5 text-right"><Button onClick={() => setSel(null)}>Close</Button></div>
          </>
        )}
      </Modal>
    </div>
  )
}
