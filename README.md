# Abhishek Dayal - Creative Portfolio

An award-winning, production-ready portfolio website built with modern web technologies.

## 🚀 Tech Stack

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **3D Graphics**: Three.js + @react-three/fiber
- **Animation**: Framer Motion + Lenis
- **Styling**: Tailwind CSS
- **Icons**: Lucide React

## ✨ Features

- **Cinematic 3D Hero Section** - Floating geometry with smooth camera movement
- **Dark/Light Theme Toggle** - Seamless theme switching with localStorage persistence
- **Ultra-Smooth Scrolling** - Lenis integration for premium scroll experience
- **Scroll-Based Animations** - Framer Motion animations triggered by scroll
- **Premium Design** - Apple/Awwwards-level polish and micro-interactions
- **Fully Responsive** - Desktop-first approach with mobile optimization
- **Accessibility** - WCAG compliant with proper contrast and focus styles
- **Performance Optimized** - Lazy loading, Suspense, GPU-friendly animations

## 📁 Project Structure

```
src/
├── components/
│   ├── 3d/
│   │   └── HeroScene.tsx        # Three.js scene with floating geometry
│   ├── Hero.tsx                 # Hero section with CTA
│   ├── About.tsx                # Story and background
│   ├── Skills.tsx               # Interactive skill cards
│   ├── Projects.tsx             # Featured project showcase
│   ├── Experience.tsx           # Professional journey timeline
│   ├── Contact.tsx              # Contact methods and CTA
│   └── ThemeToggle.tsx          # Dark/light mode switcher
├── contexts/
│   └── ThemeContext.tsx         # Theme state management
├── hooks/
│   └── useLenisScroll.ts        # Smooth scroll integration
├── App.tsx                      # Main app component
├── main.tsx                     # React entry point
└── index.css                    # Global styles and animations
```

## 🎨 Design Highlights

- **Color Palette**: Slate, Blue, and Cyan with dark mode support
- **Typography**: Bold, premium font hierarchy
- **Spacing**: Generous, intentional whitespace
- **Animations**: Smooth, purposeful, never distracting
- **Micro-interactions**: Hover states, scale transforms, color transitions

## 🔧 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🎯 Performance Targets

- Lighthouse Score: 90+
- First Contentful Paint: <1s
- Largest Contentful Paint: <2.5s
- Time to Interactive: <3.5s

## 📄 License

© 2026 Abhishek Dayal. All rights reserved.

---

**Built with ❤️ using React, Three.js, and Framer Motion**
