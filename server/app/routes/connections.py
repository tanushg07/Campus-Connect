from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app import db
from app.models.connection import Connection
from app.models.user import User

connections_bp = Blueprint('connections', __name__)

@connections_bp.route('/connect/<int:target_id>', methods=['POST'])
@jwt_required()
def connect(target_id):
    current_id = int(get_jwt_identity())
    if current_id == target_id:
        return jsonify({'error': 'Cannot connect with yourself'}), 400
    existing = Connection.query.filter_by(user_id=current_id, connected_user_id=target_id).first()
    if existing:
        db.session.delete(existing)
        db.session.commit()
        return jsonify({'message': 'Disconnected', 'connected': False}), 200
    conn = Connection(user_id=current_id, connected_user_id=target_id)
    db.session.add(conn)
    db.session.commit()
    return jsonify({'message': 'Connected!', 'connected': True}), 201

@connections_bp.route('/connections', methods=['GET'])
@jwt_required()
def get_connections():
    current_id = int(get_jwt_identity())
    conns = Connection.query.filter_by(user_id=current_id).all()
    result = []
    for c in conns:
        user = User.query.get(c.connected_user_id)
        if user:
            result.append(user.to_dict())
    return jsonify(result), 200
