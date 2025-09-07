from flask import Blueprint, request, jsonify
from models import Topic, db

topic_bp = Blueprint('topic', __name__)

@topic_bp.route('/create_topics', methods=['POST'])
def create_topic():
    data = request.get_json()
    name = data.get('name')

    if not name:
        return jsonify({'error': 'Topic name is required'}), 400

    topic = Topic(name=name)
    db.session.add(topic)
    db.session.commit()

    return jsonify({
        'id': topic.id,
        'name': topic.name
    }), 201

# get all topics of the system
@topic_bp.route('/', methods=['GET'])
def get_topics():
    topics = Topic.query.all()
    return jsonify([{'id': t.id, 'name': t.name} for t in topics]), 200
    