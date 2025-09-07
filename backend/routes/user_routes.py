from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from models import User, Topic, UserTopic

user_bp = Blueprint("user", __name__)

@user_bp.route("/", methods=["GET"])
@jwt_required()
def get_users():
    users = User.query.all()
    return jsonify([{"id": u.id, "name": u.name, "email": u.email} for u in users])

# get user profile
@user_bp.route("/profile", methods=["GET"])
@jwt_required()
def get_profile():
    current_user_id = get_jwt_identity()
    user = User.query.get(current_user_id)
    if not user:
        return jsonify({"msg": "User not found"}), 404


    profile = {
        "id": user.id,
        "name": user.name,
        "email": user.email
    }
    return jsonify(profile), 200

# get user topics
@user_bp.route("/topics", methods=["GET"])
@jwt_required()
def get_user_topics():
    current_user_id = get_jwt_identity()
    user_topics = UserTopic.query.filter_by(user_id=current_user_id).all()
    topics = []
    for ut in user_topics:
        topic = Topic.query.get(ut.topic_id)
        if topic:
            topics.append({
                "id": topic.id,
                "name": topic.name,
                "relation_type": ut.relation_type
            })
    return jsonify(topics), 200