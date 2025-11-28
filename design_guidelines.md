# Quantum Glass Business Cloud - Design Guidelines

**App Name**: Quantum Glass Business Cloud
**Tagline**: Alpha Generation
**Theme**: Professional dark navy with cyan and orange accents
**Aesthetic**: Premium business dashboard with glass morphism effects

---

## Color Palette

### Primary Colors
| Element | Color | HSL |
|---------|-------|-----|
| Background | Deep Navy | 220° 35% 5% |
| Card/Surface | Dark Blue | 220° 30% 10% |
| Foreground | Bright White | 210° 40% 96% |
| Border | Subtle Blue | 220° 25% 15% |

### Accent Colors
- **Primary (Cyan)**: `hsl(180, 100%, 50%)` - Main highlights, active states
- **Secondary (Purple)**: `hsl(280, 70%, 50%)` - Alternative actions
- **Accent (Teal)**: `hsl(175, 100%, 45%)` - Supporting highlights
- **Destructive (Red)**: `hsl(0, 84%, 60%)` - Danger/delete

### Chart Colors
- **Chart 1 (Cyan)**: `hsl(180, 100%, 50%)`
- **Chart 2 (Orange)**: `hsl(35, 100%, 50%)`
- **Chart 3 (Yellow)**: `hsl(55, 100%, 55%)`
- **Chart 4 (Purple)**: `hsl(280, 70%, 50%)`
- **Chart 5 (Blue)**: `hsl(200, 100%, 50%)`

---

## Typography

### Font Families
- **Display/Headings**: Rajdhani (300, 400, 500, 600, 700)
- **Body Text**: Inter (300, 400, 500, 600, 700)
- **Code/Data**: JetBrains Mono (400, 700)

### Text Hierarchy
- **H1**: 48px bold (main titles)
- **H2**: 36px bold (section titles)
- **H3**: 28px semibold (subsections)
- **Body**: 16px regular (default)
- **Small**: 14px regular (supporting)
- **Caption**: 12px regular (labels)

### Text Colors
- **Primary**: Bright white (`hsl(210, 40%, 96%)`)
- **Secondary**: Soft gray (`hsl(210, 15%, 75%)`)
- **Muted**: Subtle gray (`hsl(215, 15%, 55%)`)

---

## Visual Effects

### Glass Morphism
All major containers use glass effect:
- **Backdrop Blur**: 12px (xl)
- **Background**: Semi-transparent card color (20-50% opacity)
- **Border**: Subtle white (5-10% opacity)
- **Shadow**: Subtle elevation (0 4px 20px rgba(0,0,0,0.1))
- **Hover State**: Enhanced blur, increased border opacity, cyan glow

### Elevation & Shadows
- **Subtle**: 0 1px 2px rgba(0,0,0,0.05)
- **Medium**: 0 4px 6px rgba(0,0,0,0.1)
- **Strong**: 0 10px 15px rgba(0,0,0,0.1)
- **Extra**: 0 20px 25px rgba(0,0,0,0.1)

### Interactive Effects
- **Hover**: -2% translate Y + enhanced shadow + border glow
- **Active**: 95% scale + brightness reduction
- **Focus**: Cyan glow ring
- **Transition**: 300ms smooth ease-in-out

---

## Components

### Metric Cards
- Glass background with dark transparency
- Large bold numbers (32-48px)
- Supporting label (14px muted text)
- Hover: enhanced glow, increased opacity
- Used for: KPIs, financial metrics, summaries

### Chart Containers
- Glass panel with backdrop blur
- Multi-series support (orange bars, cyan lines, etc.)
- Legend with color-coded items
- Responsive sizing

### Navigation (Sidebar)
- Dark background matching card color
- Icons with 16×16px sizing
- Active state: cyan highlight + left border
- Hover: subtle elevation + background glow
- Current page indicator: cyan color

### Buttons
- **Primary**: Cyan background, dark text
- **Secondary**: Purple background, dark text
- **Outline**: Transparent border with cyan/purple
- **Ghost**: Transparent background, hover glow
- **Sizes**: sm (8px), default (9px), lg (10px), icon (9×9px)

### Forms & Inputs
- Dark input backgrounds (`--input`)
- Cyan focus ring
- Label above pattern
- Error states in red, success in green

---

## Layout & Spacing

### Grid System
- **Sidebar**: Responsive collapse
- **Content**: 2-3 column grid on desktop, single column on mobile
- **Cards**: Consistent 16px gap between items
- **Padding**: 16-24px inside containers

### Responsive Breakpoints
- **Mobile**: 0-640px (full-width stacked)
- **Tablet**: 641-1024px (2-column layouts)
- **Desktop**: 1025px+ (multi-column, full sidebar)

### Spacing Scale
- **Extra Small**: 4px
- **Small**: 8px
- **Medium**: 12px
- **Large**: 16px
- **Extra Large**: 24px
- **Huge**: 32px

---

## Animations & Interactions

### Transitions
- **Default Duration**: 300ms
- **Easing**: ease-in-out
- **Scale Animations**: 200ms
- **Color Changes**: 300ms

### Touch Interactions
- **Active State**: Immediate visual feedback
- **Press Animation**: 95% scale + brightness reduction
- **Release**: Smooth return to normal
- **No Hover**: Touch devices skip hover effects

### Animations
- **Fade**: 300ms opacity change
- **Slide**: 300ms position change
- **Scale**: 200ms size change
- **Glow**: 2s infinite pulse

---

## Accessibility

- **Focus Indicators**: Cyan glow ring on interactive elements
- **Contrast**: Minimum 4.5:1 on all text
- **Keyboard Navigation**: Full support with visible indicators
- **ARIA Labels**: All icon buttons labeled
- **Screen Readers**: Semantic HTML with proper roles
- **Touch Targets**: 44px minimum for touch devices
- **Color**: Not sole indicator - use icons and text combined

---

## Implementation Rules

1. **Use semantic color variables** - Never hardcode colors
2. **Glass morphism on containers** - Creates consistency
3. **Cyan for primary actions** - Clear visual hierarchy
4. **Orange/yellow for charts** - Data visualization clarity
5. **Dark theme only** - One consistent appearance
6. **Smooth transitions** - 200-300ms on all interactions
7. **High contrast text** - Ensure readability always
8. **Responsive by default** - Mobile-first approach
9. **Touch-friendly** - 44px minimum targets
10. **Performance-first** - Minimize repaints

---

## Design System Do's & Don'ts

### Do:
- Use glass panels for major sections
- Apply subtle glows on interactive elements
- Implement smooth hover transitions
- Test on multiple device sizes
- Use semantic HTML structure
- Maintain dark theme consistency
- Ensure high color contrast

### Don't:
- Use bright neon colors (cyan/orange only for accents)
- Create jarring animations
- Skip accessibility requirements
- Hard-code color values
- Forget mobile optimization
- Add unnecessary visual effects
- Use light theme or light mode variants
