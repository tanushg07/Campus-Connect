import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../context/AuthContext'

const navItems = [
  { to: '/dashboard', icon: '⚡', label: 'Discover' },
  { to: '/rooms', icon: '🏠', label: 'Rooms' },
  { to: '/projects', icon: '🚀', label: 'Projects' },
  { to: '/connections', icon: '🤝', label: 'My Squad' },
  { to: '/me', icon: '👤', label: 'Profile' },
]

export default function Layout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleLogout = () => { logout(); navigate('/login') }

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--bg)' }}>
      <aside className="hidden md:flex flex-col w-64 min-h-screen sticky top-0 h-screen border-r" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
        <div className="p-6 border-b" style={{ borderColor: 'var(--border)' }}>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-lg">⚡</div>
            <div>
              <div className="font-bold text-white text-sm tracking-tight">Campus Connect</div>
              <div className="text-xs" style={{ color: 'var(--text-muted)' }}>RVU • Find Your Vibe</div>
            </div>
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map(item => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${isActive ? 'bg-indigo-500/15 text-indigo-400 border border-indigo-500/20' : 'text-gray-400 hover:text-white hover:bg-white/5'}`
            }>
              <span className="text-lg">{item.icon}</span>{item.label}
            </NavLink>
          ))}
        </nav>
        <div className="p-4 border-t" style={{ borderColor: 'var(--border)' }}>
          <div className="flex items-center gap-3 px-4 py-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white text-sm font-bold">
              {user?.name?.[0]?.toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-white truncate">{user?.name}</div>
              <div className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>{user?.branch}</div>
            </div>
            <button onClick={handleLogout} className="text-gray-500 hover:text-red-400 transition-colors" title="Logout">↩</button>
          </div>
        </div>
      </aside>

      <div className="md:hidden fixed top-0 left-0 right-0 z-40 border-b px-4 py-3 flex items-center justify-between" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-sm">⚡</div>
          <span className="font-bold text-white text-sm">Campus Connect</span>
        </div>
        <button onClick={() => setMobileOpen(!mobileOpen)} className="text-gray-400 text-xl">☰</button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ x: -300 }} animate={{ x: 0 }} exit={{ x: -300 }} className="md:hidden fixed inset-0 z-50 flex">
            <div className="w-64 min-h-full p-4 space-y-1" style={{ background: 'var(--surface)' }}>
              <div className="flex justify-between items-center mb-6 px-4 pt-2">
                <span className="font-bold text-white">Menu</span>
                <button onClick={() => setMobileOpen(false)} className="text-gray-400">✕</button>
              </div>
              {navItems.map(item => (
                <NavLink key={item.to} to={item.to} onClick={() => setMobileOpen(false)}
                  className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${isActive ? 'bg-indigo-500/15 text-indigo-400' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
                  <span>{item.icon}</span>{item.label}
                </NavLink>
              ))}
              <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 w-full mt-4 transition-all">↩ Logout</button>
            </div>
            <div className="flex-1 bg-black/50" onClick={() => setMobileOpen(false)} />
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1 overflow-y-auto mt-14 md:mt-0">
        <Outlet />
      </main>
    </div>
  )
}
