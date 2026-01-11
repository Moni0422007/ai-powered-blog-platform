from sqlalchemy import Column, Integer, String, Text
from database import Base

class BlogPost(Base):
    __tablename__ = "posts"

    id = Column(Integer, primary_key=True)
    title = Column(String)
    content = Column(Text)
    tags = Column(String)
class Comment(Base):
    __tablename__ = "comments"

    id = Column(Integer, primary_key=True)
    post_id = Column(Integer)
    text = Column(Text)
    sentiment = Column(String)
