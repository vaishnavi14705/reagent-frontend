import { useState, useCallback } from 'react'
import { useApp } from '@/context/AppContext'
import { NODE_OF } from '@/data/demo'

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

// SIMULATED run. Later, replace with real backend polling (services/api.js).
export function useAgentRun() {
  const { scenario, addTask, setLast, toast, docs } = useApp()
  const [runs, setRuns] = useState([])
  const busy = runs.some((r) => !r.outcome)

  const start = useCallback(async (prompt) => {
    if (busy) return
    const id = Date.now()
    const scn = scenario
    const docName = docs[0]?.name || 'sample_report.pdf (demo)'
    const first = { id, prompt, scn, docName, steps: Array(6).fill('pending'), flow: Array(8).fill('pending'), rec: null, outcome: null }
    setRuns((p) => [...p, first])

    const patch = (fn) =>
      setRuns((p) => p.map((r) => (r.id !== id ? r : fn({ ...r, steps: [...r.steps], flow: [...r.flow], rec: r.rec && { stages: [...r.rec.stages] } }))))
    const stage = (k, s) => patch((r) => { r.rec.stages[k] = s; return r })

    patch((r) => { r.flow[0] = 'done'; return r })
    for (let i = 0; i < 6; i++) {
      patch((r) => { r.steps[i] = 'run'; r.flow[NODE_OF[i]] = 'active'; if (i > 0) r.flow[NODE_OF[i - 1]] = 'done'; return r })
      await sleep(850)
      if (i === 2 && scn !== 'ok') {
        patch((r) => { r.steps[2] = 'fail'; r.flow[3] = 'fail'; return r })
        await sleep(500)
        patch((r) => { r.steps[2] = 'recovering'; r.flow[6] = 'recovering'; r.rec = { stages: Array(6).fill('pending') }; return r })
        const n = scn === 'bad' ? 5 : 6
        let ok = true
        for (let k = 0; k < n; k++) {
          stage(k, 'run')
          await sleep(850)
          if (scn === 'bad' && k === 4) { stage(k, 'fail'); ok = false; break }
          stage(k, 'done')
        }
        if (!ok) {
          patch((r) => { r.flow[6] = 'fail'; r.outcome = 'bad'; return r })
          addTask({ name: prompt.slice(0, 46), status: 'failed', recovered: false, out: 'Could not be resolved automatically.' })
          setLast({ task: prompt, failed: 'Extracting relevant information', attempts: 2, ok: false })
          toast('Task did not complete (simulated)')
          return
        }
        patch((r) => { r.flow[6] = 'done'; r.flow[3] = 'done'; r.steps[2] = 'done'; return r })
        continue
      }
      patch((r) => { r.steps[i] = 'done'; return r })
    }
    patch((r) => { r.flow[7] = 'done'; r.outcome = scn === 'rec' ? 'rec' : 'ok'; return r })
    addTask({ name: prompt.slice(0, 46), status: scn === 'rec' ? 'recovered' : 'completed', recovered: scn === 'rec', out: 'Structured summary prepared (demo content).' })
    if (scn === 'rec') setLast({ task: prompt, failed: 'Extracting relevant information', attempts: 1, ok: true })
    toast('Task finished (simulated)')
  }, [busy, scenario, docs, addTask, setLast, toast])

  return { runs, start, busy, clear: () => setRuns([]) }
}