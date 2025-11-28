# Yusra - The EAY Engineering AI - Design Guidelines

**App Name**: Yusra  
**Tagline**: The EAY Engineering AI - Beyond Imagination  
**Theme**: Professional dark with vibrant neon accents  
**Aesthetic**: Alpha Business Portal with glass morphism effects

---

## Color Palette

### Primary Colors
- **Background**: Deep Navy `hsl(220, 35%, 5%)`
- **Card/Surface**: Dark Blue `hsl(220, 30%, 10%)`
- **Foreground**: Bright White `hsl(210, 40%, 96%)`

### Neon Accents (Vibrant)
- **Primary (Cyan)**: `hsl(180, 100%, 50%)` - Bright cyan for main actions
- **Chart 2 (Orange)**: `hsl(35, 100%, 50%)` - Vibrant orange for data
- **Chart 3 (Yellow)**: `hsl(55, 100%, 55%)` - Bright yellow highlights
- **Chart 4 (Purple)**: `hsl(280, 70%, 50%)` - Rich purple for secondary
- **Chart 5 (Blue)**: `hsl(200, 100%, 50%)` - Bright blue for charts

### Accent Colors
- **Accent (Teal)**: `hsl(175, 100%, 45%)`
- **Destructive**: `hsl(0, 84%, 60%)`

---

## Typography

- **Display/Headings**: Rajdhani
- **Body**: Inter
- **Code**: JetBrains Mono

---

## Components

### Glass Morphism
- Backdrop blur: 12px (xl)
- Background: Semi-transparent dark (20-50% opacity)
- Border: White/5-10% opacity
- Smooth transitions: 300ms

### Dashboard Cards
- Metric cards with large bold numbers
- Chart containers with neon-colored visualizations
- Responsive grid layout

### Voice Mode
- Real-time microphone access via getUserMedia
- Audio recording with MediaRecorder API
- Transcription via /api/yusra/transcribe endpoint
- Status indicators: listening, thinking, speaking
- Toast notifications for user feedback

---

## Voice Implementation

1. Click microphone button to start recording
2. Browser requests microphone permission
3. MediaRecorder captures audio as user speaks
4. Click again to stop recording
5. Audio blob sent to transcribe endpoint
6. Transcribed text appears in input field
7. User can edit or send immediately

---

## Key Features

✓ Dark theme with neon accents  
✓ Glass morphism effects  
✓ Responsive layouts (mobile, tablet, desktop)  
✓ Voice recording and transcription  
✓ Multi-language support  
✓ Real-time status indicators  
✓ Touch-friendly interactions  
✓ Smooth animations (300ms)
