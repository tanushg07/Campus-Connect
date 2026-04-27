from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app import db
from app.models.post import Post
import json

posts_bp = Blueprint('posts', __name__)

@posts_bp.route('/posts', methods=['GET'])
@jwt_required()
def get_posts():
    posts = Post.query.order_by(Post.created_at.desc()).all()
    return jsonify([p.to_dict() for p in posts]), 200

@posts_bp.route('/posts', methods=['POST'])
@jwt_required()
def create_post():
    current_id = int(get_jwt_identity())
    data = request.get_json()
    title = data.get('title','').strip()
    description = data.get('description','').strip()
    required_skills = data.get('requiredSkills', [])
    if not title or not description:
        return jsonify({'error': 'Title and description are required'}), 400
    post = Post(title=title, description=description,
                required_skills=json.dumps(required_skills), created_by=current_id)
    db.session.add(post)
    db.session.commit()
    return jsonify(post.to_dict()), 201

@posts_bp.route('/posts/<int:post_id>', methods=['DELETE'])
@jwt_required()
def delete_post(post_id):
    current_id = int(get_jwt_identity())
    post = Post.query.get_or_404(post_id)
    if post.created_by != current_id:
        return jsonify({'error': 'Unauthorized'}), 403
    db.session.delete(post)
    db.session.commit()
    return jsonify({'message': 'Post deleted'}), 200
