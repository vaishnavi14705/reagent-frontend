import { Routes, Route } from 'react-router-dom'
import Layout from '@/components/layout/Layout'
import Overview from '@/pages/Overview'
import Workspace from '@/pages/Workspace'
import Tasks from '@/pages/Tasks'
import Documents from '@/pages/Documents'
import History from '@/pages/History'
import Recovery from '@/pages/Recovery'
import Settings from '@/pages/Settings'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Overview />} />
        <Route path="/workspace" element={<Workspace />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/documents" element={<Documents />} />
        <Route path="/history" element={<History />} />
        <Route path="/recovery" element={<Recovery />} />
        <Route path="/settings" element={<Settings />} />
      </Route>
    </Routes>
  )
}
