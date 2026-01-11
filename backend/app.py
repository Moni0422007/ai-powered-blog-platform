from flask import Flask
from flask_cors import CORS
from routes.comment_routes import comment_bp
from routes.blog_routes import blog_bp
from routes.ai_routes import ai_bp
from routes.search_routes import search_bp

app = Flask(__name__)
CORS(app)

app.register_blueprint(blog_bp)
app.register_blueprint(ai_bp)
app.register_blueprint(search_bp)
app.register_blueprint(comment_bp)

@app.route("/")
def home():
    return {"message": "AI Blog Backend Running"}

if __name__ == "__main__":
    app.run(debug=True)
