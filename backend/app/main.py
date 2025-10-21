from fastapi import FastAPI, UploadFile, File, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware 
from sqlalchemy.orm import Session
import os
import uuid
from .database import engine, get_db
from .models import Base, Transcript, Chunk
from .transcription import transcribe_file
from .chunking import chunk_transcript
from .utils import validate_file, extract_audio

app = FastAPI()


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@app.post("/api/video/transcribe")
async def transcribe(file: UploadFile = File(...), db: Session = Depends(get_db)):
    try:
        ext = await validate_file(file) 
        file_id = str(uuid.uuid4())
        file_path = os.path.join(UPLOAD_DIR, f"{file_id}.{ext}")
        with open(file_path, "wb") as f:
            f.write(await file.read())  
        
        audio_path = extract_audio(file_path, ext)
        result, language = transcribe_file(audio_path)
        chunks = chunk_transcript(result, file.filename)
        
        transcript = Transcript(file_id=file_id, full_transcript=result, language=language)
        db.add(transcript)
        db.commit()
        
        for ch in chunks:
            chunk_db = Chunk(transcript_id=transcript.id, **ch)
            db.add(chunk_db)
        db.commit()
        
        return {"file_id": file_id, "language": language, "chunks_count": len(chunks)}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/video/{file_id}/transcript")
def get_transcript(file_id: str, db: Session = Depends(get_db)):
    transcript = db.query(Transcript).filter(Transcript.file_id == file_id).first()
    if not transcript:
        raise HTTPException(status_code=404, detail="Not found")
    return transcript.full_transcript

@app.get("/api/video/{file_id}/chunks")
def get_chunks(file_id: str, db: Session = Depends(get_db)):
    transcript = db.query(Transcript).filter(Transcript.file_id == file_id).first()
    if not transcript:
        raise HTTPException(status_code=404, detail="Not found")
    chunks = db.query(Chunk).filter(Chunk.transcript_id == transcript.id).all()
    return [ch.__dict__ for ch in chunks]

@app.get("/api/search")
def search(query: str, db: Session = Depends(get_db)):
    results = db.query(Chunk).filter(Chunk.text.ilike(f"%{query}%")).all()
    return [{"chunk_id": ch.chunk_id, "text": ch.text, "speaker": ch.speaker, "timestamp_start": ch.timestamp_start, "timestamp_end": ch.timestamp_end} for ch in results]