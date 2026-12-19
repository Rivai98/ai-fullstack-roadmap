import { Navigate, Route, Routes } from 'react-router-dom'
import { StoreProvider } from './lib/store.jsx'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Today from './pages/Today.jsx'
import Path from './pages/Path.jsx'
import Projects from './pages/Projects.jsx'
import Sources from './pages/Sources.jsx'
import Apply from './pages/Apply.jsx'
import Dsa from './pages/Dsa.jsx'
import Rules from './pages/Rules.jsx'
import Freelance from './pages/Freelance.jsx'

export default function App() {
  return (
    <StoreProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/day/:i" element={<Home />} />
          <Route path="/today" element={<Today />} />
          <Route path="/path" element={<Path />} />
          <Route path="/path/:n" element={<Path />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/sources" element={<Sources />} />
          <Route path="/apply" element={<Apply />} />
          <Route path="/dsa" element={<Dsa />} />
          <Route path="/rules" element={<Rules />} />
          <Route path="/freelance" element={<Freelance />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </StoreProvider>
  )
}
