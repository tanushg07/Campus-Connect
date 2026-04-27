from app import db, bcrypt
from app.models.user import User
from app.models.post import Post
import json
from datetime import datetime, timedelta

def seed_data():
    if User.query.count() > 0:
        return

    users_data = [
        {
            'name': 'Aryan Sharma', 'email': 'aryan.sharma@rvu.edu.in',
            'branch': 'Computer Science', 'year': '3rd Year',
            'bio': 'Passionate about AI and open-source. Love hackathons!',
            'interests': ['coding', 'AI/ML', 'hackathons', 'gaming'],
            'studyStyle': 'group', 'activityLevel': 'active', 'timePreference': 'night',
            'avatar': '🚀', 'lastActive': datetime.utcnow() - timedelta(minutes=5)
        },
        {
            'name': 'Priya Nair', 'email': 'priya.nair@rvu.edu.in',
            'branch': 'Electronics', 'year': '2nd Year',
            'bio': 'IoT enthusiast and music lover. Building cool things!',
            'interests': ['IoT', 'music', 'robotics', 'photography'],
            'studyStyle': 'solo', 'activityLevel': 'chill', 'timePreference': 'morning',
            'avatar': '🎵', 'lastActive': datetime.utcnow() - timedelta(hours=2)
        },
        {
            'name': 'Rahul Mehta', 'email': 'rahul.mehta@rvu.edu.in',
            'branch': 'Computer Science', 'year': '3rd Year',
            'bio': 'Full-stack dev by day, gamer by night.',
            'interests': ['coding', 'gaming', 'web dev', 'AI/ML'],
            'studyStyle': 'group', 'activityLevel': 'active', 'timePreference': 'night',
            'avatar': '💻', 'lastActive': datetime.utcnow() - timedelta(minutes=30)
        },
        {
            'name': 'Sneha Patel', 'email': 'sneha.patel@rvu.edu.in',
            'branch': 'Design', 'year': '2nd Year',
            'bio': 'UI/UX designer who loves art and coffee ☕',
            'interests': ['design', 'art', 'music', 'photography'],
            'studyStyle': 'solo', 'activityLevel': 'chill', 'timePreference': 'morning',
            'avatar': '🎨', 'lastActive': datetime.utcnow() - timedelta(hours=1)
        },
        {
            'name': 'Karan Verma', 'email': 'karan.verma@rvu.edu.in',
            'branch': 'Mechanical', 'year': '4th Year',
            'bio': 'Robotics and motorsport fanatic. Building the future!',
            'interests': ['robotics', 'motorsport', 'fitness', 'gaming'],
            'studyStyle': 'group', 'activityLevel': 'active', 'timePreference': 'morning',
            'avatar': '⚙️', 'lastActive': datetime.utcnow() - timedelta(hours=3)
        },
        {
            'name': 'Anjali Singh', 'email': 'anjali.singh@rvu.edu.in',
            'branch': 'Computer Science', 'year': '1st Year',
            'bio': 'Fresh CSE student excited about everything tech!',
            'interests': ['coding', 'web dev', 'music', 'books'],
            'studyStyle': 'group', 'activityLevel': 'chill', 'timePreference': 'morning',
            'avatar': '⭐', 'lastActive': datetime.utcnow() - timedelta(minutes=15)
        },
        {
            'name': 'Dev Krishnan', 'email': 'dev.krishnan@rvu.edu.in',
            'branch': 'Data Science', 'year': '3rd Year',
            'bio': 'Data nerd who turns numbers into stories.',
            'interests': ['AI/ML', 'data science', 'coding', 'fitness'],
            'studyStyle': 'solo', 'activityLevel': 'active', 'timePreference': 'night',
            'avatar': '📊', 'lastActive': datetime.utcnow() - timedelta(hours=5)
        },
        {
            'name': 'Meera Iyer', 'email': 'meera.iyer@rvu.edu.in',
            'branch': 'Electronics', 'year': '4th Year',
            'bio': 'Embedded systems + classical dance = my life.',
            'interests': ['IoT', 'robotics', 'dance', 'photography'],
            'studyStyle': 'solo', 'activityLevel': 'chill', 'timePreference': 'morning',
            'avatar': '💃', 'lastActive': datetime.utcnow() - timedelta(hours=8)
        }
    ]

    pw_hash = bcrypt.generate_password_hash('password123').decode('utf-8')
    created_users = []
    for ud in users_data:
        user = User(
            name=ud['name'], email=ud['email'], password=pw_hash,
            branch=ud['branch'], year=ud['year'], bio=ud['bio'],
            interests=json.dumps(ud['interests']),
            studyStyle=ud['studyStyle'], activityLevel=ud['activityLevel'],
            timePreference=ud['timePreference'], avatar=ud['avatar'],
            lastActive=ud['lastActive']
        )
        db.session.add(user)
        created_users.append(user)
    db.session.commit()

    posts_data = [
        {
            'title': 'AI Chatbot for Campus Events',
            'description': 'Building an NLP-powered chatbot to help students navigate campus events, deadlines, and resources. Looking for ML enthusiasts!',
            'skills': ['Python', 'NLP', 'Flask', 'React'],
            'author_idx': 0
        },
        {
            'title': 'Smart Campus IoT Dashboard',
            'description': 'Creating a real-time dashboard for monitoring campus energy usage using Raspberry Pi sensors. Join us!',
            'skills': ['IoT', 'Python', 'React', 'Arduino'],
            'author_idx': 1
        },
        {
            'title': 'Campus Food Review App',
            'description': 'A Yelp-style app for rating campus canteens and mess food with real-time updates. Need designers and devs!',
            'skills': ['React Native', 'Node.js', 'UI/UX'],
            'author_idx': 2
        },
        {
            'title': 'Student Mental Wellness Platform',
            'description': 'Anonymous peer support platform with mood tracking and resource recommendations. Looking for empathetic builders.',
            'skills': ['React', 'Python', 'Data Analysis', 'Design'],
            'author_idx': 3
        }
    ]

    for pd in posts_data:
        post = Post(
            title=pd['title'], description=pd['description'],
            required_skills=json.dumps(pd['skills']),
            created_by=created_users[pd['author_idx']].id
        )
        db.session.add(post)
    db.session.commit()
    print("✅ Seed data created successfully!")
