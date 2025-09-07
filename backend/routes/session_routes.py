from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app import db
from models import Session

session_bp = Blueprint("session", __name__)

@session_bp.route("/book", methods=["POST"])
@jwt_required()
def book_session():
    data = request.get_json()
    current_user = get_jwt_identity()
    new_session = Session(
        teacher_id=data["teacher_id"],
        learner_id=current_user,
        topic_id=data["topic_id"],
        slot_start=data["slot_start"],
        slot_end=data["slot_end"]
    )
    db.session.add(new_session)
    db.session.commit()
    return jsonify({"msg": "Session booked"}), 201