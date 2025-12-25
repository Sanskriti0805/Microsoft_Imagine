import { useEffect, useRef } from 'react';

interface AvatarPanelProps {
  isAnimating: boolean;
  signingSpeed: number;
}

const AvatarPanel = ({ isAnimating, signingSpeed }: AvatarPanelProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Placeholder for future Unity/Babylon.js integration
    // This will be replaced with actual 3D avatar rendering
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 rounded-2xl shadow-xl flex items-center justify-center relative overflow-hidden transition-all duration-300 animate-fade-in border border-gray-200 dark:border-gray-700"
      role="img"
      aria-label="3D Sign Language Avatar"
    >
      {/* Placeholder Avatar Visualization */}
      <div className="text-center p-8 w-full">
        <div 
          className={`w-40 h-40 md:w-48 md:h-48 mx-auto mb-6 rounded-full bg-primary-200 dark:bg-primary-800 flex items-center justify-center text-7xl md:text-8xl transition-transform duration-300 shadow-lg ${
            isAnimating ? 'animate-pulse scale-105' : ''
          }`}
          style={{
            animationDuration: `${1 / signingSpeed}s`,
          }}
        >
          👤
        </div>
        <p className="text-gray-700 dark:text-gray-300 text-base md:text-lg font-semibold mb-2">
          {isAnimating ? 'Signing...' : 'Avatar Ready'}
        </p>
        <p className="text-gray-500 dark:text-gray-400 text-xs md:text-sm">
          3D Avatar (Unity/Babylon.js integration pending)
        </p>
      </div>
      
      {/* Animated background effect when signing */}
      {isAnimating && (
        <div className="absolute inset-0 bg-primary-500/10 animate-pulse pointer-events-none" />
      )}
    </div>
  );
};

export default AvatarPanel;

