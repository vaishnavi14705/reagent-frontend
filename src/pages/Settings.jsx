import { useState } from 'react'
import { useApp } from '@/context/AppContext'
import { Badge, Button, Card } from '@/components/ui'

const KEY = 'reagentai.settings'
const DEFAULTS = { notif: true, retry: true, max: 2, model: 'Default agent model', name: 'Demo User' }
const read = () => { try { return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY)) } } catch { return DEFAULTS } }

const Toggle = ({ on, onClick, label }) => (
  <button onClick={onClick} aria-label={label} className={`relative h-6 w-11 rounded-full transition ${on ? 'bg-gradient-to-r from-violet-500 to-blue-500' : 'bg-white/15'}`}>
    <span className={`absolute top-0.5 size-5 rounded-full bg-white transition-all ${on ? 'left-[22px]' : 'left-0.5'}`} />
  </button>
)
const Row = ({ title, hint, children, ph }) => (
  <div className="flex items-center justify-between gap-4 border-b border-white/10 py-4 last:border-0">
    <div><div className="text-sm font-medium">{title} {ph && <Badge tone="violet">Placeholder</Badge>}</div><div className="text-xs text-slate-400">{hint}</div></div>
    {children}
  </div>
)
const field = 'rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm outline-none focus:border-violet-400/70 [&>option]:text-black'

export default function Settings() {
  const { toast } = useApp()
  const [s, setS] = useState(read)
  const set = (patch) => { const n = { ...s, ...patch }; setS(n); localStorage.setItem(KEY, JSON.stringify(n)) }
  const reset = () => {
    ;['tasks', 'last', 'settings'].forEach((k) => localStorage.removeItem('reagentai.' + k))
    toast('Demo data reset'); setTimeout(() => location.reload(), 500)
  }

  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
      <p className="mb-5 text-sm text-slate-400">Items tagged <Badge tone="violet">Placeholder</Badge> are visual only in this prototype. Values are saved in this browser. No secrets are stored.</p>
      <Card className="!py-1">
        <Row title="AI model" hint="Selection has no effect in the demo" ph>
          <select className={field} value={s.model} onChange={(e) => set({ model: e.target.value })}>
            <option>Default agent model</option><option>Fast model</option><option>Reasoning model</option>
          </select>
        </Row>
        <Row title="Theme" hint="Dark theme is active. A light theme is planned for later."><Badge>Dark</Badge></Row>
        <Row title="Notifications" hint="Saved locally, no effect yet" ph><Toggle on={s.notif} label="Notifications" onClick={() => set({ notif: !s.notif })} /></Row>
        <Row title="Automatic retry on failure" hint="Execution preference" ph><Toggle on={s.retry} label="Automatic retry" onClick={() => set({ retry: !s.retry })} /></Row>
        <Row title="Maximum recovery attempts" hint="Recovery preference" ph>
          <select className={field} value={s.max} onChange={(e) => set({ max: +e.target.value })}><option>1</option><option>2</option><option>3</option></select>
        </Row>
        <Row title="Account name" hint="Account settings are a placeholder" ph>
          <input className={field} value={s.name} onChange={(e) => set({ name: e.target.value })} aria-label="Account name" />
        </Row>
        <Row title="Reset demo data" hint="Clears saved tasks, last recovery and these settings (works)">
          <Button onClick={reset}>Reset</Button>
        </Row>
      </Card>
    </div>
  )
}
