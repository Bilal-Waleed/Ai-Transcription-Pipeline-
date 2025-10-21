import os
from pydub import AudioSegment

ALLOWED_FORMATS = ["mp4", "mkv", "avi", "mp3", "wav"]
MAX_SIZE_MB = 100

async def validate_file(file): 
    ext = file.filename.split('.')[-1].lower()
    if ext not in ALLOWED_FORMATS:
        raise ValueError("Invalid format")
    content = await file.read()  
    if len(content) > MAX_SIZE_MB * 1024 * 1024:
        raise ValueError("File too large")
    await file.seek(0) 
    return ext

def extract_audio(file_path, ext):
    if ext in ["mp3", "wav"]:
        return file_path
    audio_path = file_path.replace(ext, "wav")
    audio = AudioSegment.from_file(file_path)
    audio.export(audio_path, format="wav")
    return audio_path

def clean_transcript(segments):
    cleaned = []
    for seg in segments:
        text = seg['text'].replace("um", "").replace("ah", "").strip()
        if text and (seg['end'] - seg['start'] > 1):
            cleaned.append(seg)
    return cleaned