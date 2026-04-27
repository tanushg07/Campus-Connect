import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'

const ROOM_ICONS = {
  coding: '💻', 'ai/ml': '🤖', 'web dev': '🌐', gaming: '🎮', music: '🎵',
  photography: '📸', design: '🎨', art: '🖌️', robotics: '🤖', iot: '📡',
  'data science': '📊', hackathons: '⚡', fitness: '💪', dance: '💃',
  books: '📚', movies: '🎬', motorsport: '🏎️', cooking: '👨‍🍳', travel: '✈️',
}

export default function Rooms() {
  const [rooms, setRooms] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeRoom, setActiveRoom] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    api.get('/rooms')
      .then(res => setRooms(res.data))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-700 text-white">Interest Rooms</h1>
        <p className="text-slate-500 mt-1">Find students who share your passions</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
          {Array(8).fill(0).map((_, i) => (
            <div key={i} className="glass rounded-2xl p-5 shimmer-bg h-32" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Room list */}
          <div className="lg:col-span-1 space-y-2">
            {rooms.map((room, i) => (
              <motion.button key={room.interest} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                onClick={() => setActiveRoom(room)}
                className={'w-full flex items-center justify-between p-4 rounded-xl transition-all text-left ' +
                  (activeRoom?.interest === room.interest
                    ? 'bg-campus-600/20 border border-campus-500/30'
                    : 'glass hover:bg-white/5')}>
                <div className="flex items-center gap-3">
                  <span className="text-xl">{ROOM_ICONS[room.interest] || '✦'}</span>
                  <div>
                    <p className="text-white text-sm font-medium capitalize">{room.interest}</p>
                    <p className="text-slate-500 text-xs">{room.count} member{room.count !== 1 ? 's' : ''}</p>
                  </div>
                </div>
                <div className="flex -space-x-1">
                  {room.members.slice(0, 3).map(m => (
                    <div key={m.id} className="w-6 h-6 rounded-full bg-gradient-to-br from-campus-600 to-accent-pink flex items-center justify-center text-xs border border-slate-900">
                      {m.avatar || '🎓'}
                    </div>
                  ))}
                </div>
              </motion.button>
            ))}
          </div>

          {/* Room members */}
          <div className="lg:col-span-2">
            {activeRoom ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} key={activeRoom.interest}>
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-3xl">{ROOM_ICONS[activeRoom.interest] || '✦'}</span>
                  <div>
                    <h2 className="font-display text-xl font-700 text-white capitalize">{activeRoom.interest}</h2>
                    <p className="text-slate-500 text-sm">{activeRoom.count} students into this</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeRoom.members.map((member, i) => (
                    <motion.div key={member.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.06 }}
                      className="glass rounded-xl p-4 flex items-center gap-3 cursor-pointer hover:bg-white/5 transition-all"
                      onClick={() => navigate('/profile/' + member.id)}>
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-campus-600 to-accent-pink flex items-center justify-center text-xl flex-shrink-0">
                        {member.avatar || '🎓'}
                      </div>
                      <div className="min-w-0">
                        <p className="text-white text-sm font-medium truncate">{member.name}</p>
                        <p className="text-slate-500 text-xs truncate">{member.branch} · {member.year}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <div className="flex flex-col items-center justify-center h-64 glass rounded-2xl">
                <span className="text-5xl mb-3">👈</span>
                <p className="text-slate-400 font-display">Select a room to explore</p>
                <p className="text-slate-600 text-sm mt-1">See who shares your interests</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
