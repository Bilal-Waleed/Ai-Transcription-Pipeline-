import { useContext, useState } from 'react';
import { ThemeContext } from './ThemeContext';
import UploadForm from './components/UploadForm';
import TranscriptViewer from './components/TranscriptViewer';
import SearchBar from './components/SearchBar';
import { FaSun, FaMoon } from 'react-icons/fa';

function App() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [fileId, setFileId] = useState(null);
  const [transcript, setTranscript] = useState(null);
  const [chunks, setChunks] = useState([]);
  const [searchResults, setSearchResults] = useState([]);

  return (
    <div className={`min-h-screen ${theme === 'light' ? 'bg-gray-100' : 'bg-gray-900 text-white'} flex flex-col pt-10 px-4 sm:px-6 lg:px-8 transition-colors duration-300`}>
      <div className="w-full max-w-4xl mx-auto">
       <div className="relative mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-transparent text-center">
            Transcription Pipeline
          </h1>
          <button
            onClick={toggleTheme}
            className="absolute right-0 top-1/2 -translate-y-1/2 p-2 rounded-full bg-blue-500 text-white hover:bg-blue-600 transition"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? <FaMoon size={18} /> : <FaSun size={18} />}
          </button>
        </div>
        <UploadForm setFileId={setFileId} setTranscript={setTranscript} setChunks={setChunks} />
        <SearchBar setSearchResults={setSearchResults} />
        {fileId && searchResults.length === 0 && <TranscriptViewer transcript={transcript} chunks={chunks} />}
        {searchResults.length > 0 && (
          <div className="mt-6 w-full">
            <h2 className="text-xl sm:text-2xl font-semibold mb-4">Search Results</h2>
            <ul className="space-y-4">
              {searchResults.map((res, idx) => (
                <li
                  key={idx}
                  className={`p-4 rounded-lg shadow-md ${
                    theme === 'light' ? 'bg-white' : 'bg-gray-800'
                  } hover:shadow-lg transition-shadow`}
                >
                  <p><strong>Speaker:</strong> {res.speaker}</p>
                  <p><strong>Text:</strong> {res.text}</p>
                  <p><strong>Timestamp:</strong> {res.timestamp_start} - {res.timestamp_end}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;