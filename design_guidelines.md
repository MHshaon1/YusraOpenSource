# Yusra AI - Design Guidelines

## Design Approach
**System-Based Approach** drawing inspiration from Linear's typography hierarchy, Material Design's structured layouts, and Notion's content organization. This is a utility-focused business productivity tool requiring clarity, efficiency, and professional polish.

## Core Design Principles
1. **Clarity First**: Information hierarchy that guides users through complex AI interactions
2. **Professional Polish**: Enterprise-grade appearance that builds trust
3. **Responsive Feedback**: Clear visual states for AI processing, voice recording, and streaming responses
4. **Spatial Organization**: Distinct zones for input, conversation, and analysis outputs

---

## Typography System

**Font Families** (via Google Fonts CDN):
- Primary: Inter (400, 500, 600, 700) - UI elements, body text
- Monospace: JetBrains Mono (400, 500) - Code snippets, technical data

**Hierarchy**:
- Hero Heading: text-5xl font-bold (48px)
- Section Heading: text-3xl font-semibold (30px)
- Subsection: text-xl font-semibold (20px)
- Body: text-base (16px)
- Small: text-sm (14px)
- Caption: text-xs (12px)

---

## Layout System

**Spacing Primitives**: Use Tailwind units of **2, 4, 6, 8, 12, 16** for consistent rhythm
- Component padding: p-4 to p-8
- Section spacing: space-y-6 to space-y-12
- Card gaps: gap-4 to gap-6

**Grid System**:
- Main layout: Two-column split (sidebar + content area)
- Dashboard cards: 2-3 column grid on desktop (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Feature sections: Single column with max-w-4xl centering

---

## Component Library

### Navigation
- **Top Navigation Bar**: Fixed header with logo, language selector, user profile
- **Sidebar**: Collapsible navigation (240px width) with icons + labels
  - Sections: Chat, Strategic Planning, Data Analysis, Voice Settings, History

### Voice Chat Interface
- **Main Chat Container**: Central conversation area with message bubbles
  - User messages: Right-aligned
  - AI messages: Left-aligned with avatar/icon
- **Voice Input Visualizer**: Waveform animation during recording (center-bottom)
- **Microphone Button**: Large circular FAB (floating action button) with pulse animation during listening
- **Status Indicators**: Subtle chips showing "Thinking...", "Speaking...", "Listening..."

### Strategic Planning Module
- **Form Section**: Multi-step wizard for input collection
  - Goal input field
  - Industry selector dropdown
  - Timeframe picker
- **Generated Plan Display**: Structured document layout
  - Collapsible sections (Executive Summary, Market Analysis, etc.)
  - Print/Export button in header
  - Progress indicator for generation

### Business Analysis Dashboard
- **Data Input Panel**: Textarea or file upload zone
- **Analysis Type Selector**: Segmented control (Financial, Trend, Risk, Opportunity)
- **Results Display**: Card-based layout
  - Key Insights card
  - Trends & Patterns visualization area
  - Actionable Recommendations list
  - Next Steps checklist

### Conversation History
- **Timeline View**: Chronological list of past conversations
- **Search Bar**: Full-text search with filters (date, language, type)
- **Conversation Cards**: Preview with timestamp, first message, language badge

### Forms & Inputs
- **Text Input**: Rounded corners (rounded-lg), focus ring, label above
- **Text Area**: Auto-expanding for long content
- **Dropdowns**: Custom styled with chevron icon
- **Voice Button States**: Idle, Recording (pulse), Processing (spinner), Error (shake)

### Feedback Elements
- **Loading States**: Skeleton screens for content areas, spinner for short waits
- **Toast Notifications**: Top-right positioned, auto-dismiss
- **Error Messages**: Inline validation under inputs, alert banners for critical errors

---

## Images

**Hero Section Image**: 
- Abstract AI/technology visualization showing neural network or voice waveforms
- Position: Full-width background with gradient overlay
- Dimensions: 1920x800px recommended
- Treatment: Subtle blur or 40% opacity overlay for text readability

**Feature Icons**:
- Microphone icon for voice features
- Brain/lightbulb for strategic planning
- Chart/graph for data analysis
- Globe for multilingual support
- Place in feature grid sections

**Dashboard Placeholder Graphics**:
- Empty state illustrations for no conversation history
- Data visualization placeholders (charts/graphs)

---

## Page-Specific Layouts

### Landing/Home Page
1. **Hero Section** (60vh): Large background image with centered heading "Your Intelligent Business Assistant", subheading explaining core value, primary CTA "Start Voice Chat"
2. **Features Grid** (3 columns): Voice Interaction, Strategic Planning, Data Analysis cards with icons
3. **How It Works** (3 steps): Timeline layout showing voice input → AI processing → insights delivery
4. **Language Support**: Showcasing English, Arabic, Bengali with flags/text samples
5. **Privacy Promise**: Highlight 100% offline, zero-cost, complete privacy
6. **CTA Section**: "Get Started Free" with secondary "View Documentation" link

### Chat Interface Page
- **Left Sidebar** (20% width): Conversation history list
- **Center Panel** (60% width): Chat messages with voice visualizer at bottom
- **Right Sidebar** (20% width): Conversation settings, language toggle, voice speed controls

### Strategic Planning Page
- **Input Form** (left 40%): Wizard-style inputs
- **Preview/Output** (right 60%): Real-time generated plan with sections

### Analysis Dashboard
- **Top Bar**: Analysis type selector tabs
- **Input Section** (top 30%): Data entry area
- **Results Grid** (bottom 70%): 2-column layout for insights and recommendations

---

## Accessibility
- Focus indicators on all interactive elements
- ARIA labels for icon-only buttons
- Keyboard shortcuts for voice activation (spacebar to talk)
- High contrast text ratios (4.5:1 minimum)
- Voice feedback option for screen reader users

---

## Responsive Behavior
- **Desktop** (1024px+): Full sidebar + multi-column layouts
- **Tablet** (768px-1023px): Collapsible sidebar, 2-column grids become single column
- **Mobile** (<768px): Bottom navigation bar, full-width components, floating voice button

---

## Visual Polish
- Glassmorphism effect on overlays (backdrop-blur-lg with semi-transparent backgrounds)
- Subtle shadows for depth (shadow-sm to shadow-lg)
- Rounded corners throughout (rounded-lg for cards, rounded-full for buttons)
- Smooth transitions (transition-all duration-200) on interactive elements
- Gradient accents for primary CTAs