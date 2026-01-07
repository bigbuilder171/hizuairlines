# 🎨 Design System Documentation

## Color Palette

### Primary Colors
```css
Sky Light:     #E8F4F8  /* Background base */
Sky Medium:    #B8D8E8  /* Secondary backgrounds */
Sky Blue:      #7EB3D4  /* Accents */
Accent:        #5B9FD8  /* Primary actions */
```

### Navy & Contrast
```css
Navy Deep:     #1A2B3C  /* Headers, dark text */
Navy Medium:   #2C3E50  /* Body text */
Navy Light:    #4A5F7F  /* Secondary text */
```

### Sunrise Gradient (Hero Background)
```css
Sunrise Gold:  #FFD89C
Sunrise Peach: #FFB997
Sunrise Pink:  #FF9A9E
```

### Utility Colors
```css
Success:       #6BCFA0  /* Confirmations */
Warning:       #FFB84D  /* Alerts */
Error:         #FF6B6B  /* Errors */
```

## Typography

### Font Family
- **Primary**: Inter
- **Fallback**: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif

### Font Sizes
```css
xs:   0.75rem  (12px)
sm:   0.875rem (14px)
base: 1rem     (16px)
lg:   1.125rem (18px)
xl:   1.25rem  (20px)
2xl:  1.5rem   (24px)
3xl:  2rem     (32px)
4xl:  2.5rem   (40px)
5xl:  3rem     (48px)
```

### Font Weights
```css
Light:     300
Regular:   400
Medium:    500
Semibold:  600
Bold:      700
```

## Spacing System

Based on 8px grid:
```css
xs:   0.5rem  (8px)
sm:   1rem    (16px)
md:   1.5rem  (24px)
lg:   2rem    (32px)
xl:   3rem    (48px)
2xl:  4rem    (64px)
3xl:  6rem    (96px)
```

## Border Radius

```css
sm:  8px   /* Small elements */
md:  16px  /* Cards, buttons */
lg:  24px  /* Large cards */
xl:  32px  /* Hero sections */
```

## Neumorphic Shadows

### Raised Effect
```css
box-shadow: 
  12px 12px 24px rgba(163, 177, 198, 0.6),
  -12px -12px 24px rgba(255, 255, 255, 0.9);
```

### Inset Effect
```css
box-shadow: 
  inset 6px 6px 12px rgba(163, 177, 198, 0.5),
  inset -6px -6px 12px rgba(255, 255, 255, 0.5);
```

### Pressed Effect
```css
box-shadow: 
  inset 4px 4px 8px rgba(163, 177, 198, 0.5),
  inset -4px -4px 8px rgba(255, 255, 255, 0.5);
```

## Animation Timings

### Durations
```css
fast:   150ms  /* Micro-interactions */
base:   300ms  /* Standard transitions */
slow:   500ms  /* Content reveals */
slower: 800ms  /* Page transitions */
```

### Easing Functions
```css
ease-out-soft:    cubic-bezier(0.33, 1, 0.68, 1)
ease-in-soft:     cubic-bezier(0.32, 0, 0.67, 0)
ease-in-out-soft: cubic-bezier(0.65, 0, 0.35, 1)
ease-bounce:      cubic-bezier(0.34, 1.56, 0.64, 1)
```

## Component Variants

### Button Variants
- **Primary**: Gradient background, white text
- **Secondary**: Neumorphic with text color
- **Outline**: Transparent with colored border
- **Ghost**: Transparent, minimal styling

### Button Sizes
- **sm**: Small (padding: 8px 16px)
- **md**: Medium (padding: 16px 32px)
- **lg**: Large (padding: 24px 48px)

### Card Variants
- **raised**: Default elevated card
- **flat**: Subtle elevation
- **inset**: Pressed/sunken appearance

## Layout Guidelines

### Container Widths
```css
max-width: 1280px;
padding: 0 32px;

@mobile: padding: 0 24px;
```

### Grid Systems
```css
/* Destinations Grid */
grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
gap: 48px;

/* Features Grid */
grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
gap: 48px;
```

## Motion Design Principles

### 1. Purposeful Movement
- Every animation serves a function
- No gratuitous motion
- Guides user attention

### 2. Consistent Timing
- Use standard durations (300ms, 500ms)
- Maintain rhythm across interactions
- Sync related animations

### 3. Natural Easing
- Soft, organic curves
- No linear motion (except parallax)
- Bounce for playful moments

### 4. Performance First
- GPU-accelerated properties only
- `transform` and `opacity` preferred
- Avoid animating `width`, `height`, `top`, `left`

### 5. Accessibility
- Respect `prefers-reduced-motion`
- Provide instant alternatives
- Never block interaction

## Responsive Breakpoints

```css
Mobile:  max-width: 768px
Tablet:  max-width: 1024px
Desktop: min-width: 1025px
```

### Mobile Adjustments
- Single column layouts
- Larger touch targets (min 44px)
- Simplified animations
- Reduced padding/margins

## Icon System

### Icon Sizes
- Small: 16px
- Medium: 24px (default)
- Large: 32px

### Icon Animation Patterns
```javascript
// Airplane: Takeoff motion
y: [-2, -6, -2]
rotate: [-45, -35, -45]

// Calendar: Pulse
scale: [1, 1.1, 1]

// Location: Bounce
y: [0, -4, 0]
```

## Accessibility Standards

### Color Contrast
- Text on light bg: Minimum 4.5:1
- Large text: Minimum 3:1
- Interactive elements: Clear focus states

### Motion Preferences
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

### Keyboard Navigation
- Visible focus indicators
- Logical tab order
- Skip links for main content

## Best Practices

### ✅ Do
- Use CSS variables for consistency
- Implement smooth transitions
- Test on mobile devices
- Respect user preferences
- Keep animations under 500ms

### ❌ Don't
- Mix animation libraries unnecessarily
- Block user interaction with animations
- Ignore reduced motion settings
- Use overly complex shadows
- Animate too many properties at once

## Usage Examples

### Creating a Neumorphic Button
```jsx
<Button 
  variant="primary" 
  size="lg"
  icon={AirplaneIcon}
>
  Book Flight
</Button>
```

### Implementing Scroll Animation
```jsx
const [ref, inView] = useInView({ threshold: 0.2 });

<motion.div
  ref={ref}
  initial={{ opacity: 0, y: 30 }}
  animate={inView ? { opacity: 1, y: 0 } : {}}
>
  Content
</motion.div>
```

### Using Animation Variants
```jsx
import { staggerContainer, staggerItem } from '../utils/animations';

<motion.div variants={staggerContainer}>
  {items.map(item => (
    <motion.div variants={staggerItem}>
      {item}
    </motion.div>
  ))}
</motion.div>
```

---

This design system ensures consistency, accessibility, and premium feel across the entire Hizu Airlines experience.
