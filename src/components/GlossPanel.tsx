import { useAppStore } from '../store/useAppStore';

const GlossPanel = () => {
  const { gloss, glossVisible, toggleGlossVisible } = useAppStore();

  if (!glossVisible) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
        <button
          onClick={toggleGlossVisible}
          className="w-full text-left text-lg font-semibold text-gray-800 dark:text-gray-200 hover:text-primary-600 dark:hover:text-primary-400 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 rounded-md px-2 py-1"
          aria-label="Show processed output"
        >
          Processed Output / Gloss View
          <span className="ml-2 text-sm text-gray-500">(Click to show)</span>
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
          Processed Output / Gloss View
        </h2>
        <button
          onClick={toggleGlossVisible}
          className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-500 rounded-md px-2 py-1"
          aria-label="Hide processed output"
        >
          Hide
        </button>
      </div>
      <div
        className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 min-h-[100px]"
        role="region"
        aria-label="Sign language gloss output"
      >
        {gloss ? (
          <p className="text-lg font-mono text-primary-700 dark:text-primary-300 leading-relaxed">
            {gloss}
          </p>
        ) : (
          <p className="text-gray-400 dark:text-gray-500 italic text-center py-4">
            No gloss output yet
          </p>
        )}
      </div>
    </div>
  );
};

export default GlossPanel;

