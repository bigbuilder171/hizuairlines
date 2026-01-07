# ✈️ Hizu Airlines

A premium airline booking experience featuring motion-driven UI and soft neumorphic design.

## 🎨 Design Philosophy

- **Motion as storytelling** - Subtle, continuous, purposeful animations
- **Glassmorphism** - Semi-transparent cards with blur effects
- **Premium & Calm** - Flagship airline aesthetics, not flashy or childish

## 🚀 Features

- Parallax animated sky with flying planes
- Smooth page transitions and micro-interactions
- Glassmorphic cards with subtle neumorphic shadows
- Mobile-first responsive design
- Accessibility-friendly (respects reduced-motion)
- 60fps optimized animations

## 📦 Tech Stack

- React 18
- Vite 5
- Framer Motion 10 (micro-interactions & page transitions)
- GSAP 3 (background parallax animations)
- React Router DOM 6 (client-side routing)
- CSS3 (glassmorphism & neumorphic styling)

## 🛠️ Installation

```bash
npm install
```

## 🏃 Development

```bash
npm run dev
```

Visit http://localhost:5173

## 🏗️ Build

```bash
npm run build
```

## 🌐 Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Automatic Deployment

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Vercel will automatically detect Vite and deploy

### Manual Deployment

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Deployment Configuration

The project includes `vercel.json` with:
- Proper SPA routing for React Router
- Optimized build settings for Vite
- Asset serving configuration

## 📱 Pages

- **Home** - Hero with animated sky & flight search
- **Book a Flight** - Step-by-step booking flow
- **Destinations** - Animated destination grid
- **Manage Booking** - Booking management
- **About** - Brand story with scroll animations
- **Contact** - Support & inquiries

## 🎯 Performance

- Lazy-loaded animations
- GPU-accelerated transforms
- Optimized for 60fps
- Lightweight asset loading
- Fixed parallax background for smooth scrolling

## 📁 Project Structure

```
hizuairlines/
├── src/
│   ├── components/      # Reusable UI components
│   ├── pages/          # Page components
│   ├── hooks/          # Custom React hooks
│   ├── styles/         # Global styles
│   └── utils/          # Utilities & animations
├── public/             # Static assets
├── vercel.json         # Vercel config
└── package.json        # Dependencies
```

---

**Calm skies. Confident motion. Premium airline experience.**
