# SignSphere

**Real-time Speech → Sign Language Translator with Expressive Avatar**

A production-quality frontend for Microsoft Imagine Cup project that demonstrates a live translation pipeline from speech to sign language with an expressive 3D avatar.

## 🎯 Project Overview

SignSphere is a cutting-edge accessibility tool that bridges communication gaps between hearing and deaf communities through real-time speech-to-sign language translation.

## ✨ Features

- **Real-time Speech Processing**: WebRTC microphone capture with live transcription
- **Sign Language Translation**: Converts speech to sign language gloss notation
- **3D Avatar Animation**: Placeholder for Unity/Babylon.js integration
- **Multi-language Support**: ASL, ISL, BSL, LSF, DGS
- **Accessibility First**: WCAG AA compliant with keyboard navigation, high contrast mode, and ARIA labels
- **Responsive Design**: Mobile-first layout that works on all devices
- **Dark Mode**: Full dark/light theme support
- **Demo Mode**: Pre-scripted translations for presentations

## 🛠️ Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Vite** - Build tool
- **React Router** - Navigation
- **Zustand** - State management
- **WebRTC** - Microphone access
- **WebSocket** - Real-time communication (mocked)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Clone the repository:
```bash
cd Microsoft_Imagine
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory, ready for deployment to GitHub Pages or Azure Static Web Apps.

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── AvatarPanel.tsx
│   ├── TranscriptPanel.tsx
│   ├── GlossPanel.tsx
│   ├── SubtitlesPanel.tsx
│   └── ControlsPanel.tsx
├── pages/              # Page components
│   ├── LandingPage.tsx
│   ├── DemoPage.tsx
│   └── AboutPage.tsx
├── store/              # State management
│   └── useAppStore.ts
├── utils/              # Utility functions
│   ├── microphone.ts
│   └── websocket.ts
├── App.tsx             # Main app component
├── main.tsx            # Entry point
└── index.css           # Global styles
```

## 🎨 UI Components

### AvatarPanel
Large 3D avatar placeholder (70% width on desktop) that will integrate with Unity/Babylon.js for sign language animation.

### TranscriptPanel
Real-time scrolling transcript display showing live speech input.

### GlossPanel
Shows processed sign language grammar (e.g., "ME TOMORROW GO") with toggle visibility.

### SubtitlesPanel
Live readable subtitles synchronized with avatar signing.

### ControlsPanel
- Start/Stop listening button
- Signing speed slider (0.5x - 2.0x)
- Language selector dropdown
- Captions toggle
- Demo mode toggle
- High contrast toggle

## ♿ Accessibility Features

- **Keyboard Navigation**: All interactive elements are keyboard accessible
- **ARIA Labels**: Comprehensive ARIA labels for screen readers
- **High Contrast Mode**: Toggle for improved visibility
- **Focus Indicators**: Clear focus rings on all interactive elements
- **Semantic HTML**: Proper use of semantic elements and roles
- **WCAG AA Compliant**: Meets Web Content Accessibility Guidelines

## 📱 Responsive Design

- **Desktop**: 70/30 split layout with avatar on left, controls on right
- **Mobile**: Stacked layout with avatar full-width on top
- **Tablet**: Adaptive grid layout

## 🔌 Integration Points

### WebRTC Microphone
The `WebRTCMicrophone` class handles microphone access and audio stream processing. Currently captures audio data for transmission to backend.

### WebSocket Client
The `MockWebSocketClient` simulates real-time communication. In production, replace with actual WebSocket connection to backend API.

### Avatar Integration
The `AvatarPanel` component is ready for Unity/Babylon.js integration. Replace the placeholder with your 3D avatar renderer.

## 🎭 Demo Mode

Enable Demo Mode to showcase pre-scripted translations:
- "Hello, how are you today?"
- "I am learning sign language."
- "This is a demonstration of real-time translation."
- "Thank you for watching."

## 🚢 Deployment

### GitHub Pages

1. Update `vite.config.ts` base path if needed:
```typescript
base: '/your-repo-name/'
```

2. Build and deploy:
```bash
npm run build
# Deploy dist/ folder to GitHub Pages
```

### Azure Static Web Apps

1. Build the project:
```bash
npm run build
```

2. Deploy using Azure Static Web Apps CLI or GitHub Actions

## 🎯 Future Enhancements

- [ ] Unity/Babylon.js 3D avatar integration
- [ ] Real WebSocket backend connection
- [ ] Actual speech recognition API integration
- [ ] Sign language gesture library
- [ ] User preferences persistence
- [ ] Multi-user support
- [ ] Recording and playback features

## 📄 License

This project is part of Microsoft Imagine Cup competition.

## 👥 Contributors

Built for Microsoft Imagine Cup 2024

---

**Note**: This is a frontend demo. Backend integration for speech recognition and sign language translation is pending.

