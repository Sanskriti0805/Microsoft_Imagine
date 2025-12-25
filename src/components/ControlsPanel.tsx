import { useAppStore, Language } from '../store/useAppStore';

const ControlsPanel = () => {
  const {
    isListening,
    setIsListening,
    signingSpeed,
    setSigningSpeed,
    selectedLanguage,
    setSelectedLanguage,
    captionsEnabled,
    setCaptionsEnabled,
    demoMode,
    setDemoMode,
    toggleHighContrast,
    highContrast,
  } = useAppStore();

  const languages: Language[] = ['ASL', 'ISL', 'BSL', 'LSF', 'DGS'];

  const handleStartStop = () => {
    setIsListening(!isListening);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 space-y-6">
      <div className="flex flex-col gap-4">
        {/* Primary Start/Stop Button */}
        <button
          onClick={handleStartStop}
          className={`w-full py-4 px-6 rounded-lg font-semibold text-lg transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 ${
            isListening
              ? 'bg-red-600 hover:bg-red-700 text-white'
              : 'bg-primary-600 hover:bg-primary-700 text-white'
          }`}
          aria-label={isListening ? 'Stop listening' : 'Start listening'}
        >
          {isListening ? '⏹ Stop Listening' : '▶ Start Listening'}
        </button>

        {/* Signing Speed Slider */}
        <div className="space-y-2">
          <label
            htmlFor="speed-slider"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            Signing Speed: {signingSpeed.toFixed(1)}x
          </label>
          <input
            id="speed-slider"
            type="range"
            min="0.5"
            max="2.0"
            step="0.1"
            value={signingSpeed}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSigningSpeed(parseFloat(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 accent-primary-600"
            aria-label="Adjust signing speed"
          />
          <div className="flex justify-between text-xs text-gray-500">
            <span>0.5x</span>
            <span>1.0x</span>
            <span>2.0x</span>
          </div>
        </div>

        {/* Language Dropdown */}
        <div className="space-y-2">
          <label
            htmlFor="language-select"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            Select Language
          </label>
          <select
            id="language-select"
            value={selectedLanguage}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setSelectedLanguage(e.target.value as Language)}
            className="w-full px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500"
            aria-label="Select sign language"
          >
            {languages.map((lang) => (
              <option key={lang} value={lang}>
                {lang}
              </option>
            ))}
          </select>
        </div>

        {/* Toggles */}
        <div className="space-y-3">
          <label className="flex items-center justify-between cursor-pointer">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Enable Captions
            </span>
            <input
              type="checkbox"
              checked={captionsEnabled}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCaptionsEnabled(e.target.checked)}
              className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
              aria-label="Toggle captions"
            />
          </label>

          <label className="flex items-center justify-between cursor-pointer">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Demo Mode
            </span>
            <input
              type="checkbox"
              checked={demoMode}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDemoMode(e.target.checked)}
              className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
              aria-label="Toggle demo mode"
            />
          </label>

          <label className="flex items-center justify-between cursor-pointer">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              High Contrast
            </span>
            <input
              type="checkbox"
              checked={highContrast}
              onChange={toggleHighContrast}
              className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
              aria-label="Toggle high contrast mode"
            />
          </label>
        </div>
      </div>
    </div>
  );
};

export default ControlsPanel;

