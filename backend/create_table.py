from database import Base, engine
from models import BlogPost

Base.metadata.create_all(engine)
