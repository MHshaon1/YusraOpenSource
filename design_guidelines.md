# Alpha Business Portal - Design Guidelines

## Design Approach
Professional enterprise-grade analytics dashboard with a sophisticated dark theme optimized for business intelligence, financial analysis, and strategic planning. Uses a high-contrast color system for clear data visualization and status indicators.

## Core Design Principles
1. **Data Clarity**: Information hierarchy optimized for analytical insights and business metrics
2. **Professional Authority**: Enterprise-grade appearance for business stakeholders
3. **Visual Status Encoding**: Colors convey business meaning (growth, decline, alerts)
4. **Spatial Organization**: Clear separation between data visualization, controls, and insights

---

## Color System

### Backgrounds & Base Layers
- **Main Background**: `#1B1F2B` (hsl(220, 12%, 15%))
- **Sidebar Background**: `#2A2F3D` (hsl(220, 10%, 20%))
- **Card Backgrounds**: `#2E3440` (hsl(210, 8%, 21%))

### Status & Semantic Colors
- **Positive/Growth**: `#32CD32` (Lime Green), `#00B894` (Teal)
- **Alert/Decline**: `#FF6B6B` (Red), `#FF4500` (Orange-Red), `#DC143C` (Crimson)
- **Neutral/Progress**: `#8A2BE2` (Blue-Violet), `#FF00FF` (Magenta), `#DA70D6` (Orchid)
- **Highlights/Actions**: `#00CED1` (Dark Turquoise), `#00FFFF` (Cyan), `#87CEEB` (Sky Blue)

### Typography
- **Primary Text**: `#FFFFFF` (White) - Main content
- **Secondary Text**: `#D3D3D3` (Light Gray) - Supporting information
- **Tertiary/Dividers**: `#708090` (Slate Gray) - Borders and separators

---

## Typography System

**Font Families**:
- Primary: Inter (400, 500, 600, 700) - UI elements, body text
- Monospace: JetBrains Mono (400, 500) - Data values, technical information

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
- Analytics sections: Single column with max-w-6xl width

---

## Component Library

### Navigation
- **Sidebar**: Dark background with icon + label navigation
  - Current item: Highlighted with cyan/turquoise color
  - Hover state: Subtle elevation
  - Active indicator: Left border in accent color

### Analytics Dashboards
- **Metric Cards**: Display KPIs with indicators
  - Growth arrows in lime green (`#32CD32`)
  - Decline arrows in crimson (`#DC143C`)
  - Percentage values with color coding
- **Chart Areas**: Visualization zones with multiple data series
  - Use chart color palette for different data dimensions
  - Legend indicators match data line colors

### Business Analysis Display
- **Key Metrics Grid**: Cards showing financial/operational KPIs
- **Status Indicators**: Green for positive, red for alerts
- **Data Tables**: High contrast text on dark backgrounds
- **Summary Panels**: Collapsible sections for detailed analysis

### Forms & Inputs
- **Text Input**: Rounded corners (rounded-lg), focus ring, label above
- **Buttons**: 
  - Primary (Action): Cyan/Turquoise (`#00CED1`)
  - Danger/Alert: Crimson (`#DC143C`)
  - Secondary: Slate Gray (`#708090`)

### Feedback Elements
- **Success Messages**: Lime Green (`#32CD32`)
- **Error/Alert**: Red (`#FF6B6B`) or Crimson (`#DC143C`)
- **Info/Processing**: Slate Gray (`#708090`)
- **Toast Notifications**: Top-right positioned, auto-dismiss

---

## Page-Specific Layouts

### Chat Interface Page
- **Left Sidebar** (20% width): Conversation history
- **Center Panel** (60% width): Chat messages with status indicators
- **Right Sidebar** (20% width): Settings and conversation metadata

### Strategic Planning Page
- **Input Form** (left 40%): Wizard-style inputs
- **Preview/Output** (right 60%): Real-time generated plan with visual progress

### Analysis Dashboard
- **Top Bar**: Analysis type selector tabs
- **Input Section** (top 30%): Data entry area
- **Results Grid** (bottom 70%): Multi-column layout for insights and recommendations

---

## Visual Polish
- **Glassmorphism**: Subtle backdrop-blur effects on overlays
- **Shadows**: Minimal use (shadow-sm to shadow-md) for depth
- **Borders**: Subtle divider lines in slate gray (`#708090`)
- **Rounded Corners**: rounded-lg for cards, rounded-full for buttons
- **Transitions**: Smooth duration-200 on interactive elements
- **Color Contrast**: White text on dark backgrounds for maximum readability

---

## Dark Mode
Application operates exclusively in dark mode with the color palette defined above. All text colors are light (white/gray) for optimal contrast on dark backgrounds.

---

## Responsive Behavior
- **Desktop** (1024px+): Full sidebar + multi-column layouts
- **Tablet** (768px-1023px): Collapsible sidebar, 2-column grids become single column
- **Mobile** (<768px): Bottom navigation bar, full-width components

---

## Accessibility
- Focus indicators on all interactive elements
- ARIA labels for icon-only buttons
- High contrast text ratios (4.5:1 minimum) maintained across color palette
- Color-blind friendly: Use shapes/icons in addition to color for status indicators
