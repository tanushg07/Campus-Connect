from app import db
from datetime import datetime
import json

class User(db.Model):
    __tablename__ = 'users'
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(150), unique=True, nullable=False)
    password = db.Column(db.String(256), nullable=False)
    branch = db.Column(db.String(100), default='')
    year = db.Column(db.String(20), default='')
    bio = db.Column(db.Text, default='')
    interests = db.Column(db.Text, default='[]')
    studyStyle = db.Column(db.String(50), default='solo')
    activityLevel = db.Column(db.String(50), default='chill')
    timePreference = db.Column(db.String(50), default='morning')
    lastActive = db.Column(db.DateTime, default=datetime.utcnow)
    avatar = db.Column(db.String(10), default='🎓')

    connections_made = db.relationship('Connection', foreign_keys='Connection.user_id', backref='requester', lazy=True)

    def get_interests(self):
        try:
            return json.loads(self.interests)
        except:
            return []

    def to_dict(self, include_email=False):
        data = {
            'id': self.id,
            'name': self.name,
            'branch': self.branch,
            'year': self.year,
            'bio': self.bio,
            'interests': self.get_interests(),
            'studyStyle': self.studyStyle,
            'activityLevel': self.activityLevel,
            'timePreference': self.timePreference,
            'lastActive': self.lastActive.isoformat() if self.lastActive else None,
            'avatar': self.avatar,
        }
        if include_email:
            data['email'] = self.email
        return data
