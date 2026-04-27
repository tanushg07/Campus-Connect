from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app import db, bcrypt
from app.models.user import User
from app.models.connection import Connection
from app.utils.matching import compute_match
from datetime import datetime
import json

users_bp = Blueprint('users', __name__)

@users_bp.route('/users/me', methods=['GET'])
@jwt_required()
def get_me():
    current_id = int(get_jwt_identity())
    user = User.query.get_or_404(current_id)
    return jsonify(user.to_dict(include_email=True)), 200

@users_bp.route('/users', methods=['GET'])
@jwt_required()
def get_users():
    current_id = int(get_jwt_identity())
    search = request.args.get('search', '').lower()
    branch_filter = request.args.get('branch', '')
    year_filter = request.args.get('year', '')

    query = User.query.filter(User.id != current_id)
    if branch_filter:
        query = query.filter(User.branch == branch_filter)
    if year_filter:
        query = query.filter(User.year == year_filter)

    users = query.all()
    current_user = User.query.get(current_id)

    if search:
        users = [u for u in users if search in u.name.lower() or
                 any(search in i.lower() for i in u.get_interests())]

    connected_ids = {c.connected_user_id for c in Connection.query.filter_by(user_id=current_id).all()}

    result = []
    for u in users:
        d = u.to_dict()
        score, details = compute_match(current_user, u)
        d['matchScore'] = score
        d['matchDetails'] = details
        d['isConnected'] = u.id in connected_ids
        result.append(d)

    result.sort(key=lambda x: x['matchScore'], reverse=True)
    return jsonify(result), 200

@users_bp.route('/users/<int:user_id>', methods=['GET'])
@jwt_required()
def get_user(user_id):
    current_id = int(get_jwt_identity())
    user = User.query.get_or_404(user_id)
    current_user = User.query.get(current_id)
    d = user.to_dict(include_email=(user_id == current_id))
    score, details = compute_match(current_user, user)
    d['matchScore'] = score
    d['matchDetails'] = details
    is_connected = Connection.query.filter_by(user_id=current_id, connected_user_id=user_id).first() is not None
    d['isConnected'] = is_connected
    return jsonify(d), 200

@users_bp.route('/users/update', methods=['PUT'])
@jwt_required()
def update_user():
    current_id = int(get_jwt_identity())
    user = User.query.get(current_id)
    data = request.get_json()
    fields = ['name','branch','year','bio','studyStyle','activityLevel','timePreference','avatar']
    for f in fields:
        if f in data:
            setattr(user, f, data[f])
    if 'interests' in data:
        user.interests = json.dumps(data['interests'])
    user.lastActive = datetime.utcnow()
    db.session.commit()
    return jsonify(user.to_dict(include_email=True)), 200

@users_bp.route('/match', methods=['GET'])
@jwt_required()
def get_matches():
    current_id = int(get_jwt_identity())
    current_user = User.query.get(current_id)
    users = User.query.filter(User.id != current_id).all()
    result = []
    for u in users:
        score, details = compute_match(current_user, u)
        d = u.to_dict()
        d['matchScore'] = score
        d['matchDetails'] = details
        result.append(d)
    result.sort(key=lambda x: x['matchScore'], reverse=True)
    return jsonify(result[:10]), 200

@users_bp.route('/rooms', methods=['GET'])
@jwt_required()
def get_rooms():
    users = User.query.all()
    rooms = {}
    for user in users:
        for interest in user.get_interests():
            category = interest.lower()
            if category not in rooms:
                rooms[category] = []
            rooms[category].append(user.to_dict())
    result = [{'interest': k, 'members': v, 'count': len(v)} for k, v in rooms.items() if len(v) >= 1]
    result.sort(key=lambda x: x['count'], reverse=True)
    return jsonify(result), 200
