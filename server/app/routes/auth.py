from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from app import db, bcrypt
from app.models.user import User
from datetime import datetime
import json

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    name = data.get('name', '').strip()
    email = data.get('email', '').strip().lower()
    password = data.get('password', '')
    branch = data.get('branch', '')
    year = data.get('year', '')
    bio = data.get('bio', '')
    interests = data.get('interests', [])
    studyStyle = data.get('studyStyle', 'solo')
    activityLevel = data.get('activityLevel', 'chill')
    timePreference = data.get('timePreference', 'morning')
    avatar = data.get('avatar', '🎓')

    if not name or not email or not password:
        return jsonify({'error': 'Name, email and password are required'}), 400

    if not email.endswith('@rvu.edu.in'):
        return jsonify({'error': 'Only @rvu.edu.in email addresses are allowed'}), 400

    if User.query.filter_by(email=email).first():
        return jsonify({'error': 'Email already registered'}), 409

    hashed_pw = bcrypt.generate_password_hash(password).decode('utf-8')
    user = User(
        name=name, email=email, password=hashed_pw,
        branch=branch, year=year, bio=bio,
        interests=json.dumps(interests),
        studyStyle=studyStyle, activityLevel=activityLevel,
        timePreference=timePreference, avatar=avatar,
        lastActive=datetime.utcnow()
    )
    db.session.add(user)
    db.session.commit()

    token = create_access_token(identity=str(user.id))
    return jsonify({'token': token, 'user': user.to_dict(include_email=True)}), 201

@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    email = data.get('email', '').strip().lower()
    password = data.get('password', '')

    if not email.endswith('@rvu.edu.in'):
        return jsonify({'error': 'Only @rvu.edu.in email addresses are allowed'}), 400

    user = User.query.filter_by(email=email).first()
    if not user or not bcrypt.check_password_hash(user.password, password):
        return jsonify({'error': 'Invalid email or password'}), 401

    user.lastActive = datetime.utcnow()
    db.session.commit()
    token = create_access_token(identity=str(user.id))
    return jsonify({'token': token, 'user': user.to_dict(include_email=True)}), 200

@auth_bp.route('/me', methods=['GET'])
@jwt_required()
def me():
    user_id = int(get_jwt_identity())
    user = User.query.get(user_id)
    if not user:
        return jsonify({'error': 'User not found'}), 404
    return jsonify(user.to_dict(include_email=True)), 200
