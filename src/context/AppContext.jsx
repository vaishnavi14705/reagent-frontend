import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SEED_TASKS } from '@/data/demo'

const Ctx = createContext(null)
export const useApp = () => useContext(Ctx)

const load = (k, d) => {
  try { const v = localStorage.getItem('reagentai.' + k); return v ? JSON.parse(v) : d } catch { return d }
}

export function AppProvider({ children }) {
  const [scenario, setScenario] = useState('ok') // ok | rec | bad (simulated)
  const [tasks, setTasks] = useState(() => load('tasks', SEED_TASKS))
  const [last, setLast] = useState(() => load('last', null))
  const [docs, setDocs] = useState([])
  const [msg, setMsg] = useState('')

  useEffect(() => { localStorage.setItem('reagentai.tasks', JSON.stringify(tasks)) }, [tasks])
  useEffect(() => { localStorage.setItem('reagentai.last', JSON.stringify(last)) }, [last])

  const toast = useCallback((m) => { setMsg(m); setTimeout(() => setMsg(''), 2400) }, [])
  const addTask = (t) =>
    setTasks((p) => [{ id: Date.now(), date: new Date().toISOString().slice(0, 10), type: 'Custom', ...t }, ...p].slice(0, 40))

  const addDocs = (files) => {
    const added = []
    ;[...files].forEach((f) => {
      const ext = f.name.split('.').pop().toUpperCase()
      if (!['PDF', 'DOCX', 'TXT'].includes(ext)) return toast('Unsupported file: ' + f.name)
      const d = { id: crypto.randomUUID(), name: f.name, size: f.size, ext, modified: new Date(f.lastModified).toLocaleDateString(), preview: null }
      added.push(d)
      if (ext === 'TXT') {
        const r = new FileReader()
        r.onload = () => setDocs((p) => p.map((x) => (x.id === d.id ? { ...x, preview: String(r.result).slice(0, 220) } : x)))
        r.readAsText(f.slice(0, 2000))
      }
    })
    if (added.length) { setDocs((p) => [...p, ...added]); toast(`${added.length} file(s) added`) }
  }
  const removeDoc = (id) => setDocs((p) => p.filter((d) => d.id !== id))

  return (
    <Ctx.Provider value={{ scenario, setScenario, tasks, setTasks, addTask, last, setLast, docs, addDocs, removeDoc, toast }}>
      {children}
      <AnimatePresence>
        {msg && (
          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-xl border border-white/10 bg-[#121830] px-4 py-2 text-sm shadow-xl"
          >
            {msg}
          </motion.div>
        )}
      </AnimatePresence>
    </Ctx.Provider>
  )
}