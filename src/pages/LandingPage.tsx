import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        {/* Hero Section */}
        <section className="text-center mb-16 animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            SignSphere
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8">
            Real-time Speech → Sign Language Translator with Expressive Avatar
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              to="/demo"
              className="px-8 py-4 bg-primary-600 text-white rounded-lg font-semibold text-lg hover:bg-primary-700 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
            >
              Try Demo
            </Link>
            <Link
              to="/about"
              className="px-8 py-4 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg font-semibold text-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
            >
              Learn More
            </Link>
          </div>
        </section>

        {/* Pipeline Visualization */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-900 dark:text-white">
            How It Works
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md text-center">
              <div className="text-4xl mb-4">🎤</div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                Speech Input
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Real-time microphone capture using WebRTC
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md text-center">
              <div className="text-4xl mb-4">📝</div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                Transcript
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Speech-to-text conversion and processing
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md text-center">
              <div className="text-4xl mb-4">✋</div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                Sign Gloss
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Conversion to sign language grammar
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md text-center">
              <div className="text-4xl mb-4">👤</div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                Avatar Output
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                3D avatar performs sign language
              </p>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-900 dark:text-white">
            Key Features
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">
                🌐 Multi-Language Support
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Supports ASL, ISL, BSL, LSF, DGS and more sign languages
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">
                ⚡ Real-Time Processing
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Low-latency translation pipeline for live conversations
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">
                ♿ Accessible Design
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                WCAG AA compliant with keyboard navigation and high contrast mode
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">
                🎨 Customizable Avatar
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Adjustable signing speed and expressive 3D avatar animations
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default LandingPage;

