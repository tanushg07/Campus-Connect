import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import api from '../services/api'

const INTERESTS_OPTIONS = ['coding', 'AI/ML', 'web dev', 'gaming', 'music', 'photography',
  'design', 'art', 'robotics', 'IoT', 'data science', 'hackathons', 'fitness', 'dance',
  'books', 'movies', 'motorsport', 'cooking', 'travel']

const AVATARS = ['🎓', '🚀', '💻', '🎵', '🎨', '⚙️', '📊', '💃', '⭐', '🎯', '🔥', '🌙']
const BRANCHES = ['Computer Science', 'Electronics', 'Mechanical', 'Civil', 'Design', 'Data Science', 'Biotechnology']
const YEARS = ['1st Year', '2nd Year', '3rd Year', '4th Year', 'PG 1st Year', 'PG 2nd Year']

export default function EditProfile() {
  const { user, updateUser } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: user?.name || '',
    branch: user?.branch || '',
    year: user?.year || '',
    bio: user?.bio || '',
    interests: user?.interests || [],
    studyStyle: user?.studyStyle || 'solo',
    activityLevel: user?.activityLevel || 'chill',
    timePreference: user?.timePreference || 'morning',
    avatar: user?.avatar || '🎓',
  })
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState(false)
  const [customInterest, setCustomInterest] = useState('')

  const toggleInterest = (interest) => {
    setForm(f => ({
      ...f,
      interests: f.interests.includes(interest)
        ? f.interests.filter(i => i !== interest)
        : [...f.interests, interest]
    }))
  }

  const addCustomInterest = () => {
    const interest = customInterest.trim()
    if (!interest) return

    setForm(f => ({
      ...f,
      interests: f.interests.includes(interest)
        ? f.interests
        : [...f.interests, interest]
    }))
    setCustomInterest('')
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      const res = await api.put('/users/update', form)
      updateUser(res.data)
      setSuccess(true)
      setTimeout(() => navigate('/profile/' + user.id), 1200)
    } catch (err) {
      console.error(err)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <button onClick={() => navigate(-1)} className="text-slate-500 hover:text-white text-sm mb-6 flex items-center gap-2 transition-colors">← Back</button>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-6 space-y-6">
        <h1 className="font-display text-2xl font-700 text-white">Edit Profile</h1>

        {success && (
          <div className="bg-accent-lime/10 border border-accent-lime/30 text-accent-lime rounded-xl px-4 py-3 text-sm">
            ✓ Profile saved! Redirecting...
          </div>
        )}

        {/* Avatar */}
        <div>
          <label className="text-slate-400 text-sm mb-3 block">Avatar</label>
          <div className="flex flex-wrap gap-2">
            {AVATARS.map(av => (
              <button key={av} type="button" onClick={() => setForm({ ...form, avatar: av })}
                className={'w-10 h-10 rounded-xl text-2xl flex items-center justify-center transition-all ' +
                  (form.avatar === av ? 'bg-campus-600/40 border border-campus-500/60 scale-110' : 'bg-white/5 hover:bg-white/10')}>
                {av}
              </button>
            ))}
          </div>
        </div>

        {/* Basic fields */}
        <div className="grid grid-cols-1 gap-4">
          <div>
            <label className="text-slate-400 text-sm mb-1.5 block">Name</label>
            <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm transition-all" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-slate-400 text-sm mb-1.5 block">Branch</label>
              <select value={form.branch} onChange={e => setForm({ ...form, branch: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm">
                <option value="" className="bg-slate-900">Select...</option>
                {BRANCHES.map(b => <option key={b} value={b} className="bg-slate-900">{b}</option>)}
              </select>
            </div>
            <div>
              <label className="text-slate-400 text-sm mb-1.5 block">Year</label>
              <select value={form.year} onChange={e => setForm({ ...form, year: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm">
                <option value="" className="bg-slate-900">Select...</option>
                {YEARS.map(y => <option key={y} value={y} className="bg-slate-900">{y}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="text-slate-400 text-sm mb-1.5 block">Bio</label>
            <textarea value={form.bio} onChange={e => setForm({ ...form, bio: e.target.value })}
              rows={3} placeholder="Tell people about yourself..."
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder-slate-600 text-sm resize-none transition-all" />
          </div>
        </div>

        {/* Interests */}
        <div>
          <label className="text-slate-400 text-sm mb-3 block">Interests</label>
          <div className="flex flex-wrap gap-2">
            {INTERESTS_OPTIONS.map(interest => (
              <button key={interest} type="button" onClick={() => toggleInterest(interest)}
                className={'interest-chip text-sm cursor-pointer ' + (form.interests.includes(interest) ? 'matched' : '')}>
                {form.interests.includes(interest) ? '✓ ' : ''}{interest}
              </button>
            ))}
          </div>
          <div className="mt-4 flex gap-2">
            <input
              value={customInterest}
              onChange={e => setCustomInterest(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && addCustomInterest()}
              placeholder="Add a custom interest..."
              className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder-slate-600 text-sm transition-all"
            />
            <button
              type="button"
              onClick={addCustomInterest}
              className="px-4 py-2.5 rounded-xl bg-campus-600/30 border border-campus-500/30 text-campus-300 text-sm font-medium hover:bg-campus-600/40 transition-all"
            >
              Add
            </button>
          </div>
          {form.interests.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {form.interests.map(interest => (
                <button
                  key={interest}
                  type="button"
                  onClick={() => toggleInterest(interest)}
                  className="interest-chip matched text-sm cursor-pointer"
                >
                  ✓ {interest} ✕
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Vibe */}
        <div className="space-y-4">
          {[
            { key: 'studyStyle', label: 'Study Style', options: [['solo', '🎧 Solo'], ['group', '👥 Group']] },
            { key: 'activityLevel', label: 'Energy Level', options: [['chill', '😌 Chill'], ['active', '⚡ Active']] },
            { key: 'timePreference', label: 'Time Vibe', options: [['morning', '☀️ Morning'], ['night', '🌙 Night']] },
          ].map(({ key, label, options }) => (
            <div key={key}>
              <label className="text-slate-400 text-sm mb-2 block">{label}</label>
              <div className="flex gap-2">
                {options.map(([val, display]) => (
                  <button key={val} type="button" onClick={() => setForm({ ...form, [key]: val })}
                    className={'flex-1 py-2 rounded-xl text-sm font-medium transition-all ' +
                      (form[key] === val ? 'bg-campus-600/30 border border-campus-500/50 text-campus-300' : 'bg-white/5 border border-white/10 text-slate-500 hover:text-white')}>
                    {display}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <button onClick={handleSave} disabled={saving}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-campus-600 to-campus-500 text-white font-medium hover:opacity-90 transition-all disabled:opacity-50">
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </motion.div>
    </div>
  )
}
