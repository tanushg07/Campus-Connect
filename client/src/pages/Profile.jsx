import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import api from '../services/api'

export default function Profile() {
  const { id } = useParams()
  const { user: currentUser } = useAuth()
  const navigate = useNavigate()
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [connecting, setConnecting] = useState(false)

  useEffect(() => {
    api.get('/users/' + id)
      .then(res => setProfile(res.data))
      .catch(() => navigate('/dashboard'))
      .finally(() => setLoading(false))
  }, [id])

  const handleConnect = async () => {
    setConnecting(true)
    try {
      const res = await api.post('/connect/' + id)
      setProfile(p => ({ ...p, isConnected: res.data.connected }))
    } catch (err) { console.error(err) }
    finally { setConnecting(false) }
  }

  const timeAgo = (dateStr) => {
    if (!dateStr) return 'Unknown'
    const diff = Date.now() - new Date(dateStr).getTime()
    const mins = Math.floor(diff / 60000)
    if (mins < 1) return 'Just now'
    if (mins < 60) return mins + 'm ago'
    const hrs = Math.floor(mins / 60)
    if (hrs < 24) return hrs + 'h ago'
    return Math.floor(hrs / 24) + 'd ago'
  }

  const isOwnProfile = currentUser?.id === parseInt(id)

  if (loading) return (
    <div className="max-w-2xl mx-auto space-y-4">
      {[200, 300, 150].map((h, i) => (
        <div key={i} className="glass rounded-2xl shimmer-bg" style={{ height: h }} />
      ))}
    </div>
  )

  if (!profile) return null

  return (
    <div className="max-w-2xl mx-auto">
      <button onClick={() => navigate(-1)} className="text-slate-500 hover:text-white text-sm mb-6 flex items-center gap-2 transition-colors">
        ← Back
      </button>

      {/* Hero card */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="glass rounded-2xl p-6 mb-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at top right, rgba(96,112,242,0.2), transparent 60%)' }} />

        <div className="flex items-start gap-4 relative z-10">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-campus-500 to-accent-pink flex items-center justify-center text-4xl flex-shrink-0">
            {profile.avatar || '🎓'}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h1 className="font-display text-2xl font-700 text-white">{profile.name}</h1>
                <p className="text-slate-400 text-sm mt-0.5">{profile.branch} · {profile.year}</p>
                <p className="text-slate-600 text-xs mt-0.5">Active {timeAgo(profile.lastActive)}</p>
              </div>
              {!isOwnProfile && profile.matchScore != null && (
                <div className="text-right flex-shrink-0">
                  <p className="font-display text-3xl font-700 gradient-text">{profile.matchScore}%</p>
                  <p className="text-slate-500 text-xs">match</p>
                </div>
              )}
            </div>

            {profile.bio && (
              <p className="text-slate-400 text-sm mt-3 leading-relaxed">{profile.bio}</p>
            )}

            <div className="flex gap-2 mt-3">
              {[profile.studyStyle, profile.activityLevel, profile.timePreference].filter(Boolean).map(tag => (
                <span key={tag} className="text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-400 capitalize">{tag}</span>
              ))}
            </div>
          </div>
        </div>

        {!isOwnProfile && (
          <div className="flex gap-3 mt-5">
            <button onClick={handleConnect} disabled={connecting}
              className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all ${
                profile.isConnected
                  ? 'bg-accent-lime/10 border border-accent-lime/30 text-accent-lime hover:bg-accent-lime/15 hover:border-accent-lime/40 hover:text-accent-lime'
                  : 'bg-gradient-to-r from-campus-600 to-campus-500 text-white hover:opacity-90'
              }`}>
              {connecting ? '...' : profile.isConnected ? '✓ Connected' : '+ Connect'}
            </button>
          </div>
        )}

        {isOwnProfile && (
          <button onClick={() => navigate('/profile/edit')}
            className="mt-5 w-full py-2.5 rounded-xl border border-campus-500/30 text-campus-300 text-sm font-medium hover:bg-campus-600/20 transition-all">
            Edit Profile
          </button>
        )}
      </motion.div>

      {/* Interests */}
      {profile.interests?.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="glass rounded-2xl p-6 mb-4">
          <h2 className="font-display text-lg text-white mb-4">Interests</h2>
          <div className="flex flex-wrap gap-2">
            {profile.interests.map(interest => {
              const isCommon = !isOwnProfile && currentUser?.interests?.some(i => i.toLowerCase() === interest.toLowerCase())
              return (
                <span key={interest} className={'interest-chip text-sm ' + (isCommon ? 'matched' : '')}>
                  {isCommon ? '✓ ' : ''}{interest}
                </span>
              )
            })}
          </div>
        </motion.div>
      )}

      {/* Match details */}
      {!isOwnProfile && profile.matchDetails && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="glass rounded-2xl p-6 mb-4">
          <h2 className="font-display text-lg text-white mb-4">Why You Match</h2>

          {profile.matchDetails.commonInterests?.length > 0 && (
            <div className="mb-4">
              <p className="text-slate-500 text-xs uppercase tracking-wider mb-2">Shared Interests</p>
              <div className="flex flex-wrap gap-2">
                {profile.matchDetails.commonInterests.map(i => (
                  <span key={i} className="interest-chip matched text-sm">✓ {i}</span>
                ))}
              </div>
            </div>
          )}

          {profile.matchDetails.vibeMatches?.length > 0 && (
            <div className="mb-4">
              <p className="text-slate-500 text-xs uppercase tracking-wider mb-2">Vibe Matches</p>
              <div className="space-y-1">
                {profile.matchDetails.vibeMatches.map(v => (
                  <div key={v} className="flex items-center gap-2 text-sm text-slate-400">
                    <span className="text-accent-lime">✓</span> {v}
                  </div>
                ))}
              </div>
            </div>
          )}

          {profile.matchDetails.sameBranch && (
            <div className="mb-4">
              <p className="text-slate-500 text-xs uppercase tracking-wider mb-2">Same Branch</p>
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <span className="text-accent-lime">✓</span> Both in {profile.branch}
              </div>
            </div>
          )}
        </motion.div>
      )}

      {/* Icebreakers */}
      {!isOwnProfile && profile.matchDetails?.icebreakers?.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="glass rounded-2xl p-6">
          <h2 className="font-display text-lg text-white mb-4">💬 Icebreakers</h2>
          <div className="space-y-3">
            {profile.matchDetails.icebreakers.map((ice, i) => (
              <div key={i} className="flex gap-3 p-3 rounded-xl bg-white/3 border border-white/5">
                <span className="text-accent-amber text-lg flex-shrink-0">💡</span>
                <p className="text-slate-300 text-sm leading-relaxed">{ice}</p>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  )
}
