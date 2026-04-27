import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import api from '../services/api'
import UserCard from '../components/UserCard'
import SkeletonCard from '../components/SkeletonCard'

const BRANCHES = ['Computer Science', 'Electronics', 'Mechanical', 'Civil', 'Design', 'Data Science', 'Biotechnology']
const YEARS = ['1st Year', '2nd Year', '3rd Year', '4th Year']

export default function Dashboard() {
  const { user } = useAuth()
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [branch, setBranch] = useState('')
  const [year, setYear] = useState('')

  useEffect(() => { fetchUsers() }, [branch, year])

  const fetchUsers = async () => {
    setLoading(true)
    try {
      const params = {}
      if (branch) params.branch = branch
      if (year) params.year = year
      const res = await api.get('/users', { params })
      setUsers(res.data)
    } catch (err) { console.error(err) }
    finally { setLoading(false) }
  }

  const filtered = users.filter(u =>
    search === '' ||
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.interests?.some(i => i.toLowerCase().includes(search.toLowerCase()))
  )

  const topMatch = filtered.length > 0 ? filtered[0] : null

  return (
    <div>
      <div className="mb-8">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-campus-400 text-sm font-mono mb-1">Good vibes only ✦</p>
          <h1 className="font-display text-3xl font-700 text-white">Hey, {user?.name?.split(' ')[0]} 👋</h1>
          <p className="text-slate-500 mt-1">{filtered.length} students found · sorted by match</p>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
        className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: 'Total Students', value: users.length, icon: '👥' },
          { label: 'Top Match', value: topMatch ? topMatch.matchScore + '%' : '—', icon: '✦' },
          { label: 'Your Interests', value: user?.interests?.length || 0, icon: '🎯' },
        ].map(stat => (
          <div key={stat.label} className="glass rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-lg">{stat.icon}</span>
              <span className="text-slate-500 text-xs">{stat.label}</span>
            </div>
            <p className="font-display text-2xl font-700 gradient-text">{stat.value}</p>
          </div>
        ))}
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}
        className="flex flex-wrap gap-3 mb-8">
        <div className="flex-1 min-w-48 relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 text-sm">⌕</span>
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search by name or interest..."
            className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-white placeholder-slate-600 text-sm transition-all" />
        </div>
        <select value={branch} onChange={e => setBranch(e.target.value)}
          className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-slate-400 text-sm min-w-36">
          <option value="" className="bg-slate-900">All Branches</option>
          {BRANCHES.map(b => <option key={b} value={b} className="bg-slate-900">{b}</option>)}
        </select>
        <select value={year} onChange={e => setYear(e.target.value)}
          className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-slate-400 text-sm min-w-36">
          <option value="" className="bg-slate-900">All Years</option>
          {YEARS.map(y => <option key={y} value={y} className="bg-slate-900">{y}</option>)}
        </select>
        {(branch || year || search) && (
          <button onClick={() => { setSearch(''); setBranch(''); setYear('') }}
            className="px-4 py-2.5 rounded-xl border border-red-500/30 text-red-400 text-sm hover:bg-red-500/10 transition-all">Clear</button>
        )}
      </motion.div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {Array(6).fill(0).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-5xl mb-4">🔍</p>
          <p className="text-slate-400 text-lg font-display">No students found</p>
          <p className="text-slate-600 text-sm mt-1">Try adjusting your filters</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((u, i) => (
            <UserCard key={u.id} user={u} currentUserInterests={user?.interests || []} index={i} />
          ))}
        </div>
      )}
    </div>
  )
}
