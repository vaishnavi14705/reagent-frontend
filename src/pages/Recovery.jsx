import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, X, LoaderCircle, Play, ShieldCheck } from 'lucide-react'
import { useApp } from '@/context/AppContext'
import { RECOVERY_STAGES } from '@/data/demo'
import { Badge, Button, Card } from '@/components/ui'

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

function Row({ label, s }) {
  return (
    <div className={`flex items-center gap-3 py-1.5 text-sm ${s === 'pending' ? 'text-slate-500' : s === 'fail' ? 'text-red-400' : ''}`}>
      {s === 'done' && <span className="grid size-6 place-items-center rounded-full bg-amber-500 text-white"><Check size={13} strokeWidth={3} /></span>}
      {s === 'fail' && <span className="grid size-6 place-items-center rounded-full bg-red-500 text-white"><X size={13} strokeWidth={3} /></span>}
      {s === 'run' && <LoaderCircle size={24} className="animate-spin text-amber-400" />}
      {s === 'pending' && <span className="size-6 rounded-full border border-white/15" />}
      {label}
    </div>
  )
}

export default function Recovery() {
  const { scenario, last, setLast, toast } = useApp()
  const [stages, setStages] = useState(null)
  const [status, setStatus] = useState('idle')

  const replay = async () => {
    if (status === 'running') return
    const bad = scenario === 'bad'
    setStatus('running')
    const st = Array(6).fill('pending')
    setStages([...st])
    for (let k = 0; k < (bad ? 5 : 6); k++) {
      st[k] = 'run'; setStages([...st]); await sleep(800)
      if (bad && k === 4) { st[k] = 'fail'; setStages([...st]); setStatus('bad'); setLast({ task: 'Analyse a PDF (replay)', failed: 'Extracting relevant information', attempts: 2, ok: false }); return }
      st[k] = 'done'; setStages([...st])
    }
    setStatus('good')
    setLast({ task: 'Analyse a PDF (replay)', failed: 'Extracting relevant information', attempts: 1, ok: true })
    toast('Simulated recovery finished')
  }

  const ring = status === 'good' ? 'bg-emerald-500 shadow-[0_0_34px_#34D399]' : status === 'bad' ? 'bg-red-500 shadow-[0_0_34px_#F87171]' : 'bg-gradient-to-br from-violet-500 to-blue-500 shadow-[0_0_34px_-4px_#8B5CF6]'

  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight">Recovery Center</h1>
      <p className="mb-5 flex flex-wrap items-center gap-2 text-sm text-slate-400">See how ReAgent detects, diagnoses and recovers. <Badge tone="amber">Simulated · not confirmed by a backend</Badge></p>

      <div className="grid gap-4 lg:grid-cols-[1fr_1.2fr]">
        <Card>
          <div className="relative mx-auto grid h-44 place-items-center">
            <motion.span className={`absolute size-28 rounded-full border-2 border-transparent ${status === 'running' ? 'border-t-amber-400' : 'border-white/10'}`} animate={status === 'running' ? { rotate: 360 } : { rotate: 0 }} transition={{ duration: 2, repeat: status === 'running' ? Infinity : 0, ease: 'linear' }} />
            <motion.span className={`absolute size-36 rounded-full border-2 border-transparent ${status === 'running' ? 'border-b-violet-400' : 'border-white/10'}`} animate={status === 'running' ? { rotate: -360 } : { rotate: 0 }} transition={{ duration: 3, repeat: status === 'running' ? Infinity : 0, ease: 'linear' }} />
            <span className={`grid size-16 place-items-center rounded-full text-white transition-all duration-500 ${ring}`}>
              {status === 'good' ? <Check size={28} /> : status === 'bad' ? <X size={28} /> : <ShieldCheck size={26} />}
            </span>
          </div>
          <p className="mb-4 text-center text-sm text-slate-400">
            {status === 'idle' && 'Choose a scenario in the top bar, then replay the recovery sequence.'}
            {status === 'running' && 'ReAgent is investigating…'}
            {status === 'good' && 'Recovery successful (simulated).'}
            {status === 'bad' && 'I couldn’t resolve this automatically.'}
          </p>
          <div className="text-center">
            <Button variant="pri" onClick={replay} disabled={status === 'running'}><Play size={15} />Replay simulated recovery</Button>
          </div>
          <p className="mt-3 text-center text-xs text-slate-500">The Failed scenario plays the unsuccessful path; the other two play a successful recovery.</p>
        </Card>

        <Card>
          {stages ? (
            <>
              <h3 className="mb-2 font-semibold">Recovery steps <Badge tone="amber">Simulated</Badge></h3>
              {RECOVERY_STAGES.map((s, k) => <Row key={s} label={s} s={stages[k]} />)}
              {status === 'good' && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-4 rounded-xl border border-emerald-400/40 bg-emerald-400/10 p-4 text-sm">
                  <b>Recovery successful!</b>
                  <p className="mt-1 text-slate-300">ReAgent identified the issue, corrected the operation and completed the task. This was a simulated demo, not backend-confirmed.</p>
                </motion.div>
              )}
              {status === 'bad' && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-4 rounded-xl border border-red-400/40 bg-red-400/10 p-4 text-sm">
                  <b>I couldn’t resolve this automatically.</b>
                  <p className="mt-1 text-slate-300">What went wrong: the retried operation failed again. Nothing was lost. (Simulated)</p>
                  <div className="mt-3 flex gap-2"><Button variant="pri" onClick={replay}>Retry</Button><Button onClick={() => toast('Manual mode is a placeholder in this demo')}>Continue manually</Button></div>
                </motion.div>
              )}
            </>
          ) : last ? (
            <>
              <h3 className="mb-3 font-semibold">Last recovery <Badge tone="amber">Simulated</Badge></h3>
              <dl className="grid grid-cols-[140px_1fr] gap-x-3 gap-y-2 text-sm">
                <dt className="text-slate-400">Original task</dt><dd>{last.task}</dd>
                <dt className="text-slate-400">Failed step</dt><dd>{last.failed}</dd>
                <dt className="text-slate-400">Recovery attempt</dt><dd>{last.attempts}</dd>
                <dt className="text-slate-400">Final status</dt><dd>{last.ok ? <Badge tone="green">Recovered (simulated)</Badge> : <Badge tone="red">Not resolved</Badge>}</dd>
                <dt className="text-slate-400">Backend confirmed</dt><dd>No · demo only</dd>
              </dl>
            </>
          ) : (
            <div className="grid h-full place-items-center py-10 text-center text-sm text-slate-400">
              No recovery has run yet. Press “Replay simulated recovery”, or run a task with the Recovered or Failed scenario.
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}
