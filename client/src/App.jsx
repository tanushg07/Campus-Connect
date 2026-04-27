import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Profile from './pages/Profile'
import EditProfile from './pages/EditProfile'
import ProjectFinder from './pages/ProjectFinder'
import Rooms from './pages/Rooms'
import Connections from './pages/Connections'
import Layout from './components/Layout'

function PrivateRoute({ children }) {
  const { user, loading } = useAuth()
  if (loading) return (
    <div className="min-h-screen flex items-center justify-center mesh-bg" style={{background:'var(--campus-bg)'}}>
      <div className="text-center">
        <div className="text-5xl mb-4 animate-float">🎓</div>
        <p className="text-campus-400 font-display text-lg">Loading Campus Connect...</p>
      </div>
    </div>
  )
  return user ? children : <Navigate to="/login" replace />
}

function MyProfileRoute() {
  const { user } = useAuth()
  return user ? <Navigate to={`/profile/${user.id}`} replace /> : <Navigate to="/dashboard" replace />
}

function PublicRoute({ children }) {
  const { user, loading } = useAuth()
  if (loading) return null
  return !user ? children : <Navigate to="/dashboard" replace />
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
          <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
          <Route element={<PrivateRoute><Layout /></PrivateRoute>}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/me" element={<MyProfileRoute />} />
            <Route path="/profile/:id" element={<Profile />} />
            <Route path="/profile/edit" element={<EditProfile />} />
            <Route path="/projects" element={<ProjectFinder />} />
            <Route path="/rooms" element={<Rooms />} />
            <Route path="/connections" element={<Connections />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
