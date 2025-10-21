🎙️ Video & Audio Transcription Pipeline
This project provides a local transcription pipeline for converting uploaded video and audio files into accurate, timestamped transcripts with optional speaker diarization. It includes a backend powered by FastAPI and WhisperX, a frontend built with React and Vite, and a PostgreSQL database, all containerized using Docker & Docker Compose.

🚀 Features

File Upload & Processing: Supports MP4, MP3, WAV, and other common audio/video formats.
Local Transcription: Uses WhisperX for high-accuracy transcription without relying on cloud APIs.
Auto Language Detection: Automatically detects the language of the input audio/video.
Word-Level Timestamps: Provides precise timestamps for each word in the transcript.
Speaker Diarization: Segments transcripts by speaker.
Transcript Chunking: Breaks transcripts into time-based or sentence-based chunks with metadata.
Database Integration: Stores transcripts and metadata in PostgreSQL.
REST API: Exposes endpoints for transcription, retrieval, and management via FastAPI.
Web Frontend: User-friendly React interface for file uploads and transcript viewing.
Fully Dockerized: Run the entire pipeline with a single command.


🛠️ Tech Stack

Backend: FastAPI, WhisperX, HuggingFace Transformers
Frontend: React, Vite, Tailwind CSS
Database: PostgreSQL
Containerization: Docker, Docker Compose


📦 Setup & Installation
1️⃣ Prerequisites
Ensure you have the following installed:

Docker
Docker Compose

Verify installation:
docker -v
docker-compose -v

2️⃣ Unzip Project
If you received a .zip file, unzip it:
unzip transcription_pipeline.zip
cd transcription_pipeline

3️⃣ Run the Project
To build and run the project for the first time (or after dependency changes):
docker-compose up --build

For subsequent runs:
docker-compose up

4️⃣ Access the Services

Frontend (React UI): http://localhost:5173
Backend API Docs (Swagger): http://localhost:8000/docs
Database (PostgreSQL): Port 5432


📂 Project Structure
transcription_pipeline/
├── backend/                # FastAPI + WhisperX backend service
├── frontend/               # React + Vite frontend
├── docker-compose.yml      # Docker Compose configuration
├── README.md              # Project documentation


🧪 Example Workflow

Open the frontend at http://localhost:5173.
Upload an audio or video file via the web interface.
The backend processes the file using WhisperX and generates a transcript.
View, chunk, or retrieve transcripts via the frontend or API.

File upload through the frontend.
Backend transcription process with WhisperX.
Viewing and retrieving transcript chunks via the frontend and API.

⚠️ Notes  
- Only local models are used (no external APIs).  
- If you face cache/build issues, try:  
  docker-compose build --no-cache  
- After code changes, rebuild with:  
  docker-compose up --build  


👨‍💻 Author

Role: AI/ML Developer
Project: Video & Audio Transcription Pipeline (Internship)
Contact: bilalwaleed01@gmail.com
