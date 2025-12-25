export interface MicrophoneManager {
  start: () => Promise<void>;
  stop: () => void;
  isSupported: () => boolean;
}

export class WebRTCMicrophone implements MicrophoneManager {
  private mediaStream: MediaStream | null = null;
  private audioContext: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private onAudioData?: (audioData: Float32Array) => void;

  constructor(onAudioData?: (audioData: Float32Array) => void) {
    this.onAudioData = onAudioData;
  }

  isSupported(): boolean {
    return !!(
      navigator.mediaDevices &&
      navigator.mediaDevices.getUserMedia &&
      window.AudioContext
    );
  }

  async start(): Promise<void> {
    if (!this.isSupported()) {
      throw new Error('WebRTC is not supported in this browser');
    }

    try {
      // Request microphone access
      this.mediaStream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });

      // Create audio context for processing
      this.audioContext = new AudioContext();
      const source = this.audioContext.createMediaStreamSource(this.mediaStream);
      this.analyser = this.audioContext.createAnalyser();
      this.analyser.fftSize = 2048;
      source.connect(this.analyser);

      // Start processing audio data
      if (this.onAudioData) {
        this.processAudio();
      }
    } catch (error) {
      throw new Error(
        `Failed to access microphone: ${error instanceof Error ? error.message : 'Unknown error'}`
      );
    }
  }

  private processAudio(): void {
    if (!this.analyser || !this.onAudioData) return;

    const bufferLength = this.analyser.frequencyBinCount;
    const dataArray = new Float32Array(bufferLength);

    const process = () => {
      if (!this.analyser) return;

      this.analyser.getFloatTimeDomainData(dataArray);
      this.onAudioData(dataArray);

      requestAnimationFrame(process);
    };

    process();
  }

  stop(): void {
    if (this.mediaStream) {
      this.mediaStream.getTracks().forEach((track) => track.stop());
      this.mediaStream = null;
    }

    if (this.audioContext) {
      this.audioContext.close();
      this.audioContext = null;
    }

    this.analyser = null;
  }
}

