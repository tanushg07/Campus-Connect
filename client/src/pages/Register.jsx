import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'

const INTERESTS_OPTIONS = ['coding', 'AI/ML', 'web dev', 'gaming', 'music', 'photography',
  'design', 'art', 'robotics', 'IoT', 'data science', 'hackathons', 'fitness', 'dance',
  'books', 'movies', 'motorsport', 'photography', 'cooking', 'travel']

const AVATARS = ['🎓', '🚀', '💻', '🎵', '🎨', '⚙️', '📊', '💃', '⭐', '🎯', '🔥', '🌙']

const BRANCHES = ['Computer Science', 'Electronics', 'Mechanical', 'Civil', 'Design', 'Data Science', 'Biotechnology', 'Physics', 'Mathematics', 'Business']
const YEARS = ['1st Year', '2nd Year', '3rd Year', '4th Year', 'PG 1st Year', 'PG 2nd Year']

export default function Register() {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    name: '', email: '', password: '',
    branch: '', year: '', bio: '',
    interests: [], studyStyle: 'solo', activityLevel: 'chill', timePreference: 'morning',
    avatar: '🎓'
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()

  const toggleInterest = (interest) => {
    setForm(f => ({
      ...f,
      interests: f.interests.includes(interest)
        ? f.interests.filter(i => i !== interest)
        : [...f.interests, interest]
    }))
  }

  const handleSubmit = async () => {
    setError('')
    setLoading(true)
    try {
      await register(form)
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed')
      setStep(1)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden py-8"
      style={{ background: 'var(--campus-bg)' }}>
      <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full opacity-15 blur-3xl"
        style={{ background: 'radial-gradient(circle, #f472b6, transparent)' }} />
      <div className="absolute bottom-1/4 left-1/4 w-80 h-80 rounded-full opacity-15 blur-3xl"
        style={{ background: 'radial-gradient(circle, #22d3ee, transparent)' }} />

      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-lg mx-4">

        <div className="text-center mb-6">
          <div className="inline-flex w-14 h-14 rounded-2xl bg-gradient-to-br from-campus-500 to-accent-pink items-center justify-center text-2xl mb-3 glow">✦</div>
          <h1 className="font-display text-2xl font-700 text-white">Join Campus Connect</h1>
          <p className="text-slate-500 text-sm mt-1">Find your people at RVU</p>
        </div>

        {/* Step indicator */}
        <div className="flex gap-2 mb-6">
          {[1, 2, 3].map(s => (
            <div key={s} className={`flex-1 h-1 rounded-full transition-all ${s <= step ? 'bg-gradient-to-r from-campus-500 to-accent-pink' : 'bg-white/10'}`} />
          ))}
        </div>

        <div className="glass rounded-2xl p-6">
          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl px-4 py-3 text-sm mb-4">{error}</div>
          )}

          {/* Step 1: Basic info */}
          {step === 1 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
              <h2 className="font-display text-lg text-white">Basic Info</h2>
              <div>
                <label className="text-slate-400 text-sm mb-1.5 block">Full Name</label>
                <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder-slate-600 text-sm transition-all" />
              </div>
              <div>
                <label className="text-slate-400 text-sm mb-1.5 block">College Email</label>
                <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                  placeholder="you@rvu.edu.in" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder-slate-600 text-sm transition-all" />
              </div>
              <div>
                <label className="text-slate-400 text-sm mb-1.5 block">Password</label>
                <input type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })}
                  placeholder="Min 6 characters" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder-slate-600 text-sm transition-all" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 text-sm mb-1.5 block">Branch</label>
                  <select value={form.branch} onChange={e => setForm({ ...form, branch: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm transition-all">
                    <option value="" className="bg-slate-900">Select...</option>
                    {BRANCHES.map(b => <option key={b} value={b} className="bg-slate-900">{b}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-slate-400 text-sm mb-1.5 block">Year</label>
                  <select value={form.year} onChange={e => setForm({ ...form, year: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm transition-all">
                    <option value="" className="bg-slate-900">Select...</option>
                    {YEARS.map(y => <option key={y} value={y} className="bg-slate-900">{y}</option>)}
                  </select>
                </div>
              </div>
              <button onClick={() => {
                if (!form.name || !form.email || !form.password) return setError('Fill all required fields')
                if (!form.email.endsWith('@rvu.edu.in')) return setError('Use your @rvu.edu.in email')
                setError(''); setStep(2)
              }} className="w-full py-2.5 rounded-xl bg-gradient-to-r from-campus-600 to-campus-500 text-white font-medium text-sm hover:opacity-90 transition-all">
                Next →
              </button>
            </motion.div>
          )}

          {/* Step 2: Interests */}
          {step === 2 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
              <h2 className="font-display text-lg text-white">Your Interests</h2>
              <p className="text-slate-500 text-sm">Pick at least 2 to improve matching</p>
              <div className="flex flex-wrap gap-2 max-h-56 overflow-y-auto pr-1">
                {INTERESTS_OPTIONS.map(interest => (
                  <button key={interest} onClick={() => toggleInterest(interest)}
                    className={`interest-chip text-sm cursor-pointer transition-all ${form.interests.includes(interest) ? 'matched' : ''}`}>
                    {form.interests.includes(interest) ? '✓ ' : ''}{interest}
                  </button>
                ))}
              </div>
              <div>
                <label className="text-slate-400 text-sm mb-1.5 block">Bio <span className="text-slate-600">(optional)</span></label>
                <textarea value={form.bio} onChange={e => setForm({ ...form, bio: e.target.value })}
                  placeholder="Tell people about yourself..." rows={2}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder-slate-600 text-sm resize-none transition-all" />
              </div>
              <div className="flex gap-3">
                <button onClick={() => setStep(1)} className="flex-1 py-2.5 rounded-xl border border-white/10 text-slate-400 text-sm hover:bg-white/5 transition-all">← Back</button>
                <button onClick={() => setStep(3)} className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-campus-600 to-campus-500 text-white font-medium text-sm hover:opacity-90 transition-all">Next →</button>
              </div>
            </motion.div>
          )}

          {/* Step 3: Vibe + Avatar */}
          {step === 3 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
              <h2 className="font-display text-lg text-white">Your Vibe</h2>

              <div>
                <label className="text-slate-400 text-sm mb-2 block">Pick your avatar</label>
                <div className="flex flex-wrap gap-2">
                  {AVATARS.map(av => (
                    <button key={av} onClick={() => setForm({ ...form, avatar: av })}
                      className={`w-10 h-10 rounded-xl text-2xl flex items-center justify-center transition-all ${form.avatar === av ? 'bg-campus-600/40 border border-campus-500/60 scale-110' : 'bg-white/5 hover:bg-white/10'}`}>
                      {av}
                    </button>
                  ))}
                </div>
              </div>

              {[
                { key: 'studyStyle', label: 'Study Style', options: ['solo', 'group'] },
                { key: 'activityLevel', label: 'Energy Level', options: ['chill', 'active'] },
                { key: 'timePreference', label: 'Time Vibe', options: ['morning', 'night'] }
              ].map(({ key, label, options }) => (
                <div key={key}>
                  <label className="text-slate-400 text-sm mb-2 block">{label}</label>
                  <div className="flex gap-2">
                    {options.map(opt => (
                      <button key={opt} onClick={() => setForm({ ...form, [key]: opt })}
                        className={`flex-1 py-2 rounded-xl text-sm font-medium capitalize transition-all ${form[key] === opt ? 'bg-campus-600/30 border border-campus-500/50 text-campus-300' : 'bg-white/5 border border-white/10 text-slate-500 hover:text-white'}`}>
                        {opt === 'solo' ? '🎧 Solo' : opt === 'group' ? '👥 Group' : opt === 'chill' ? '😌 Chill' : opt === 'active' ? '⚡ Active' : opt === 'morning' ? '☀️ Morning' : '🌙 Night'}
                      </button>
                    ))}
                  </div>
                </div>
              ))}

              <div className="flex gap-3 pt-2">
                <button onClick={() => setStep(2)} className="flex-1 py-2.5 rounded-xl border border-white/10 text-slate-400 text-sm hover:bg-white/5 transition-all">← Back</button>
                <button onClick={handleSubmit} disabled={loading}
                  className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-campus-600 to-accent-pink text-white font-medium text-sm hover:opacity-90 transition-all disabled:opacity-50">
                  {loading ? 'Creating...' : '🚀 Join Campus'}
                </button>
              </div>
            </motion.div>
          )}

          <p className="text-center text-slate-500 text-sm mt-4">
            Already have an account?{' '}
            <Link to="/login" className="text-campus-400 hover:text-campus-300">Sign in</Link>
          </p>
        </div>
      </motion.div>
    </div>
  )
}
