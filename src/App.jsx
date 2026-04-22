import { Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Investors from './pages/Investors'
import Opportunities from './pages/Opportunities'
import AIMatching from './pages/AIMatching'

export default function App() {
  return (
    <div className="flex h-screen overflow-hidden bg-pif-dark">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <Routes>
          <Route path="/"             element={<Dashboard />} />
          <Route path="/investors"    element={<Investors />} />
          <Route path="/opportunities" element={<Opportunities />} />
          <Route path="/matching"     element={<AIMatching />} />
        </Routes>
      </main>
    </div>
  )
}
