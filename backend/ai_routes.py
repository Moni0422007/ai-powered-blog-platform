from flask import Blueprint, request, jsonify
import os
from openai import OpenAI

# ✅ Get API key from environment variable
api_key = os.environ.get("OPENAI_API_KEY")
if not api_key:
    raise ValueError("Please set the OPENAI_API_KEY environment variable")

# Initialize OpenAI client
client = OpenAI(api_key=api_key)

# Create Flask Blueprint
ai_bp = Blueprint("ai", __name__)

@ai_bp.route("/suggest", methods=["POST"])
def suggest():
    data = request.get_json()
    topic = data.get("topic")

    if not topic:
        return jsonify({"error": "Topic is required"}), 400

    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {"role": "system", "content": "Generate blog ideas"},
            {"role": "user", "content": f"Give 5 blog ideas about {topic}"}
        ]
    )

    # Return the suggestions
    return jsonify({"suggestions": response.choices[0].message.content})
