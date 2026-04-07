from flask import Blueprint, request, jsonify
from database.forum_models import (
    create_post, get_all_posts,
    create_reply, get_replies_for_post
)

forum_bp = Blueprint('forum', __name__)

@forum_bp.route('/post', methods=['POST'])
def post_question():
    try:
        data = request.json
        print("Incoming post data:", data)

        # Only require username and content now
        if 'username' not in data or 'content' not in data:
            return jsonify({"error": "Missing required field: username or content"}), 400

        username = data['username']
        content = data['content']

        # Adjust create_post to accept only username and content
        post_id = create_post(username, content)
        return jsonify({"message": "Post created successfully", "post_id": post_id})
    except Exception as e:
        import traceback
        traceback.print_exc()
        return jsonify({"error": str(e)}), 500

    except Exception as e:
        import traceback
        traceback.print_exc()
        return jsonify({"error": str(e)}), 500


@forum_bp.route('/list', methods=['GET'])
def list_posts():
    try:
        posts = get_all_posts()
        return jsonify({"posts": posts})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@forum_bp.route('/reply', methods=['POST'])
def reply_to_post():
    try:
        data = request.json
        post_id = data['post_id']
        username = data['username']
        reply = data['reply']

        create_reply(post_id, username, reply)
        return jsonify({"message": "Reply added successfully"})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@forum_bp.route('/replies/<int:post_id>', methods=['GET'])
def get_replies(post_id):
    try:
        replies = get_replies_for_post(post_id)
        return jsonify({"replies": replies})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@forum_bp.route('/delete/<int:post_id>', methods=['DELETE'])
def delete_post(post_id):
    try:
        data = request.json
        username = data.get('username')

        if not username:
            return jsonify({"error": "Username required"}), 400

        from database.forum_models import delete_post_by_user

        success = delete_post_by_user(post_id, username)
        if success:
            return jsonify({"message": "Post deleted successfully"}), 200
        else:
            return jsonify({"error": "Unauthorized or post not found"}), 403
    except Exception as e:
        return jsonify({"error": str(e)}), 500
