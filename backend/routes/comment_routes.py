from flask import Blueprint, request
from database import Session
from models import Comment
from utils.sentiment import analyze

comment_bp = Blueprint("comments", __name__)

@comment_bp.route("/comment", methods=["POST"])
def add_comment():
    session = Session()
    data = request.json

    text = data["text"]
    post_id = data["post_id"]

    sentiment = analyze(text)

    comment = Comment(
        post_id=post_id,
        text=text,
        sentiment=sentiment
    )

    session.add(comment)
    session.commit()

    return {
        "message": "Comment added",
        "sentiment": sentiment
    }