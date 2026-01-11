# AI-Powered Blog Platform

An AI-powered blogging platform built using Flask, React, OpenAI API, and Elasticsearch. This platform allows users to create, search, and manage blog posts with AI-assisted content generation, markdown support, SEO-friendly structure, and sentiment-based comment moderation.

---

## 🚀 Features

- AI content generation using OpenAI API  
- Markdown editor with live preview  
- Full-text search using Elasticsearch  
- SEO-optimized blog structure  
- Sentiment analysis for comment moderation  
- RESTful API backend using Flask  
- Modern frontend built with React (Vite)

---

## 🧰 Tech Stack

### Backend
- Python (Flask)
- SQLite
- OpenAI API
- Elasticsearch
- TextBlob

### Frontend
- React (Vite)
- JavaScript
- Axios
- HTML / CSS

---

## 📁 Project Structure

ai-powered-blog-platform/
│
├── backend/
│ ├── routes/
│ ├── utils/
│ ├── models.py
│ ├── app.py
│ └── create_table.py
│
├── frontend/
│ ├── src/
│ ├── public/
│ └── package.json
│
├── .gitignore
└── README.md


---

## ⚙️ Installation & Setup

### Backend Setup

bash

cd backend
python -m venv venv
source venv/bin/activate   # On Windows: venv\Scripts\activate
pip install -r requirements.txt

Create a .env file in the backend folder:
OPENAI_API_KEY=your_openai_api_key
ELASTICSEARCH_URL=http://localhost:9200

Run the backend server:
python app.py

Frontend Setup
cd frontend
npm install
npm run dev

Elasticsearch Setup (Optional)
Using Docker:
docker run -d -p 9200:9200 -e "discovery.type=single-node" elasticsearch:8.11.0

🚧 Future Enhancements
User authentication and authorization
Admin dashboard
Blog categories and tags
Cloud deployment (AWS / Render / Vercel)
Improved UI/UX design


Author
Monissha Prasad
GitHub: https://github.com/Moni0422007

⭐ Support
If you like this project, please consider giving it a ⭐ on GitHub!
