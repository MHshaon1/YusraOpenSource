# QUANTUM CUBE - Design Guidelines

## App Identity
**Name**: QUANTUM CUBE (Business Cloud)
**Tagline**: "Alpha Generation Business OS powered by Yusra AI"
**Theme**: Futuristic dark cyberpunk with neon accents
**Aesthetic**: High-tech command center with glass morphism and neon glows

---

## 🎯 Color Palette

### Core Colors
| Element | Color | Hex | HSL |
|---------|-------|-----|-----|
| Background | Deep Space Blue | `#0A0A1F` | 240° 30% 8% |
| Cards/Surface | Dark Blue-Purple | — | 240° 25% 13% |
| Primary (Accent) | Neon Cyan | `#00FFFF` | 180° 100% 50% |
| Secondary | Neon Purple | `#FF00FF` | 300° 100% 50% |
| Accent | Neon Green | `#00FF7F` | 150° 100% 50% |
| Destructive | Bright Red | — | 0° 100% 60% |
| Text | Bright White | — | 210° 40% 98% |
| Borders | Dark Gray-Blue | — | 240° 25% 25% |
| Muted Text | Medium Gray | — | 215° 20% 65% |

### Chart Colors (5 Neon Variants)
- Cyan: `#00FFFF`
- Purple: `#FF00FF`
- Green: `#00FF7F`
- Yellow: `#FFFF00`
- Orange: `#FF9900`

---

## 🔤 Typography System

### Font Stack
| Font | Usage | Weights | Source |
|------|-------|---------|--------|
| Rajdhani | Headings (h1-h6) | 300, 400, 500, 600, 700 | Google Fonts |
| Inter | Body text, UI elements | 300, 400, 500, 600, 700 | Google Fonts |
| JetBrains Mono | Code, data displays | 400, 700 | Google Fonts |

### Text Rendering
- Anti-aliased rendering
- Custom selection styles: cyan glow on text selection
- H1-H6 use Rajdhani (display font)
- Body text uses Inter (system font)

---

## 🎨 Visual Effects & Styling

### Glass Morphism

**`.glass-panel`**
- Semi-transparent backdrop blur (md)
- Border: white/10% opacity
- Shadow: lg with blue tint
- Used for: Main panels, containers

**`.glass-card`**
- 40-60% opacity backdrop blur
- Border: white/5% opacity
- Hover state:
  - Border: primary/30% (cyan glow)
  - Shadow: 0 0 15px rgba(0,255,255,0.1)

### Neon Glow Effects

**Text Glows**
- `.neon-text-cyan`: 0 0 10px rgba(0,255,255,0.5)
- `.neon-text-purple`: 0 0 10px rgba(255,0,255,0.5)
- `.neon-text-green`: 0 0 10px rgba(0,255,127,0.5)

**Border Glows**
- `.neon-border-cyan`: Box-shadow with cyan glow + inset
- `.neon-border-purple`: Box-shadow with purple glow + inset
- `.neon-border-green`: Box-shadow with green glow + inset

**Intense Glows**
- `.neon-glow-cyan`: Strong cyan text shadow with dual-layer glow
- `.neon-glow-purple`: Strong purple text shadow with dual-layer glow

### Background Gradients

**Body Background**: 3-layer radial gradient
- Cyan gradient at top-left (180°, 40% opacity)
- Purple gradient at left (300°, 40% opacity)
- Green gradient at bottom (150°, 20% opacity)
- Fixed attachment (doesn't scroll)
- Base: Deep space blue

---

## 🔘 Button Variants

### Button Types
| Variant | Style | Usage |
|---------|-------|-------|
| `default` | Neon cyan bg, dark text, border | Primary actions |
| `destructive` | Red bg, white text, border | Delete/danger actions |
| `outline` | Transparent, inherits color, subtle shadow | Secondary actions |
| `secondary` | Neon purple bg, white text, border | Alternative actions |
| `ghost` | Transparent, no background | Tertiary/subtle actions |
| `link` | Text only with underline | Navigation links |

### Button Sizes
- `sm`: 8px height, extra small text
- `default`: 9px height (standard)
- `lg`: 10px height, larger padding
- `icon`: 9×9px (for icon-only buttons)

### Button Effects
- Hover elevation animation (smooth 300ms)
- Active state: scale 0.98
- Rounded corners: 0.5rem (8px)
- Icon sizing: 4×4 with no-shrink

---

## 🎭 Icon Library

**Icon Set**: Lucide React icons
**Default Size**: 4×4 pixels (customizable)

### Usage Areas
- Sidebar navigation
- Action buttons
- Status indicators
- Data visualization

---

## 📐 Spacing & Dimensions

| Property | Value |
|----------|-------|
| Border Radius | 0.5rem (8px) |
| Sidebar Width | Full container (responsive) |
| Default Padding | 4px, 8px, 12px, 16px scale |
| Gap Spacing | Consistent 12px between elements |

---

## 🖥️ Sidebar Design

### Header Section
- **Gradient Background**: Cyan → Purple → Green blend
- **Title**: "QUANTUM CUBE" (Rajdhani, bold, 2xl)
- **Tagline**: "Business Cloud" (tiny, uppercase, cyan color)
- **Effect**: Neon glow effect on title text

### Navigation Items
- **Active State**: 
  - Cyan glow effect
  - Left border indicator
  - Background highlight
  - Smooth 300ms transition
- **Hover State**: 
  - Accent green glow
  - Enhanced shadow
- **Layout**: Icon + text with 12px gap

### User Profile Card (Bottom)
- **Avatar**: Circular with gradient (purple → cyan)
- **Name Display**: Bold, truncated text
- **Role Badge**: Cyan outline, semi-transparent background
- **Layout**: Flexbox with gap spacing

---

## 📱 Responsive Behavior

### Breakpoints
- **Desktop** (1024px+): Full sidebar + multi-column layouts
- **Tablet** (768px-1023px): Collapsible sidebar, 2-column grids become single column
- **Mobile** (<768px): Bottom navigation bar, full-width components

### Animations
- **Library**: Framer Motion
- **Duration**: 300ms standard
- **Easing**: ease-in-out
- Effects: Hover elevations, slide animations, fade-ins

---

## 🔧 Components & Interactions

### UI Framework
- **Base Components**: Radix UI (accessible, unstyled)
  - Dialog/Modal
  - Dropdown menus
  - Tooltips
  - Tabs
  - Forms
  - Scroll areas

### Notifications
- **Toast Notifications**: Sonner library
- **Position**: Top-right
- **Auto-dismiss**: Default enabled
- **Colors**: Use semantic colors (success, error, warning)

---

## ✨ Overall Aesthetic

**Style**: Futuristic Cyberpunk + Glass Morphism
**Mood**: Professional yet cutting-edge, high-tech command center
**Target**: Modern business SaaS with tech appeal
**Key Visuals**:
- Neon glows in cyan, purple, and green
- Deep blue background with subtle radial gradients
- Bright cyan and purple accents
- Smooth glass surfaces with backdrop blur
- Minimal shadows for clean, modern look

---

## 🎯 Design System Rules

1. **Always use semantic color names** (primary, secondary, accent, destructive)
2. **Glass morphism on all containers** - blend the background into the surfaces
3. **Neon glows on interactive elements** - hover and focus states should glow
4. **Rajdhani for headings** - maintain visual hierarchy with display font
5. **Inter for body text** - ensure readability with clean sans-serif
6. **Fixed radial gradient background** - always present, never scrolls
7. **Dark theme only** - no light mode variants
8. **High contrast** - white text on dark backgrounds guaranteed
9. **Smooth transitions** - all interactions 200-300ms duration
10. **Consistency** - reuse `.glass-panel`, `.neon-text-*`, `.neon-border-*` classes

---

## Accessibility

- Focus indicators on all interactive elements (cyan glow)
- ARIA labels for icon-only buttons
- Keyboard shortcuts for common actions
- High contrast text ratios (guaranteed by neon colors)
- Color-blind friendly: Use shapes/icons in addition to color
- Screen reader support via Radix UI semantics
