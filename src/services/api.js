import axios from 'axios'

export const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false'
export const client = axios.create({ baseURL: import.meta.env.VITE_API_URL, timeout: 90000 })

/*
  PROPOSED backend contract (not existing yet, to be agreed with the backend team):
  POST /tasks        {prompt, documentIds}  -> {taskId}
  GET  /tasks/{id}   -> {status, currentStep, steps[], error?, recovery?: {status, attempts, confirmed}, output?}
  POST /documents    (multipart)            -> {documentId, status}
  Recovery is shown as REAL only when recovery.confirmed === true.
*/
export async function createTask(payload) {
  if (USE_MOCK) return { taskId: 'demo-' + Date.now(), simulated: true }
  const { data } = await client.post('/tasks', payload)
  return data
}
export async function getTask(id) {
  if (USE_MOCK) return { simulated: true }
  const { data } = await client.get(`/tasks/${id}`)
  return data
}
export const isConfirmedRecovery = (t) => t?.recovery?.confirmed === true