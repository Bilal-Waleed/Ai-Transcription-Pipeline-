import uuid
from .utils import clean_transcript

def chunk_transcript(result, source_file):
    segments = clean_transcript(result["segments"])
    chunks = []
    current_chunk = {"text": "", "start": None, "end": None, "speaker": None}
    for seg in segments:
        seg_speaker = seg.get("speaker", "Unknown")

        if current_chunk["speaker"] is None:
            current_chunk["speaker"] = seg_speaker
            current_chunk["start"] = seg["start"]
        elif (current_chunk["speaker"] != seg_speaker or 
              "." in seg["text"] or 
              (current_chunk["end"] and current_chunk["end"] - current_chunk["start"] > 30)):

            if current_chunk["text"]:
                chunk_id = f"{source_file.split('.')[0]}_chunk{uuid.uuid4().hex[:8]}"
                chunks.append({
                    "chunk_id": chunk_id,
                    "text": current_chunk["text"].strip(),
                    "timestamp_start": str(current_chunk["start"]),
                    "timestamp_end": str(current_chunk["end"]),
                    "source_file": source_file,
                    "speaker": current_chunk["speaker"]
                })

            current_chunk = {"text": "", "start": seg["start"], "end": None, "speaker": seg_speaker}
        
        current_chunk["text"] += seg["text"] + " "
        current_chunk["end"] = seg["end"]

    if current_chunk["text"]:
        chunk_id = f"{source_file.split('.')[0]}_chunk{uuid.uuid4().hex[:8]}"
        chunks.append({
            "chunk_id": chunk_id,
            "text": current_chunk["text"].strip(),
            "timestamp_start": str(current_chunk["start"]),
            "timestamp_end": str(current_chunk["end"]),
            "source_file": source_file,
            "speaker": current_chunk["speaker"]
        })
    
    return chunks