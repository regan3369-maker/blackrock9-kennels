import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'
import { AuthProvider } from './context/AuthContext'
import Layout from './components/Layout'
import Loader from './components/Loader'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import Boarding from './pages/Boarding'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import ComingSoon from './pages/ComingSoon'

const later: [string, string][] = [['about', 'About Us'], ['dogs', 'Our Dogs'], ['breeds', 'Breeds'], ['puppies', 'Puppies'], ['bloodlines', 'Bloodlines'], ['services', 'Our Services'], ['gallery', 'Gallery'], ['contact', 'Contact']]

export default function App() {
  const [loading, setLoading] = useState(true)
  useEffect(() => { const t = setTimeout(() => setLoading(false), 1800); return () => clearTimeout(t) }, [])
  return (
    <AuthProvider>
      <AnimatePresence>{loading && <Loader key="loader" />}</AnimatePresence>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="boarding" element={<Boarding />} />
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Login register />} />
            <Route path="dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            {later.map(([p, t]) => <Route key={p} path={p} element={<ComingSoon title={t} />} />)}
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
