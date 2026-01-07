# 🚀 Hizu Airlines - Getting Started Guide

## Prerequisites

Before running the project, ensure you have the following installed:
- **Node.js** (v16 or higher)
- **npm** or **yarn** package manager

## Installation Steps

### 1. Install Dependencies

Open PowerShell in the project directory and run:

```powershell
npm install
```

This will install all required dependencies:
- React 18
- React Router DOM
- Framer Motion (for animations)
- GSAP (for parallax effects)
- Vite (build tool)

### 2. Start Development Server

```powershell
npm run dev
```

The application will start at **http://localhost:3000** and automatically open in your browser.

### 3. Build for Production

To create an optimized production build:

```powershell
npm run build
```

The build files will be generated in the `dist` folder.

### 4. Preview Production Build

To preview the production build locally:

```powershell
npm run preview
```

## 🎨 Project Structure

```
hizuairlines/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── AnimatedIcons/   # Animated icon components
│   │   ├── AnimatedSky/     # Parallax sky background
│   │   ├── Button/          # Neumorphic button
│   │   ├── Card/            # Neumorphic card
│   │   ├── FlightSearch/    # Flight search form
│   │   ├── Footer/          # Footer with gradient
│   │   ├── Input/           # Neumorphic input field
│   │   └── Navbar/          # Sticky navbar
│   │
│   ├── pages/               # Page components
│   │   ├── Home/            # Landing page with hero
│   │   ├── BookFlight/      # Flight booking flow
│   │   ├── Destinations/    # Destinations showcase
│   │   ├── ManageBooking/   # Booking management
│   │   ├── About/           # About page
│   │   └── Contact/         # Contact form
│   │
│   ├── hooks/               # Custom React hooks
│   │   └── useAnimations.js # Animation hooks
│   │
│   ├── utils/               # Utility functions
│   │   └── animations.js    # Framer Motion variants
│   │
│   ├── styles/              # Global styles
│   │   └── globals.css      # CSS variables & utilities
│   │
│   ├── App.jsx              # Main app component
│   └── main.jsx             # Entry point
│
├── index.html               # HTML template
├── package.json             # Dependencies
├── vite.config.js           # Vite configuration
└── README.md                # Documentation
```

## 🎯 Key Features

### ✨ Motion & Animation
- **Parallax Sky**: GSAP-powered clouds and planes
- **Smooth Transitions**: Framer Motion page transitions
- **Micro-interactions**: Hover effects on all interactive elements
- **Scroll Animations**: Content reveals on scroll

### 🎨 Neumorphic Design
- **Soft Shadows**: Raised and inset neumorphic components
- **Tactile UI**: Press animations on buttons
- **Subtle Depth**: Layered shadow system
- **Calm Palette**: Sky blues, cloud whites, deep navy

### 📱 Responsive & Accessible
- **Mobile-First**: Optimized for all screen sizes
- **Reduced Motion**: Respects `prefers-reduced-motion`
- **Semantic HTML**: Screen reader friendly
- **Keyboard Navigation**: Full keyboard support

## 🛠️ Customization

### Changing Colors

Edit the CSS variables in `src/styles/globals.css`:

```css
:root {
  --color-accent: #5B9FD8;        /* Primary blue */
  --color-sky-blue: #7EB3D4;      /* Secondary blue */
  --color-navy-deep: #1A2B3C;     /* Dark navy */
  /* ... more variables */
}
```

### Adjusting Animations

Modify animation settings in `src/utils/animations.js`:

```javascript
export const slideUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6 } // Adjust duration
  }
};
```

### Adding New Pages

1. Create a new folder in `src/pages/`
2. Create `.jsx` and `.css` files
3. Add route in `src/App.jsx`
4. Add navigation link in `src/components/Navbar/Navbar.jsx`

## 🌐 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Android)

## ⚡ Performance Tips

1. **Lazy Loading**: Images and heavy components are lazy-loaded
2. **GPU Acceleration**: Animations use `transform` and `opacity`
3. **Debounced Scroll**: Scroll listeners are optimized
4. **Code Splitting**: Vite automatically splits code

## 🐛 Troubleshooting

### Port Already in Use
If port 3000 is busy, Vite will automatically use the next available port (3001, 3002, etc.)

### Animations Not Working
Check if your browser has reduced motion enabled. The app respects this setting.

### Build Errors
Clear node_modules and reinstall:
```powershell
Remove-Item -Recurse -Force node_modules
npm install
```

## 📚 Technologies Used

- **React 18** - UI library
- **Vite** - Build tool & dev server
- **Framer Motion** - Animation library
- **GSAP** - Timeline animations
- **React Router** - Client-side routing
- **CSS3** - Neumorphic styling

## 🎓 Learning Resources

- [Framer Motion Docs](https://www.framer.com/motion/)
- [GSAP Documentation](https://greensock.com/docs/)
- [Neumorphism Design Guide](https://neumorphism.io/)

## 📄 License

This project is created for educational and demonstration purposes.

---

**Happy Coding! ✈️**

For questions or support, please refer to the documentation or create an issue.
