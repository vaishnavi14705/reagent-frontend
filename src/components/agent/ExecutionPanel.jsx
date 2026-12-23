import { motion } from 'framer-motion'
import { Check, X, LoaderCircle, ShieldCheck } from 'lucide-react'
import { STEPS, NODES, RECOVERY_STAGES } from '@/data/demo'
import { Badge } from '@/components/ui'

const NODE = {
  pending: 'border-white/10 text-slate-500',
  active: 'animate-pulse border-cyan-300 text-cyan-300 shadow-[0_0_18px_-2px_#22D3EE]',
  done: 'border-emerald-400 text-emerald-400',
  fail: 'border-red-400 text-red-400 shadow-[0_0_16px_-2px_#F87171]',
  recovering: 'animate-pulse border-amber-400 text-amber-400 shadow-[0_0_18px_-2px_#FBBF24]',
}
const LABEL = { pending: 'Pending', run: 'Running', done: 'Completed', fail: 'Failed', recovering: 'Recovering' }
const LABEL_COLOR = { pending: 'text-slate-500', run: 'text-cyan-300', done: 'text-emerald-400', fail: 'text-red-400', recovering: 'text-amber-400' }

function StepIcon({ s, amber }) {
  if (s === 'done') return <span className={`grid size-6 place-items-center rounded-full text-white ${amber ? 'bg-amber-500' : 'bg-emerald-500'}`}><Check size={13} strokeWidth={3} /></span>
  if (s === 'fail') return <span className="grid size-6 place-items-center rounded-full bg-red-500 text-white"><X size={13} strokeWidth={3} /></span>
  if (s === 'run' || s === 'recovering') return <LoaderCircle size={24} className={`animate-spin ${s === 'recovering' || amber ? 'text-amber-400' : 'text-cyan-300'}`} />
  return <span className="size-6 rounded-full border border-white/15" />
}

function Row({ label, s, amber }) {
  return (
    <div className={`flex items-center gap-3 py-1.5 text-sm ${s === 'pending' ? 'text-slate-500' : s === 'fail' ? 'text-red-400' : ''}`}>
      <StepIcon s={s} amber={amber} />
      <span>{label}</span>
      <span className={`ml-auto text-xs ${LABEL_COLOR[s]}`}>{LABEL[s]}</span>
    </div>
  )
}

export default function ExecutionPanel({ run }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md">
      <h4 className="font-semibold">Task execution</h4>
      <p className="mb-3 text-xs text-slate-400">Simulated demo. No AI model or document analysis is running.</p>

      <div className="flex items-start overflow-x-auto pb-3">
        {NODES.map((n, i) => (
          <div key={n} className="flex items-start">
            <div className="flex w-[74px] flex-col items-center gap-1.5 text-center text-[11px] text-slate-400">
              <span className={`grid size-9 place-items-center rounded-xl border-[1.5px] bg-white/5 transition-all duration-500 ${NODE[run.flow[i]]} ${i === 6 && run.flow[i] === 'pending' ? 'border-dashed' : ''}`}>
                {i === 6 ? <ShieldCheck size={16} /> : i + 1}
              </span>
              {n}
            </div>
            {i < 7 && (
              <div className="mt-[17px] h-0.5 w-4 overflow-hidden rounded bg-white/10 sm:w-6">
                <motion.div className="h-full bg-gradient-to-r from-violet-500 to-cyan-300" initial={{ width: 0 }} animate={{ width: run.flow[i] === 'done' ? '100%' : 0 }} transition={{ duration: 0.5 }} />
              </div>
            )}
          </div>
        ))}
      </div>

      {STEPS.map((s, i) => <Row key={s} label={s} s={run.steps[i]} />)}

      {run.rec && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-3 rounded-xl border border-amber-400/40 bg-amber-400/5 p-4">
          <div className="mb-2 flex flex-wrap items-center gap-2 text-sm font-semibold text-amber-400">
            Something didn’t go as expected. ReAgent is investigating. <Badge tone="amber">Simulated</Badge>
          </div>
          {RECOVERY_STAGES.map((s, k) => <Row key={s} label={s} s={run.rec.stages[k]} amber />)}
          <div className="mt-3 h-1 overflow-hidden rounded bg-white/10">
            <motion.div className="h-full bg-gradient-to-r from-amber-400 to-violet-500" animate={{ width: `${(run.rec.stages.filter((x) => x === 'done').length / 6) * 100}%` }} />
          </div>
        </motion.div>
      )}
    </div>
  )
}