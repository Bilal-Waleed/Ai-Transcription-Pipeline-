import { useContext } from 'react';
import { ThemeContext } from '../ThemeContext';
import { FaFileAlt } from 'react-icons/fa';

const TranscriptViewer = ({ transcript, chunks }) => {
  const { theme } = useContext(ThemeContext);

  return (
    <div className={`mt-6 w-full mx-auto p-4 sm:p-6 rounded-lg shadow-lg ${theme === 'light' ? 'bg-white' : 'bg-gray-800'}`}>
      <h2 className="text-xl sm:text-2xl font-semibold mb-4 flex items-center gap-2">
        <FaFileAlt size={18} className="text-blue-500" />
        Full Transcript
      </h2>
      <div className={`p-3 sm:p-4 rounded-md ${theme === 'light' ? 'bg-gray-50' : 'bg-gray-700'}`}>
        {transcript?.segments?.map((seg, idx) => (
          <p key={idx} className="mb-2 text-sm sm:text-base">
            <span className="font-medium text-blue-500">[{seg.start.toFixed(2)} - {seg.end.toFixed(2)}] {seg.speaker}:</span> {seg.text}
          </p>
        )) || <p className="text-gray-500 dark:text-gray-400">No transcript available</p>}
      </div>
      <h2 className="text-xl sm:text-2xl font-semibold mt-6 mb-4 flex items-center gap-2">
        <FaFileAlt size={18} className="text-blue-500" />
        Chunks
      </h2>
      <ul className="space-y-4">
        {Array.isArray(chunks) && chunks.length > 0 ? (
          chunks.map((ch, idx) => (
            <li key={idx}>
              <p><strong>Chunk ID:</strong> {ch.chunk_id}</p>
              <p><strong>Speaker:</strong> {ch.speaker}</p>
              <p><strong>Text:</strong> {ch.text}</p>
              <p><strong>Timestamp:</strong> {ch.timestamp_start} - {ch.timestamp_end}</p>
            </li>
          ))
        ) : (
          <p className="text-gray-500 dark:text-gray-400">No chunks available</p>
        )}
      </ul>
    </div>
  );
};

export default TranscriptViewer;