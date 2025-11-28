# Yusra AI - Dark Deep Professional Theme

## Design Direction
**Theme**: Dark deep professional with sophisticated glass morphism effects
**Aesthetic**: Clean, modern business application with subtle neon accents
**Primary Focus**: Clarity, usability, and professional appearance

---

## Color Palette

### Core Colors
- **Background**: Deep dark blue `hsl(240, 25%, 8%)`
- **Cards/Surfaces**: Dark blue `hsl(240, 20%, 12%)`
- **Foreground**: Bright white `hsl(210, 40%, 96%)`
- **Border**: Subtle blue `hsl(240, 20%, 18%)`

### Accent Colors
- **Primary (Cyan)**: `hsl(180, 100%, 50%)` - Main actions, highlights
- **Secondary (Purple)**: `hsl(270, 60%, 50%)` - Alternative actions
- **Accent (Teal)**: `hsl(170, 100%, 45%)` - Supporting highlights
- **Destructive**: `hsl(0, 84%, 60%)` - Danger/delete actions

### Text Colors
- **Primary Text**: Bright white `hsl(210, 40%, 96%)`
- **Secondary Text**: Soft gray `hsl(210, 15%, 70%)`
- **Muted Text**: Subtle gray `hsl(215, 15%, 50%)`

---

## Typography

### Fonts
- **Headings (H1-H6)**: Rajdhani (300, 400, 500, 600, 700)
- **Body Text**: Inter (300, 400, 500, 600, 700)
- **Code/Data**: JetBrains Mono (400, 700)

### Hierarchy
- H1: 48px bold (section titles)
- H2: 36px bold (subsection titles)
- H3: 28px semibold (feature titles)
- Body: 16px regular (default text)
- Small: 14px regular (supporting text)
- Caption: 12px regular (labels, hints)

---

## Visual Effects

### Glass Morphism
All major containers use glass effect:
- Backdrop blur: 12px (xl)
- Background: Semi-transparent dark card color (20-50% opacity)
- Border: Subtle white/10% opacity
- Smooth transitions on all states

### Hover Effects
- Scale up slightly (-2% translate Y)
- Enhanced glow (cyan 0 0 30px at 20% opacity)
- Increased shadow depth
- 300ms smooth transition

### Neon Accents (Subtle)
- Cyan glow on primary elements
- Purple glow on secondary elements
- Used sparingly for focus and active states
- Text shadow: `0 0 20px rgba(0, 255, 255, 0.3)`

### Gradient Accents
- Primary-to-accent gradients for CTAs
- Subtle background gradients (135deg dark blue variants)
- Linear transitions for smooth appearance

---

## Responsive Design

### Breakpoints
- **Mobile**: 0-640px (full-width, stacked layouts)
- **Tablet**: 641-1024px (2-column grids, adjusted spacing)
- **Desktop**: 1025px+ (multi-column layouts, full sidebar)

### Touch Interactions
- Active state: `scale-95` with brightness reduction
- Smooth 100ms transitions
- Larger touch targets (44px minimum)
- No hover effects on touch devices

### Layout Patterns
- Sidebar: Responsive collapse on mobile
- Grids: Single column on mobile, 2+ on desktop
- Spacing: Scaled padding/gaps for device size
- Floating elements: Fixed positioning preserved

---

## Components

### Buttons
- **Primary**: Cyan background with dark text
- **Secondary**: Purple background with dark text
- **Outline**: Transparent border with text color
- **Ghost**: Transparent, subtle hover effect
- **Sizes**: sm (8px), default (9px), lg (10px), icon (9×9px)
- **Effects**: Active press animation, hover elevation

### Cards
- Glass morphism background
- Subtle border (white/5-10%)
- Enhanced hover state with increased blur
- Rounded corners: 8px

### Forms
- Dark input backgrounds
- Cyan focus ring
- Label above input pattern
- Error states in red
- Success states in green

### Navigation
- Sidebar with responsive collapse
- Active indicator: left border + highlight
- Hover: subtle elevation effect
- Current page: cyan glow

---

## Animation & Interaction

### Transitions
- Default duration: 300ms
- Easing: ease-in-out
- Scale animations: 200ms
- Color changes: 300ms

### Animations
- Fade in/out: 300ms
- Slide animations: 300ms
- Glow pulse: 2s infinite
- Loading spinner: continuous

### Touch Feedback
- Active state: immediate visual feedback
- Press animation: 95% scale
- Release: smooth return to normal
- No delay on touch devices

---

## Accessibility

- **Focus Indicators**: Cyan glow ring
- **Contrast**: Minimum 4.5:1 on all text
- **Keyboard Navigation**: Full support with visible indicators
- **ARIA Labels**: All icon buttons labeled
- **Screen Readers**: Semantic HTML with proper roles
- **Touch**: 44px minimum target size
- **Color**: Not sole indicator - use icons and text

---

## Implementation Rules

1. **Always use semantic color variables** - Don't hardcode colors
2. **Glass morphism on all containers** - Creates visual consistency
3. **Subtle effects only** - No overwhelming animations
4. **Dark theme only** - One consistent appearance
5. **Responsive by default** - Mobile-first approach
6. **Smooth transitions** - 200-300ms on all interactions
7. **High contrast** - Ensure readability always
8. **Consistent spacing** - Use 4px grid system
9. **Touch-friendly** - Test on mobile devices
10. **Performance-first** - Minimize repaints and reflows

---

## Do's and Don'ts

### Do:
- Use glass panels for major sections
- Apply subtle glows on interactive elements
- Implement smooth hover transitions
- Ensure responsive layouts
- Use semantic HTML
- Test on multiple devices
- Maintain dark theme consistency

### Don't:
- Use bright neon colors (cyan only for accents)
- Create jarring animations
- Forget accessibility requirements
- Hard-code color values
- Skip mobile optimization
- Add unnecessary visual effects
- Use light backgrounds or light mode
