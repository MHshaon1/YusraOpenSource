# Yusra AI - Intelligent Business Assistant

## Overview
Yusra AI is a 100% open-source, offline-capable AI business assistant with voice interaction, strategic planning, and data analysis capabilities. Created by Mohammad Maynul Hasan.

## Project Structure
```
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   │   ├── app-sidebar.tsx      # Main navigation sidebar
│   │   │   ├── language-selector.tsx # Language picker
│   │   │   ├── message-bubble.tsx   # Chat message component
│   │   │   ├── theme-provider.tsx   # Dark/light mode
│   │   │   ├── theme-toggle.tsx     # Theme switcher
│   │   │   └── voice-visualizer.tsx # Audio waveform
│   │   ├── pages/          # Route pages
│   │   │   ├── landing.tsx          # Home page
│   │   │   ├── chat.tsx             # Voice chat interface
│   │   │   ├── planning.tsx         # Strategic planning
│   │   │   ├── analysis.tsx         # Business analysis
│   │   │   ├── history.tsx          # Conversation history
│   │   │   └── settings.tsx         # Configuration
│   │   └── App.tsx         # Main app with routing
├── server/                 # Express backend
│   ├── ollama.ts           # Ollama LLM integration
│   ├── whisper.ts          # Whisper.cpp STT integration
│   ├── piper.ts            # Piper TTS integration
│   ├── routes.ts           # API endpoints
│   └── storage.ts          # In-memory data storage
└── shared/
    └── schema.ts           # Shared types and validation
```

## Key Features
- **Voice Chat**: Natural conversation with voice input/output
- **Strategic Planning**: Generate comprehensive business plans
- **Data Analysis**: Analyze business metrics and get insights
- **Multilingual**: English, Arabic, Bengali support
- **100% Private**: All processing happens locally
- **Zero Cost**: No API keys or subscriptions required

## Tech Stack
### Frontend
- React 18 with TypeScript
- Vite for build tooling
- Tailwind CSS + Shadcn UI
- Wouter for routing
- TanStack Query for data fetching

### Backend
- Node.js + Express
- TypeScript
- In-memory storage (MemStorage)

### AI Models (Local - must be installed separately)
- **LLM**: Ollama with Llama 3.2 3B (or similar)
- **STT**: Whisper.cpp for speech-to-text
- **TTS**: Piper TTS for text-to-speech

## API Endpoints
- `POST /api/yusra/query` - Send message to AI
- `POST /api/yusra/strategic-plan` - Generate business plan
- `POST /api/yusra/analyze` - Analyze business data
- `POST /api/yusra/transcribe` - Convert speech to text
- `POST /api/yusra/synthesize` - Convert text to speech
- `GET /api/conversations` - List all conversations
- `GET /api/conversations/current` - Get or create current conversation
- `GET /api/messages` - Get messages for a conversation
- `GET /api/settings/health` - Check AI service status
- `GET /api/strategic-plans` - List generated plans
- `GET /api/analyses` - List business analyses

## Demo Mode
When local AI services (Ollama, Whisper, Piper) are not running, the application automatically switches to demo mode:
- Chat returns helpful demo responses explaining how to enable full AI
- Strategic planning generates template-based demo plans
- Analysis returns structured demo reports
- Settings page shows service connection status

## Environment Variables
- `OLLAMA_API` - Ollama API endpoint (default: http://localhost:11434)
- `OLLAMA_MODEL` - Model name (default: llama3.2:3b)
- `WHISPER_PATH` - Path to whisper.cpp installation
- `WHISPER_MODEL` - Whisper model size (tiny, base, small, medium)
- `PIPER_VOICES_PATH` - Path to Piper voice models

## Local AI Setup Requirements
This application requires local AI models to be running. Follow the setup documentation:

1. **Ollama**: Install and run `ollama serve`, then `ollama pull llama3.2:3b`
2. **Whisper.cpp**: Clone, build, and download models
3. **Piper TTS**: Install via pip and download voice models

## Development Commands
- `npm run dev` - Start development server
- Frontend runs on port 5000
