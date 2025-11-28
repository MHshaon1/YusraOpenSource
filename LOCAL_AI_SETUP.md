# Yusra AI - Local AI Models Setup Guide

This guide will help you install and run the required local AI models for Yusra AI to function at full capacity.

## Overview

Yusra AI uses three open-source AI models that run 100% locally on your machine:

1. **Ollama** - Large Language Model (LLM) for intelligent conversations
2. **Whisper.cpp** - Speech-to-Text (STT) for voice input
3. **Piper** - Text-to-Speech (TTS) for voice output

## Prerequisites

- **CPU**: Intel/AMD processor with 4+ cores (8+ cores recommended)
- **RAM**: Minimum 8GB (16GB+ for better performance)
- **Storage**: 10GB+ free space for models
- **Network**: Internet connection for initial model downloads

---

## 1. Ollama (Large Language Model)

### Installation

**macOS:**
```bash
# Download from official website
# https://ollama.ai/download
# Or use Homebrew
brew install ollama
```

**Linux (Ubuntu/Debian):**
```bash
curl https://ollama.ai/install.sh | sh
```

**Windows:**
```bash
# Download installer from https://ollama.ai/download/windows
# Run the installer and follow prompts
```

### Setup and Running

1. **Start Ollama service:**
```bash
ollama serve
# Server will start on http://localhost:11434
```

2. **Pull the model (in a new terminal):**
```bash
ollama pull llama3.2:3b
# Alternative: ollama pull llama2:7b (larger, more capable)
# Alternative: ollama pull mistral:7b (faster, more efficient)
```

3. **Verify installation:**
```bash
curl http://localhost:11434/api/tags
```

### Model Options

- **llama3.2:3b** (Recommended) - 3.5GB, balanced performance/speed
- **llama2:7b** - 4GB, better quality responses
- **mistral:7b** - 4GB, faster inference
- **neural-chat:7b** - 4GB, optimized for conversation

---

## 2. Whisper.cpp (Speech-to-Text)

### Installation

**Clone and Build:**
```bash
# Clone the repository
git clone https://github.com/ggerganov/whisper.cpp.git
cd whisper.cpp

# Build (macOS/Linux)
make

# For GPU acceleration (optional)
make WHISPER_CUDA=1  # NVIDIA GPU
make WHISPER_COREML=1  # Apple Metal
```

**Windows (with MinGW):**
```bash
# Install MinGW if needed
# Then run
make
```

### Download Models

```bash
# Download model (choose one)
./models/download-ggml-model.sh base
# Alternative: tiny (39MB), small (140MB), medium (494MB), large (1.5GB)

# Example for tiny model (fastest)
./models/download-ggml-model.sh tiny
```

### Test Installation

```bash
# Record audio or use existing audio file
./main -m models/ggml-base.bin -f samples/jfk.wav

# Or use with microphone (Linux)
rec -t wav -c 1 -r 16000 - | ./main -m models/ggml-base.bin -f -
```

---

## 3. Piper (Text-to-Speech)

### Installation

**Python-based installation:**

```bash
# Install Python 3.8+ if not already installed
# Then install Piper

# Using pip
pip install piper-tts

# Or from GitHub
git clone https://github.com/rhasspy/piper.git
cd piper
pip install -e .
```

### Download Voice Models

```bash
# Create voice directory
mkdir -p ~/.local/share/piper/voices

# Download English voice (recommended)
wget -O ~/.local/share/piper/voices/en-US-default.onnx.json \
  https://huggingface.co/rhasspy/piper-voices/resolve/main/en/en_US/libritts_high/en_US-libritts_high-medium.onnx.json

wget -O ~/.local/share/piper/voices/en_US-libritts_high-medium.onnx \
  https://huggingface.co/rhasspy/piper-voices/resolve/main/en/en_US/libritts_high/en_US-libritts_high-medium.onnx

# Other voices available at https://huggingface.co/rhasspy/piper-voices
```

### Test Installation

```bash
# Simple test
echo "Hello, I am Yusra AI" | piper --model en_US-libritts_high-medium --output_file output.wav

# Play the audio
ffplay output.wav  # or your preferred audio player
```

---

## Configuration in Yusra AI

### Environment Variables

Create or edit `.env` file in your project root:

```env
# Ollama Configuration
OLLAMA_API=http://localhost:11434
OLLAMA_MODEL=llama3.2:3b

# Whisper Configuration
WHISPER_PATH=./whisper.cpp
WHISPER_MODEL=base

# Piper Configuration
PIPER_PATH=/usr/local/bin/piper
PIPER_VOICES_PATH=~/.local/share/piper/voices
PIPER_VOICE=en_US-libritts_high-medium
```

### Verify All Services

```bash
# Terminal 1: Start Ollama
ollama serve

# Terminal 2: Test Whisper
cd whisper.cpp
./main -m models/ggml-base.bin -f test_audio.wav

# Terminal 3: Test Piper
echo "Test" | piper --model en_US-libritts_high-medium

# Terminal 4: Start Yusra AI
npm run dev
```

---

## Running Yusra AI with Local Models

### Full Setup (All Services Running)

**macOS/Linux:**
```bash
# Terminal 1: Ollama
ollama serve

# Terminal 2: Yusra AI
cd your-yusra-project
npm run dev
```

**Windows (using PowerShell):**
```powershell
# Terminal 1: Ollama
ollama serve

# Terminal 2: Yusra AI
cd your-yusra-project
npm run dev
```

### Demo Mode (When Services Unavailable)

Yusra AI automatically switches to demo mode if AI services aren't available:
- Responses are template-based but functional
- Helps you test UI/UX without full setup
- All features work as expected

---

## Troubleshooting

### Ollama Issues

**Port already in use:**
```bash
lsof -i :11434  # Check what's using port 11434
# Change port in config or kill the process
```

**Out of memory:**
- Reduce model size (use `tiny` or `base` instead of `large`)
- Increase swap space on your system
- Close other applications

### Whisper Issues

**Model file too large:**
- Download smaller model: `tiny` or `base`
- Check disk space: `df -h`

**Build errors:**
- Ensure gcc/clang is installed: `apt-get install build-essential`
- Update to latest code: `git pull`

### Piper Issues

**Voice files not found:**
- Check path: `ls ~/.local/share/piper/voices`
- Download models again
- Ensure permissions: `chmod +x ~/.local/share/piper/voices/*`

---

## Performance Optimization

### For Low-End Hardware (4GB RAM)

```bash
# Use smallest models
ollama pull llama2:3b
ollama pull mistral:3b
./models/download-ggml-model.sh tiny

# Reduce inference threads
OLLAMA_NUM_THREAD=2 ollama serve
```

### For High-End Hardware (16GB+ RAM)

```bash
# Use larger models for better quality
ollama pull llama2:13b
ollama pull neural-chat:13b
./models/download-ggml-model.sh medium

# Increase inference threads
OLLAMA_NUM_THREAD=8 ollama serve
```

### GPU Acceleration

**NVIDIA (CUDA):**
```bash
# Install CUDA toolkit
# Then build Whisper with CUDA
make WHISPER_CUDA=1

# For Ollama, check compatibility at https://ollama.ai
```

**Apple Silicon (Metal):**
```bash
# Build Whisper with CoreML
make WHISPER_COREML=1

# Ollama supports Metal acceleration natively
```

---

## Resources

- **Ollama**: https://ollama.ai
- **Whisper.cpp**: https://github.com/ggerganov/whisper.cpp
- **Piper**: https://github.com/rhasspy/piper
- **Model Hub**: https://huggingface.co/

---

## Support

If you encounter issues:

1. Check the troubleshooting section above
2. Verify all services are running: Check system logs
3. Test each service independently
4. Consult official documentation for each tool

Enjoy using Yusra AI with full local AI capabilities!
