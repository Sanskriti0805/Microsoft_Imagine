const AboutPage = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-8 text-gray-900 dark:text-white">
          About SignSphere
        </h1>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
            Our Mission
          </h2>
          <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
            SignSphere is a groundbreaking real-time speech-to-sign language translation
            system designed to break down communication barriers between hearing and
            deaf communities. Our mission is to create an accessible, accurate, and
            expressive translation platform that enables seamless communication.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
            The Problem
          </h2>
          <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
            Communication barriers between hearing and deaf individuals are a significant
            challenge in our society. Traditional translation methods are often slow,
            require human interpreters, and may not be available when needed. Real-time
            digital solutions have been limited by accuracy, expressiveness, and
            accessibility.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
            Our Solution
          </h2>
          <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
            SignSphere combines cutting-edge speech recognition, natural language
            processing, and 3D avatar animation to create a real-time translation
            pipeline. Our system processes speech input, converts it to sign language
            gloss notation, and renders it through an expressive 3D avatar that performs
            accurate sign language gestures.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
            Impact
          </h2>
          <div className="space-y-4">
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                Education
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                Enable deaf students to participate fully in classroom discussions and
                lectures in real-time.
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                Healthcare
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                Improve communication between healthcare providers and deaf patients,
                ensuring accurate medical information exchange.
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                Workplace
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                Facilitate inclusive workplace environments where deaf employees can
                communicate effectively with colleagues.
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                Daily Life
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                Support everyday interactions, from customer service to social
                conversations, making the world more accessible.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
            Technology Stack
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
              <h3 className="font-semibold mb-2 text-gray-900 dark:text-white">
                Frontend
              </h3>
              <ul className="text-gray-700 dark:text-gray-300 space-y-1">
                <li>• React + TypeScript</li>
                <li>• Tailwind CSS</li>
                <li>• WebRTC for audio capture</li>
                <li>• WebSocket for real-time communication</li>
              </ul>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
              <h3 className="font-semibold mb-2 text-gray-900 dark:text-white">
                Avatar & Animation
              </h3>
              <ul className="text-gray-700 dark:text-gray-300 space-y-1">
                <li>• Unity / Babylon.js 3D rendering</li>
                <li>• Sign language gesture library</li>
                <li>• Real-time animation pipeline</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="text-center">
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
            This project is part of the Microsoft Imagine Cup competition.
          </p>
          <a
            href="/demo"
            className="inline-block px-8 py-4 bg-primary-600 text-white rounded-lg font-semibold text-lg hover:bg-primary-700 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
          >
            Try the Demo
          </a>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;

