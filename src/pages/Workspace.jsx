import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Send, Paperclip, X, Sparkles, RotateCcw, User } from 'lucide-react'
import { useApp } from '@/context/AppContext'
import { useAgentRun } from '@/hooks/useAgentRun'
import ExecutionPanel from '@/components/agent/ExecutionPanel'
import ResultCard from '@/components/results/ResultCard'
import { Badge, Button } from '@/components/ui'

const SCN_LABEL = { ok: 'success', rec: 'recovered', bad: 'failed' }

export default function Workspace() {
  const { state } = useLocation()
  const { docs, addDocs, removeDoc, toast } = useApp()
  const { runs, start, busy } = useAgentRun()
  const [text, setText] = useState('')
  const file = useRef(null)
  const bottom = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    if (state?.prompt && !started.current) {
      started.current = true
      start(state.prompt)
      window.history.replaceState({}, '')
    }
  }, [state, start])

  useEffect(() => { bottom.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }) }, [runs])

  const submit = () => {
    const q = text.trim()
    if (!q) return toast('Enter a task first')
    setText('')
    start(q)
  }

  return (
    <div className="flex min-h-[calc(100vh-130px)] flex-col">
      <div className="flex-1 space-y-6 pb-6">
        {runs.length === 0 && (
          <div className="mx-auto mt-16 max-w-md text-center">
            <span className="mx-auto mb-3 grid size-14 place-items-center rounded-full bg-gradient-to-br from-violet-500 to-blue-500 shadow-[0_0_30px_-4px_#8B5CF6]"><Sparkles /></span>
            <h3 className="text-lg font-semibold">What should ReAgent work on?</h3>
            <p className="mt-1 text-sm text-slate-400">Describe a task, or attach a document with the clip icon. Use the scenario switch at the top to preview each outcome.</p>
          </div>
        )}

        {runs.map((r) => (
          <div key={r.id} className="space-y-3">
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex justify-end gap-2">
              <div className="max-w-[80%] rounded-2xl rounded-br-sm bg-gradient-to-r from-violet-500 to-blue-500 px-4 py-2.5 text-sm">{r.prompt}</div>
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white/10"><User size={15} /></span>
            </motion.div>

            <div className="flex gap-3">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-violet-500 to-blue-500 text-xs font-bold">R</span>
              <div className="min-w-0 flex-1 space-y-3">
                <p className="text-sm">I’ll work on that and prepare a structured result for you. <Badge tone="amber">Simulated scenario: {SCN_LABEL[r.scn]}</Badge></p>
                <ExecutionPanel run={r} />

                {r.outcome === 'bad' && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-red-400/40 bg-red-400/10 p-4">
                    <b>I couldn’t resolve this automatically.</b>
                    <p className="mt-1 text-sm text-slate-300">The extraction step kept failing because the document content could not be read in a usable form, so a reliable result could not be produced. Nothing was changed or lost. (Simulated scenario)</p>
                    <div className="mt-3 flex gap-2">
                      <Button variant="pri" onClick={() => start(r.prompt)}><RotateCcw size={15} />Retry</Button>
                      <Button onClick={() => toast('Manual mode is a placeholder in this demo')}>Continue manually</Button>
                    </div>
                  </motion.div>
                )}

                {(r.outcome === 'ok' || r.outcome === 'rec') && (
                  <>
                    {r.outcome === 'rec' && (
                      <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="flex items-start gap-3 rounded-2xl border border-emerald-400/40 bg-emerald-400/10 p-4">
                        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-emerald-500">✓</span>
                        <div className="text-sm">
                          <b className="flex flex-wrap items-center gap-2">Recovery successful! <Badge tone="amber">Simulated · not backend-confirmed</Badge></b>
                          <p className="mt-1 text-slate-300">ReAgent identified the issue, corrected the operation and completed the task.</p>
                        </div>
                      </motion.div>
                    )}
                    <ResultCard docName={r.docName} onAgain={() => start(r.prompt)} onFollow={() => setText('Follow-up: ')} />
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
        <div ref={bottom} />
      </div>

      <div className="sticky bottom-0 bg-gradient-to-t from-[#070914] via-[#070914]/95 to-transparent pt-3">
        {docs.length > 0 && (
          <div className="mb-2 flex flex-wrap gap-2">
            {docs.slice(0, 3).map((d) => (
              <span key={d.id} className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 py-1 pl-3 pr-1 text-xs">
                {d.name}
                <button onClick={() => removeDoc(d.id)} className="rounded p-1 hover:bg-white/10" aria-label="Remove"><X size={12} /></button>
              </span>
            ))}
          </div>
        )}
        <div className="flex items-end gap-2 rounded-2xl border border-white/10 bg-[#10162b] p-3 shadow-xl focus-within:border-violet-400/70">
          <input ref={file} type="file" accept=".pdf,.docx,.txt" multiple hidden onChange={(e) => { addDocs(e.target.files); e.target.value = '' }} />
          <button onClick={() => file.current.click()} className="grid size-10 place-items-center rounded-xl text-slate-400 hover:bg-white/10 hover:text-white" aria-label="Attach document"><Paperclip size={18} /></button>
          <textarea
            rows={1} value={text} onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); submit() } }}
            placeholder="Describe a task, or ask a follow-up…"
            className="max-h-36 flex-1 resize-none bg-transparent py-2 text-[15px] outline-none placeholder:text-slate-500"
          />
          <button onClick={submit} disabled={busy} className="grid size-10 place-items-center rounded-xl bg-gradient-to-r from-violet-500 to-blue-500 transition hover:scale-105 disabled:opacity-40" aria-label="Start task"><Send size={17} /></button>
        </div>
        <p className="mt-2 text-xs text-slate-500">Simulated demo scenarios only. Document content is not analysed, and no AI model is called.</p>
      </div>
    </div>
  )
}