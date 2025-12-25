interface SubtitlesPanelProps {
  subtitles: string;
  enabled: boolean;
}

const SubtitlesPanel = ({ subtitles, enabled }: SubtitlesPanelProps) => {
  if (!enabled) {
    return null;
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
      <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4">
        Subtitles
      </h2>
      <div
        className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 min-h-[80px]"
        role="region"
        aria-label="Live subtitles"
      >
        {subtitles ? (
          <p className="text-xl text-gray-900 dark:text-gray-100 leading-relaxed text-center">
            {subtitles}
          </p>
        ) : (
          <p className="text-gray-400 dark:text-gray-500 italic text-center py-4">
            Subtitles will appear here...
          </p>
        )}
      </div>
    </div>
  );
};

export default SubtitlesPanel;

