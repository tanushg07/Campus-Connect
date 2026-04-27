import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'

export default function Connections() {
  const [connections, setConnections] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    api.get('/connections').then(res => setConnections(res.data)).catch(console.error).finally(() => setLoading(false))
  }, [])

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-700 text-white">Your <span className="gradient-text">Squad</span></h1>
        <p className="text-slate-500 mt-1">{connections.length} connections made</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(3)].map((_, i) => <div key={i} className="glass rounded-2xl h-24 shimmer-bg" />)}
        </div>
      ) : connections.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-5xl mb-4">🌐</div>
          <p className="text-slate-400 font-display text-lg">No connections yet</p>
          <p className="text-slate-600 text-sm mt-1">Head to Discover to find your people</p>
          <button onClick={() => navigate('/dashboard')}
            className="mt-4 px-6 py-2.5 rounded-xl bg-gradient-to-r from-campus-600 to-campus-500 text-white text-sm font-medium hover:opacity-90 transition-all">
            Discover People →
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {connections.map((conn, i) => (
            <motion.div key={conn.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="glass rounded-2xl p-5 card-hover cursor-pointer" onClick={() => navigate(`/profile/${conn.id}`)}>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-campus-600 to-accent-pink flex items-center justify-center text-2xl">
                  {conn.avatar || '🎓'}
                </div>
                <div>
                  <h3 className="font-display font-600 text-white">{conn.name}</h3>
                  <p className="text-slate-500 text-xs">{conn.branch} · {conn.year}</p>
                </div>
                <div className="ml-auto">
                  <div className="w-2.5 h-2.5 rounded-full bg-accent-lime" />
                </div>
              </div>
              {conn.bio && <p className="text-slate-400 text-sm line-clamp-2 mb-3">{conn.bio}</p>}
              <div className="flex flex-wrap gap-1.5">
                {conn.interests?.slice(0, 3).map(i => (
                  <span key={i} className="interest-chip text-xs">{i}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
