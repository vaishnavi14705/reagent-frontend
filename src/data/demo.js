export const SEED_TASKS = [
  { id: 1, name: 'Summarise Q3 board report', type: 'Summary', date: '2026-12-18', status: 'completed', recovered: false, out: 'Revenue up 12%; three risks flagged.' },
  { id: 2, name: 'Extract invoice fields', type: 'Extraction', date: '2026-12-17', status: 'recovered', recovered: true, out: '14 fields extracted after one corrected retry.' },
  { id: 3, name: 'Analyse supplier contract', type: 'PDF analysis', date: '2026-12-15', status: 'failed', recovered: false, out: 'Could not be resolved automatically.' },
  { id: 4, name: 'Generate weekly report', type: 'Report', date: '2026-12-14', status: 'completed', recovered: false, out: 'Report drafted with 5 sections.' },
  { id: 5, name: 'Analyse sales sheet', type: 'Data analysis', date: '2026-12-20', status: 'running', recovered: false, out: 'In progress (demo entry).' },
]

export const STEPS = [
  'Understanding the task',
  'Reading the uploaded document',
  'Extracting relevant information',
  'Analysing the content',
  'Validating the output',
  'Preparing the final response',
]
export const NODES = ['Request', 'Understanding', 'Planning', 'Execution', 'Monitoring', 'Validation', 'Recovery', 'Output']
export const NODE_OF = [1, 2, 3, 4, 5, 7]
export const RECOVERY_STAGES = [
  'Error detected',
  'Analysing the failure',
  'Identifying the possible cause',
  'Preparing a correction',
  'Retrying the failed operation',
  'Validating the result',
]