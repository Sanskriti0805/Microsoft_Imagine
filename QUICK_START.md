# Quick Start Guide

## Installation & Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Open in browser:**
   Navigate to `http://localhost:5173`

## Project Structure

```
Microsoft_Imagine/
├── src/
│   ├── components/      # Reusable UI components
│   ├── pages/          # Page components (Landing, Demo, About)
│   ├── store/          # Zustand state management
│   ├── utils/          # Utilities (microphone, websocket)
│   ├── App.tsx         # Main app component
│   └── main.tsx        # Entry point
├── public/             # Static assets
├── package.json        # Dependencies
├── vite.config.ts      # Vite configuration
├── tailwind.config.js  # Tailwind CSS configuration
└── tsconfig.json       # TypeScript configuration
```

## Key Features

### 🎤 Microphone Access
- Click "Start Listening" to request microphone permission
- WebRTC captures audio in real-time
- Audio data is sent to backend (currently mocked)

### 🎭 Demo Mode
- Enable "Demo Mode" toggle
- Pre-scripted translations will play automatically
- Perfect for presentations and demos

### ⚙️ Controls
- **Signing Speed**: Adjust from 0.5x to 2.0x
- **Language**: Select ASL, ISL, BSL, LSF, or DGS
- **Captions**: Toggle subtitles on/off
- **High Contrast**: Accessibility mode

### 🌓 Themes
- Click the moon/sun icon in header to toggle dark mode
- High contrast mode available in controls

## Development

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## Next Steps

1. **Backend Integration**: Replace mock WebSocket with real backend connection
2. **Avatar Integration**: Integrate Unity/Babylon.js 3D avatar
3. **Speech Recognition**: Connect to actual speech-to-text API
4. **Sign Language Processing**: Implement sign language translation logic

## Troubleshooting

### Microphone Not Working
- Ensure browser permissions are granted
- Check browser console for errors
- Try a different browser (Chrome/Firefox recommended)

### TypeScript Errors
- Run `npm install` to ensure all dependencies are installed
- Check that Node.js version is 18+

### Build Errors
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Check that all dependencies in `package.json` are compatible

## Deployment

### GitHub Pages
1. Update `vite.config.ts` base path if needed
2. Build: `npm run build`
3. Deploy `dist/` folder to GitHub Pages

### Azure Static Web Apps
1. Build: `npm run build`
2. Deploy using Azure CLI or GitHub Actions

---

For more details, see [README.md](./README.md)

