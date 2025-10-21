from sqlalchemy import Column, Integer, String, JSON, ForeignKey
from .database import Base

class Transcript(Base):
    __tablename__ = "transcripts"
    id = Column(Integer, primary_key=True, index=True)
    file_id = Column(String, unique=True, index=True)
    full_transcript = Column(JSON) 
    language = Column(String)

class Chunk(Base):
    __tablename__ = "chunks"
    id = Column(Integer, primary_key=True, index=True)
    transcript_id = Column(Integer, ForeignKey("transcripts.id"))
    chunk_id = Column(String, unique=True)
    text = Column(String)
    timestamp_start = Column(String)
    timestamp_end = Column(String)
    source_file = Column(String)
    speaker = Column(String, nullable=True) 