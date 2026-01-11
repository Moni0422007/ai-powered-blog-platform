from flask import Blueprint, request
from rank_bm25 import BM25Okapi
from database import Session
from models import BlogPost

search_bp = Blueprint("search", __name__)

def build_index(posts):
    tokenized = [p.content.lower().split() for p in posts]
    return BM25Okapi(tokenized)

@search_bp.route("/search", methods=["POST"])
def search_posts():
    query = request.json["query"]
    session = Session()

    posts = session.query(BlogPost).all()
    contents = [p.content for p in posts]

    bm25 = build_index(posts)
    scores = bm25.get_scores(query.lower().split())

    sorted_posts = sorted(
        zip(scores, posts), key=lambda x: x[0], reverse=True
    )

    return [{"title": p.title, "score": s} for s, p in sorted_posts[:5]]
