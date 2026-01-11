from flask import Blueprint, request
from database import Session
from models import BlogPost

blog_bp = Blueprint("blog", __name__)

@blog_bp.route("/create", methods=["POST"])
def create_post():
    session = Session()
    data = request.json
    post = BlogPost(
        title=data["title"],
        content=data["content"],
        tags=",".join(data["tags"])
    )
    session.add(post)
    session.commit()
    return {"message": "Post created"}

@blog_bp.route("/posts", methods=["GET"])
def get_posts():
    session = Session()
    result = session.query(BlogPost).all()
    return [{"id": p.id, "title": p.title, "content": p.content} for p in result]
