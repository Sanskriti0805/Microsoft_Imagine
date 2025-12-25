import { useAppStore } from '../store/useAppStore';

export interface WebSocketMessage {
  type: 'transcript' | 'gloss' | 'subtitle' | 'error';
  data: string;
  timestamp: number;
}

export class MockWebSocketClient {
  private store: ReturnType<typeof useAppStore.getState>;
  private intervalId: number | null = null;
  private demoScriptIndex = 0;

  // Pre-scripted demo translations
  private demoScript = [
    {
      transcript: 'Hello, how are you today?',
      gloss: 'HELLO YOU HOW TODAY',
      subtitle: 'Hello, how are you today?',
      delay: 2000,
    },
    {
      transcript: 'I am learning sign language.',
      gloss: 'ME LEARN SIGN LANGUAGE',
      subtitle: 'I am learning sign language.',
      delay: 3000,
    },
    {
      transcript: 'This is a demonstration of real-time translation.',
      gloss: 'THIS DEMONSTRATION REAL-TIME TRANSLATION',
      subtitle: 'This is a demonstration of real-time translation.',
      delay: 4000,
    },
    {
      transcript: 'Thank you for watching.',
      gloss: 'THANK YOU WATCH',
      subtitle: 'Thank you for watching.',
      delay: 2000,
    },
  ];

  constructor() {
    this.store = useAppStore.getState();
  }

  connect(): void {
    // In a real implementation, this would connect to a WebSocket server
    // For now, we'll simulate the connection
    this.store.setIsListening(true);
    console.log('Mock WebSocket connected');
  }

  disconnect(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.store.setIsListening(false);
    console.log('Mock WebSocket disconnected');
  }

  startDemoMode(): void {
    this.demoScriptIndex = 0;
    this.playNextDemoScript();
  }

  private playNextDemoScript(): void {
    if (this.demoScriptIndex >= this.demoScript.length) {
      this.demoScriptIndex = 0; // Loop
    }

    const script = this.demoScript[this.demoScriptIndex];
    const store = useAppStore.getState();

    // Simulate transcript appearing word by word
    this.simulateTyping(script.transcript, (text) => {
      store.setTranscript(text);
    });

    // After transcript, show gloss
    setTimeout(() => {
      store.setGloss(script.gloss);
    }, script.transcript.length * 50);

    // Show subtitles
    setTimeout(() => {
      if (store.captionsEnabled) {
        store.setSubtitles(script.subtitle);
      }
    }, script.transcript.length * 50 + 500);

    // Move to next script
    this.demoScriptIndex++;
    this.intervalId = window.setTimeout(() => {
      this.playNextDemoScript();
    }, script.delay);
  }

  private simulateTyping(
    text: string,
    callback: (text: string) => void
  ): void {
    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex <= text.length) {
        callback(text.substring(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
      }
    }, 50);
  }

  sendAudioData(audioData: Float32Array): void {
    // In a real implementation, this would send audio data to the server
    // For now, we'll just log it
    if (this.store.demoMode) {
      return; // Demo mode handles its own data
    }

    // Simulate processing delay
    // In production, this would be handled by the backend
    console.log('Sending audio data to server...', audioData.length);
  }
}

// Singleton instance
let wsClient: MockWebSocketClient | null = null;

export const getWebSocketClient = (): MockWebSocketClient => {
  if (!wsClient) {
    wsClient = new MockWebSocketClient();
  }
  return wsClient;
};

