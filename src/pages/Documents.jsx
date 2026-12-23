import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Upload, Trash2, FileText } from 'lucide-react'
import { useApp } from '@/context/AppContext'
import { Badge, Card } from '@/components/ui'

const COLORS = { PDF: 'from-red-500 to-orange-500', DOCX: 'from-blue-500 to-indigo-500', TXT: 'from-slate-500 to-slate-400' }
const size = (b) => (b < 1024 ? b + ' B' : b < 1048576 ? (b / 1024).toFixed(1) + ' KB' : (b / 1048576).toFixed(1) + ' MB')

export default function Documents() {
  const { docs, addDocs, removeDoc, toast } = useApp()
  const file = useRef(null)
  const [over, setOver] = useState(false)

  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight">Documents</h1>
      <p className="mb-5 text-sm text-slate-400">Select files from your device. Only file details are shown; contents are not analysed (TXT files show a real text preview).</p>

      <div onClick={() => file.current.click()}
        onDragOver={(e) => { e.preventDefault(); setOver(true) }} onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); addDocs(e.dataTransfer.files) }}
        className={`flex cursor-pointer flex-col items-center gap-1 rounded-2xl border-[1.5px] border-dashed p-8 text-center text-sm text-slate-400 transition ${over ? 'scale-[1.01] border-cyan-300 bg-cyan-300/5' : 'border-white/15 hover:border-cyan-300/60'}`}>
        <input ref={file} type="file" accept=".pdf,.docx,.txt" multiple hidden onChange={(e) => { addDocs(e.target.files); e.target.value = '' }} />
        <Upload className="text-cyan-300" />
        <b className="text-white">Drag and drop files here, or click to browse</b>
        PDF · DOCX · TXT
      </div>

      {docs.length === 0 ? (
        <div className="mt-10 text-center text-slate-400">
          <span className="mx-auto mb-3 grid size-12 place-items-center rounded-full bg-white/5"><FileText size={20} /></span>
          No documents yet. Add a PDF, DOCX or TXT file above.
        </div>
      ) : (
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence>
            {docs.map((d) => (
              <motion.div key={d.id} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} whileHover={{ y: -3 }}>
                <Card className="h-full">
                  <div className="flex gap-3">
                    <span className={`grid h-14 w-11 shrink-0 place-items-center rounded-lg bg-gradient-to-br text-xs font-bold ${COLORS[d.ext]}`}>{d.ext}</span>
                    <div className="min-w-0 flex-1">
                      <div className="truncate font-medium" title={d.name}>{d.name}</div>
                      <div className="text-xs text-slate-400">{size(d.size)} · modified {d.modified}</div>
                      <div className="mt-1.5"><Badge>Uploaded · not analysed</Badge></div>
                    </div>
                    <button onClick={() => { removeDoc(d.id); toast('File removed from the demo list') }} className="h-fit rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-red-400" aria-label="Remove"><Trash2 size={16} /></button>
                  </div>
                  {d.preview ? (
                    <pre className="mt-3 max-h-20 overflow-hidden whitespace-pre-wrap rounded-lg bg-black/25 p-2 font-mono text-xs text-slate-400">{d.preview}</pre>
                  ) : (
                    <p className="mt-3 text-xs text-slate-500">{d.ext === 'TXT' ? 'Reading preview…' : 'Preview is not available in this prototype.'}</p>
                  )}
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  )
}
