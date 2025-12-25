import { useEffect, useRef } from 'react';
import { useAppStore } from '../store/useAppStore';
import AvatarPanel from '../components/AvatarPanel';
import TranscriptPanel from '../components/TranscriptPanel';
import GlossPanel from '../components/GlossPanel';
import SubtitlesPanel from '../components/SubtitlesPanel';
import ControlsPanel from '../components/ControlsPanel';
import { WebRTCMicrophone } from '../utils/microphone';
import { getWebSocketClient } from '../utils/websocket';

const DemoPage = () => {
  const {
    isListening,
    transcript,
    subtitles,
    signingSpeed,
    captionsEnabled,
    demoMode,
    setIsListening,
    setTranscript,
    setGloss,
    setSubtitles,
    reset,
  } = useAppStore();

  const microphoneRef = useRef<WebRTCMicrophone | null>(null);
  const wsClientRef = useRef(getWebSocketClient());

  useEffect(() => {
    // Cleanup on unmount
    return () => {
      if (microphoneRef.current) {
        microphoneRef.current.stop();
      }
      wsClientRef.current.disconnect();
      reset();
    };
  }, [reset]);

  useEffect(() => {
    const wsClient = wsClientRef.current;

    if (isListening) {
      if (demoMode) {
        // Start demo mode with pre-scripted translations
        wsClient.startDemoMode();
      } else {
        // Start real microphone capture
        const mic = new WebRTCMicrophone((audioData) => {
          wsClient.sendAudioData(audioData);
        });

        microphoneRef.current = mic;

        mic
          .start()
          .then(() => {
            wsClient.connect();
          })
          .catch((error) => {
            console.error('Microphone error:', error);
            alert(`Microphone access failed: ${error.message}`);
            setIsListening(false);
          });
      }
    } else {
      // Stop listening
      if (microphoneRef.current) {
        microphoneRef.current.stop();
        microphoneRef.current = null;
      }
      wsClient.disconnect();
      setTranscript('');
      setGloss('');
      setSubtitles('');
    }
  }, [isListening, demoMode, setIsListening, setTranscript, setGloss, setSubtitles]);

  const isAnimating = isListening && (transcript.length > 0 || demoMode);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-8 text-gray-900 dark:text-white">
          Live Translation Demo
        </h1>

        {/* Main Demo Layout */}
        <div className="grid lg:grid-cols-10 gap-6 mb-6">
          {/* Left Section - Avatar (70% on desktop) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="h-[500px] md:h-[600px] lg:h-[600px]">
              <AvatarPanel isAnimating={isAnimating} signingSpeed={signingSpeed} />
            </div>

            {/* Control Bar Under Avatar */}
            <ControlsPanel />
          </div>

          {/* Right Section - Text Panels (30% on desktop) */}
          <div className="lg:col-span-3 space-y-6">
            <TranscriptPanel transcript={transcript} />
            <GlossPanel />
            {captionsEnabled && <SubtitlesPanel subtitles={subtitles} enabled={captionsEnabled} />}
          </div>
        </div>

        {/* Mobile Layout - Stacked */}
        <div className="lg:hidden space-y-6">
          <div className="h-[400px]">
            <AvatarPanel isAnimating={isAnimating} signingSpeed={signingSpeed} />
          </div>
          <ControlsPanel />
          <TranscriptPanel transcript={transcript} />
          <GlossPanel />
          {captionsEnabled && <SubtitlesPanel subtitles={subtitles} enabled={captionsEnabled} />}
        </div>

        {/* Info Banner */}
        <div className="mt-8 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
          <p className="text-sm text-blue-800 dark:text-blue-200">
            <strong>Note:</strong> This is a demo interface. The WebSocket connection and
            speech processing are currently mocked. In production, this would connect to
            a real-time speech recognition and sign language translation backend.
          </p>
        </div>
      </div>
    </div>
  );
};

export default DemoPage;

