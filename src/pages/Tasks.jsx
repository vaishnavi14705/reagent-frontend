import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Plus, RotateCcw } from 'lucide-react'
import { useApp } from '@/context/AppContext'
import { Badge, Button, Card, StatusBadge } from '@/components/ui'
import Modal from '@/components/ui/Modal'

export default function Tasks() {
  const nav = useNavigate()
  const { tasks } = useApp()
  const [sel, setSel] = useState(null)

  return (
    <div>
      <div className="mb-5 flex items-end gap-3">
        <div className="flex-1">
          <h1 className="text-2xl font-bold tracking-tight">My Tasks</h1>
          <p className="text-sm text-slate-400">Your recent tasks. Demo entries are simulated.</p>
        </div>
        <Button variant="pri" onClick={() => nav('/workspace')}><Plus size={16} />New task</Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tasks.map((t, i) => (
          <motion.div key={t.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i, 8) * 0.04 }} whileHover={{ y: -4 }}>
            <Card className="h-full transition hover:border-violet-400/50">
              <div className="flex items-center gap-2"><Badge>{t.type}</Badge><span className="flex-1" /><StatusBadge s={t.status} /></div>
              <h3 className="mt-3 font-semibold">{t.name}</h3>
              <p className="mt-1 text-sm text-slate-400">{t.out}</p>
              <div className="mt-4 flex gap-2">
                <Button className="!py-1.5 text-xs" onClick={() => nav('/workspace', { state: { prompt: t.name } })}><RotateCcw size={13} />Run again</Button>
                <Button className="!py-1.5 text-xs" onClick={() => setSel(t)}>Details</Button>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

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
