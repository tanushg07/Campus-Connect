import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import api from '../services/api'
import { useNavigate } from 'react-router-dom'

const SKILL_SUGGESTIONS = ['React', 'Python', 'Node.js', 'Flutter', 'Arduino', 'ML', 'UI/UX', 'Firebase', 'MongoDB', 'IoT', 'Unity', 'Figma']

export default function ProjectFinder() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title: '', description: '', requiredSkills: [] })
  const [skillInput, setSkillInput] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [connectedAuthorIds, setConnectedAuthorIds] = useState(new Set())
  const [connectingAuthorId, setConnectingAuthorId] = useState(null)

  useEffect(() => { fetchData() }, [])

  const fetchData = async () => {
    try {
      const [postsRes, connectionsRes] = await Promise.all([
        api.get('/posts'),
        api.get('/connections'),
      ])
      setPosts(postsRes.data)
      setConnectedAuthorIds(new Set(connectionsRes.data.map(conn => conn.id)))
    } catch (err) { console.error(err) }
    finally { setLoading(false) }
  }

  const handleConnect = async (authorId) => {
    if (!authorId || authorId === user?.id) return

    setConnectingAuthorId(authorId)
    try {
      const res = await api.post('/connect/' + authorId)
      setConnectedAuthorIds(prev => {
        const next = new Set(prev)
        if (res.data.connected) next.add(authorId)
        else next.delete(authorId)
        return next
      })
    } catch (err) {
      console.error(err)
      if (err.response?.status === 401) navigate('/login')
    } finally {
      setConnectingAuthorId(null)
    }
  }

  const addSkill = (skill) => {
    const s = skill.trim()
    if (s && !form.requiredSkills.includes(s)) {
      setForm(f => ({ ...f, requiredSkills: [...f.requiredSkills, s] }))
    }
    setSkillInput('')
  }

  const handleSubmit = async () => {
    if (!form.title || !form.description) return
    setSubmitting(true)
    try {
      const res = await api.post('/posts', form)
      setPosts(p => [res.data, ...p])
      setForm({ title: '', description: '', requiredSkills: [] })
      setShowForm(false)
    } catch (err) { console.error(err) }
    finally { setSubmitting(false) }
  }

  const handleDelete = async (postId) => {
    try {
      await api.delete('/posts/' + postId)
      setPosts(p => p.filter(x => x.id !== postId))
    } catch (err) { console.error(err) }
  }

  const timeAgo = (dateStr) => {
    const diff = Date.now() - new Date(dateStr).getTime()
    const hrs = Math.floor(diff / 3600000)
    if (hrs < 1) return 'just now'
    if (hrs < 24) return hrs + 'h ago'
    return Math.floor(hrs / 24) + 'd ago'
  }

  return (
    <div>
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-700 text-white">Project Finder</h1>
          <p className="text-slate-500 mt-1">Find collaborators or post your idea</p>
        </div>
        <button onClick={() => setShowForm(!showForm)}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-campus-600 to-campus-500 text-white text-sm font-medium hover:opacity-90 transition-all">
          {showForm ? '✕ Cancel' : '+ Post Project'}
        </button>
      </div>

      {/* New post form */}
      <AnimatePresence>
        {showForm && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }} className="overflow-hidden mb-6">
            <div className="glass rounded-2xl p-6 space-y-4">
              <h2 className="font-display text-lg text-white">Post a Project</h2>
              <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })}
                placeholder="Project title..."
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder-slate-600 text-sm transition-all" />
              <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
                placeholder="Describe your project idea and what kind of collaborators you're looking for..."
                rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder-slate-600 text-sm resize-none transition-all" />

              <div>
                <p className="text-slate-400 text-sm mb-2">Required Skills</p>
                <div className="flex flex-wrap gap-2 mb-3">
                  {SKILL_SUGGESTIONS.map(s => (
                    <button key={s} onClick={() => addSkill(s)}
                      className={'interest-chip text-sm cursor-pointer ' + (form.requiredSkills.includes(s) ? 'matched' : '')}>
                      {form.requiredSkills.includes(s) ? '✓ ' : '+ '}{s}
                    </button>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input value={skillInput} onChange={e => setSkillInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && addSkill(skillInput)}
                    placeholder="Custom skill..."
                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white placeholder-slate-600 text-sm transition-all" />
                  <button onClick={() => addSkill(skillInput)}
                    className="px-4 py-2 rounded-xl bg-campus-600/30 border border-campus-500/30 text-campus-300 text-sm">Add</button>
                </div>
              </div>

              {form.requiredSkills.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {form.requiredSkills.map(s => (
                    <span key={s} className="interest-chip matched text-sm cursor-pointer"
                      onClick={() => setForm(f => ({ ...f, requiredSkills: f.requiredSkills.filter(x => x !== s) }))}>
                      {s} ✕
                    </span>
                  ))}
                </div>
              )}

              <button onClick={handleSubmit} disabled={submitting}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-campus-600 to-campus-500 text-white font-medium text-sm hover:opacity-90 transition-all disabled:opacity-50">
                {submitting ? 'Posting...' : 'Post Project'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Posts grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Array(4).fill(0).map((_, i) => (
            <div key={i} className="glass rounded-2xl p-5 space-y-3">
              <div className="h-5 w-3/4 rounded-lg shimmer-bg" />
              <div className="h-3 w-full rounded-lg shimmer-bg" />
              <div className="h-3 w-4/5 rounded-lg shimmer-bg" />
              <div className="flex gap-2">
                <div className="h-6 w-16 rounded-full shimmer-bg" />
                <div className="h-6 w-20 rounded-full shimmer-bg" />
              </div>
            </div>
          ))}
        </div>
      ) : posts.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-5xl mb-4">🚀</p>
          <p className="text-slate-400 font-display text-lg">No projects yet</p>
          <p className="text-slate-600 text-sm mt-1">Be the first to post!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {posts.map((post, i) => (
            <motion.div key={post.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-2xl p-5 card-hover relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-campus-500 to-accent-pink" />

              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-campus-600 to-accent-pink flex items-center justify-center text-sm flex-shrink-0">
                    {post.authorAvatar || '🎓'}
                  </div>
                  <div>
                    <p className="text-white text-xs font-medium">{post.authorName}</p>
                    <p className="text-slate-600 text-xs">{post.authorBranch} · {timeAgo(post.createdAt)}</p>
                  </div>
                </div>
                {post.createdBy === user?.id && (
                  <button onClick={() => handleDelete(post.id)}
                    className="text-slate-600 hover:text-red-400 text-xs transition-colors px-2">✕</button>
                )}
              </div>

              <h3 className="font-display text-lg font-600 text-white mb-2">{post.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4 line-clamp-3">{post.description}</p>

              {post.requiredSkills?.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {post.requiredSkills.map(skill => (
                    <span key={skill} className="interest-chip text-xs">{skill}</span>
                  ))}
                </div>
              )}

              <button
                onClick={() => handleConnect(post.createdBy)}
                disabled={post.createdBy === user?.id || connectingAuthorId === post.createdBy}
                className={`w-full py-2 rounded-xl text-sm font-medium transition-all ${
                  post.createdBy === user?.id
                    ? 'border border-white/10 text-slate-600 cursor-not-allowed'
                    : connectedAuthorIds.has(post.createdBy)
                      ? 'bg-accent-lime/10 border border-accent-lime/30 text-accent-lime hover:bg-accent-lime/15 hover:border-accent-lime/40 hover:text-accent-lime'
                      : 'border border-campus-500/30 text-campus-300 hover:bg-campus-600/20'
                }`}
              >
                {post.createdBy === user?.id
                  ? 'Your Project'
                  : connectingAuthorId === post.createdBy
                    ? '...'
                    : connectedAuthorIds.has(post.createdBy)
                      ? '✓ Connected'
                      : '🤝 Interested — Connect'}
              </button>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
