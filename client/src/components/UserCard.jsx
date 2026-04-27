import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import api from '../services/api'

function ScoreRing({ score }) {
  const r = 22
  const circ = 2 * Math.PI * r
  const dash = (score / 100) * circ
  const color = score >= 70 ? '#a3e635' : score >= 40 ? '#6070f2' : '#f472b6'

  return (
    <div className="relative w-14 h-14 flex-shrink-0">
      <svg className="w-14 h-14 -rotate-90" viewBox="0 0 56 56">
        <circle cx="28" cy="28" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="4" />
        <circle cx="28" cy="28" r={r} fill="none" stroke={color} strokeWidth="4"
          strokeDasharray={circ} strokeDashoffset={circ - dash}
          strokeLinecap="round" style={{ transition: 'stroke-dashoffset 1s ease' }} />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-xs font-mono font-600 text-white">{score}%</span>
      </div>
    </div>
  )
}

export default function UserCard({ user, currentUserInterests = [], index = 0 }) {
  const navigate = useNavigate()
  const [connected, setConnected] = useState(user.isConnected)
  const [loading, setLoading] = useState(false)

  const handleConnect = async (e) => {
    e.stopPropagation()
    setLoading(true)
    try {
      const res = await api.post(`/connect/${user.id}`)
      setConnected(res.data.connected)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const timeAgo = (dateStr) => {
    if (!dateStr) return 'Unknown'
    const diff = Date.now() - new Date(dateStr).getTime()
    const mins = Math.floor(diff / 60000)
    if (mins < 1) return 'Just now'
    if (mins < 60) return `${mins}m ago`
    const hrs = Math.floor(mins / 60)
    if (hrs < 24) return `${hrs}h ago`
    return `${Math.floor(hrs / 24)}d ago`
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="glass rounded-2xl p-5 card-hover cursor-pointer group relative overflow-hidden"
      onClick={() => navigate(`/profile/${user.id}`)}
    >
      {/* Glow on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: 'radial-gradient(circle at 50% 0%, rgba(96,112,242,0.08), transparent 60%)' }} />

      {/* Header */}
      <div className="flex items-start justify-between mb-4 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-campus-600 to-accent-pink flex items-center justify-center text-2xl flex-shrink-0 relative">
            {user.avatar || '🎓'}
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-slate-900"
              style={{ background: '#a3e635' }} />
          </div>
          <div>
            <h3 className="font-display font-600 text-white text-base leading-tight">{user.name}</h3>
            <p className="text-slate-500 text-xs mt-0.5">{user.branch} · {user.year}</p>
            <p className="text-slate-600 text-xs">{timeAgo(user.lastActive)}</p>
          </div>
        </div>
        <ScoreRing score={user.matchScore || 0} />
      </div>

      {/* Bio */}
      {user.bio && (
        <p className="text-slate-400 text-sm leading-relaxed mb-4 line-clamp-2">{user.bio}</p>
      )}

      {/* Interests */}
      {user.interests?.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {user.interests.slice(0, 4).map(interest => {
            const isCommon = currentUserInterests.some(i => i.toLowerCase() === interest.toLowerCase())
            return (
              <span key={interest}
                className={`interest-chip ${isCommon ? 'matched' : ''}`}>
                {isCommon && '✓ '}{interest}
              </span>
            )
          })}
          {user.interests.length > 4 && (
            <span className="interest-chip">+{user.interests.length - 4}</span>
          )}
        </div>
      )}

      {/* Vibe tags */}
      <div className="flex gap-2 mb-4 relative z-10">
        {[user.studyStyle, user.activityLevel, user.timePreference].filter(Boolean).map(tag => (
          <span key={tag} className="text-xs px-2 py-0.5 rounded-md bg-white/5 text-slate-500 capitalize">
            {tag}
          </span>
        ))}
      </div>

      {/* Actions */}
      <div className="flex gap-2 relative z-10" onClick={e => e.stopPropagation()}>
        <button onClick={() => navigate(`/profile/${user.id}`)}
          className="flex-1 py-2 rounded-xl bg-campus-600/20 border border-campus-500/30 text-campus-300 text-sm font-medium hover:bg-campus-600/30 transition-all">
          View Profile
        </button>
        <button onClick={handleConnect} disabled={loading}
          className={`flex-1 py-2 rounded-xl text-sm font-medium transition-all ${
            connected
              ? 'bg-accent-lime/10 border border-accent-lime/30 text-accent-lime hover:bg-accent-lime/15 hover:border-accent-lime/40 hover:text-accent-lime'
              : 'bg-gradient-to-r from-campus-600 to-campus-500 text-white hover:from-campus-500 hover:to-campus-400'
          }`}>
          {loading ? '...' : connected ? '✓ Connected' : '+ Connect'}
        </button>
      </div>
    </motion.div>
  )
}
