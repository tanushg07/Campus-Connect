# 🎓 Campus Connect

A college-only platform that connects students based on shared interests and compatibility.

## 🚀 Quick Start

### Backend (Flask)
```bash
cd server
pip install -r requirements.txt
python run.py
```
Server runs at: http://localhost:5000

### Frontend (React + Vite)
```bash
cd client
npm install
npm run dev
```
App runs at: http://localhost:5173

## 🔑 Demo Credentials
- Email: `aryan.sharma@rvu.edu.in`
- Password: `password123`

(All seeded users have password: `password123`)

## ✨ Features
- JWT Auth restricted to @rvu.edu.in emails
- Smart matching algorithm (interests + vibe)
- Interest-based Rooms
- Project Finder with skill tags
- Connect/Squad system across profile, discover, and project cards
- Profile shortcut at `/me` and profile pages with icebreakers
- Edit Profile supports custom interests and removable interest chips
- Skeleton loaders & Framer Motion animations

## 📁 Structure
```
campus-connect/
├── server/          # Flask + SQLite backend
│   ├── app/
│   │   ├── models/  # SQLAlchemy models
│   │   ├── routes/  # API endpoints
│   │   └── utils/   # Matching + seed
│   ├── requirements.txt
│   └── run.py
└── client/          # React + Vite frontend
    └── src/
        ├── pages/
        ├── components/
        ├── context/
        └── services/
```
