import { useEffect, useRef } from 'react';

interface TranscriptPanelProps {
  transcript: string;
}

const TranscriptPanel = ({ transcript }: TranscriptPanelProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Auto-scroll to bottom when new text arrives
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [transcript]);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 h-full flex flex-col">
      <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4">
        Live Speech Transcript
      </h2>
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-900 rounded-lg p-4 min-h-[200px] max-h-[300px]"
        role="log"
        aria-live="polite"
        aria-label="Live speech transcript"
      >
        {transcript ? (
          <p className="text-xl text-gray-900 dark:text-gray-100 leading-relaxed whitespace-pre-wrap">
            {transcript}
          </p>
        ) : (
          <p className="text-gray-400 dark:text-gray-500 italic text-center py-8">
            Waiting for speech input...
          </p>
        )}
      </div>
    </div>
  );
};

export default TranscriptPanel;

