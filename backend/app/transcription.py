import whisperx
import torch
import os
import gc
import logging

logging.basicConfig(level=logging.INFO)

device = "cpu"
batch_size = 4
compute_type = "int8"

model = whisperx.load_model("medium", device, compute_type=compute_type)

def transcribe_file(audio_path):
    logging.info(f"Transcribing audio: {audio_path}")
    audio = whisperx.load_audio(audio_path)
    result = model.transcribe(audio, batch_size=batch_size)
    language = result["language"]
    language_prob = result.get("language_prob", {})
    logging.info(f"Detected language: {language}, Probabilities: {language_prob}")
    

    logging.info("Starting alignment")
    model_a, metadata = whisperx.load_align_model(language_code=language, device=device)
    result = whisperx.align(result["segments"], model_a, metadata, audio, device, return_char_alignments=False)

    logging.info("Starting diarization")
    try:
        from whisperx.diarize import DiarizationPipeline
        diarize_model = DiarizationPipeline(use_auth_token=os.getenv("HF_TOKEN"), device=device)
        diarize_segments = diarize_model(audio) 
        logging.info(f"Diarization segments: {diarize_segments}")
        result = whisperx.assign_word_speakers(diarize_segments, result)
        logging.info("Diarization successful")
    except Exception as e:
        logging.error(f"Diarization failed: {e}")
        for segment in result["segments"]:
            segment["speaker"] = "Unknown"

    gc.collect()
    return result, language