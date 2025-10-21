import { useState, useContext } from 'react';
import { ThemeContext } from '../ThemeContext';
import { FaUpload } from 'react-icons/fa';

const UploadForm = ({ setFileId, setTranscript, setChunks }) => {
  const { theme } = useContext(ThemeContext);
  const [file, setFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleUpload = async () => {
    if (!file || isUploading) return;
    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch('http://localhost:8000/api/video/transcribe', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      setFileId(data.file_id);
      const transRes = await fetch(`http://localhost:8000/api/video/${data.file_id}/transcript`);
      setTranscript(await transRes.json());
      const chunksRes = await fetch(`http://localhost:8000/api/video/${data.file_id}/chunks`);
      setChunks(await chunksRes.json());
    } catch (error) {
      console.error('Upload failed:', error);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className={`w-full max-w-md mx-auto p-4 sm:p-6 rounded-lg shadow-lg ${theme === 'light' ? 'bg-white' : 'bg-gray-800'}`}>
      <div className="relative">
        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          disabled={isUploading}
          className={`w-full p-2 sm:p-3 border rounded-lg text-sm sm:text-base ${
            theme === 'light' ? 'bg-gray-50 border-gray-300' : 'bg-gray-700 border-gray-600 text-white'
          } file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-blue-500 file:text-white file:cursor-pointer disabled:opacity-50`}
          accept=".mp4,.mkv,.avi,.mp3,.wav"
        />
        {isUploading && (
          <div className="absolute inset-0 flex items-center justify-center bg-opacity-50 rounded-lg">
            <svg className="animate-spin h-5 w-5 sm:h-6 sm:w-6 text-blue-500" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
          </div>
        )}
      </div>
      <button
        onClick={handleUpload}
        disabled={!file || isUploading}
        className={`mt-4 w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm sm:text-base transition ${
          theme === 'light' ? 'bg-blue-500 hover:bg-blue-600' : 'bg-blue-600 hover:bg-blue-700'
        } text-white disabled:opacity-50 disabled:cursor-not-allowed`}
      >
        <FaUpload size={14} />
        {isUploading ? 'Transcribing...' : 'Upload & Transcribe'}
      </button>
    </div>
  );
};

export default UploadForm;