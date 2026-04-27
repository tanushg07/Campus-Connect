from app import db
from datetime import datetime
import json

class Post(db.Model):
    __tablename__ = 'posts'
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text, nullable=False)
    required_skills = db.Column(db.Text, default='[]')
    created_by = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    author = db.relationship('User', backref='posts')

    def get_skills(self):
        try:
            return json.loads(self.required_skills)
        except:
            return []

    def to_dict(self):
        return {
            'id': self.id,
            'title': self.title,
            'description': self.description,
            'requiredSkills': self.get_skills(),
            'createdBy': self.created_by,
            'authorName': self.author.name if self.author else 'Unknown',
            'authorBranch': self.author.branch if self.author else '',
            'authorAvatar': self.author.avatar if self.author else '🎓',
            'createdAt': self.created_at.isoformat(),
        }
