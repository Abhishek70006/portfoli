# 🚀 Portfolio Setup & Deployment Guide

## Quick Start

### 1. Local Development

```bash
# Clone/navigate to portfolio directory
cd portfoli

# Install dependencies
npm install

# Start development server
npm run dev

# Open browser to http://localhost:5173
```

Server will auto-reload on file changes.

---

## 📁 Project Structure Overview

```
portfoli/
├── src/
│   ├── components/          # React components
│   │   ├── 3d/
│   │   │   └── HeroScene.tsx       # Three.js 3D scene
│   │   ├── Hero.tsx                # Hero section
│   │   ├── About.tsx               # About section
│   │   ├── Skills.tsx              # Skills section
│   │   ├── Projects.tsx            # Projects section
│   │   ├── Experience.tsx          # Experience timeline
│   │   ├── Contact.tsx             # Contact section
│   │   └── ThemeToggle.tsx         # Dark/light toggle
│   ├── contexts/
│   │   └── ThemeContext.tsx        # Theme state management
│   ├── hooks/
│   │   └── useLenisScroll.ts       # Smooth scroll hook
│   ├── App.tsx                     # Main app component
│   ├── main.tsx                    # React entry
│   └── index.css                   # Global styles
├── index.html                      # HTML template
├── vite.config.ts                  # Vite configuration
├── tailwind.config.js              # Tailwind config
├── postcss.config.js               # PostCSS config
├── tsconfig.json                   # TypeScript config
├── package.json                    # Dependencies
└── README.md                       # Project README
```

---

## 🔧 Available Commands

```bash
# Development
npm run dev          # Start dev server on http://localhost:5173

# Production
npm run build        # Build optimized production bundle
npm run preview      # Preview production build locally

# Code Quality
npm run lint         # Run ESLint checks
```

---

## 📦 Key Dependencies

| Package                     | Version | Purpose                     |
| --------------------------- | ------- | --------------------------- |
| react                       | 18.2.0  | UI library                  |
| @react-three/fiber          | 8.15.0  | React renderer for Three.js |
| @react-three/drei           | 9.90.0  | Useful Three.js helpers     |
| three                       | 0.160.0 | 3D graphics library         |
| framer-motion               | 10.16.0 | Animation library           |
| lenis                       | 1.1.0   | Smooth scroll               |
| tailwindcss                 | 3.3.6   | Utility CSS framework       |
| react-intersection-observer | 9.5.0   | Scroll triggers             |
| vite                        | 5.0.7   | Build tool                  |

---

## 🎨 Customization Checklist

### 1. Personal Information

- [ ] Update name in `Hero.tsx` (line 30-35)
- [ ] Update email: `dayalbhi2018@gmail.com` → your email
- [ ] Update GitHub/LinkedIn URLs in contact sections
- [ ] Update About section bio

### 2. Projects

- [ ] Add/remove projects in `Projects.tsx`
- [ ] Update project titles, descriptions, tags
- [ ] Add real project links
- [ ] Adjust color gradients per project

### 3. Skills

- [ ] Update skill categories in `Skills.tsx`
- [ ] Modify icons and descriptions
- [ ] Add/remove skill items

### 4. Experience

- [ ] Update work history in `Experience.tsx`
- [ ] Change company names and positions
- [ ] Update dates and descriptions

### 5. Colors & Branding

- [ ] Update theme colors in `tailwind.config.js`
- [ ] Modify accent colors (blue/cyan)
- [ ] Adjust dark mode colors

### 6. Meta Information

- [ ] Update `<title>` in `index.html`
- [ ] Update meta description
- [ ] Add og: tags for social sharing
- [ ] Update theme-color meta tag

---

## 🚀 Deployment Options

### Option 1: Vercel (Recommended)

**Advantages**: Automatic deployments, free tier, fast CDN

1. Push code to GitHub/GitLab
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Select your repository
5. Deploy (automatic every push!)

**Environment Variables** (if needed):

```env
# .env.production
VITE_API_URL=https://api.example.com
```

### Option 2: Netlify

**Advantages**: Drag-and-drop, serverless functions, free tier

1. Go to [netlify.com](https://netlify.com)
2. Select "New site from Git"
3. Choose your repository
4. Build command: `npm run build`
5. Publish directory: `dist`

### Option 3: Traditional Hosting (Hostinger, Bluehost, etc.)

1. Build locally: `npm run build`
2. Upload `dist/` folder to your server
3. Set document root to `dist` folder
4. Configure 404 handling (redirect to index.html)

**Nginx Configuration** (if using Nginx):

```nginx
server {
    listen 80;
    server_name yourdomain.com;

    root /var/www/portfolio/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Enable gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript;
}
```

### Option 4: GitHub Pages

1. Add to `vite.config.ts`:

```typescript
export default defineConfig({
  base: "/portfolio/", // if deploying to /portfolio
  // ... rest of config
});
```

2. Update `package.json`:

```json
{
  "scripts": {
    "deploy": "npm run build && gh-pages -d dist"
  }
}
```

3. Run:

```bash
npm run deploy
```

---

## ⚙️ Production Optimization

### Before Deploying

1. **Update personal info** (name, email, links)
2. **Check all links** (projects, social media)
3. **Test on mobile** (responsive design)
4. **Test theme toggle** (dark/light mode)
5. **Run build locally**: `npm run build`
6. **Preview build**: `npm run preview`

### Performance Checklist

- [ ] Minified CSS/JS (automatic with Vite)
- [ ] Images optimized (using Canvas for 3D)
- [ ] Code splitting enabled
- [ ] Compression enabled on server
- [ ] CDN configured (Vercel/Netlify does this)
- [ ] Cache headers set properly

### Browser Support

| Browser | Version | Support          |
| ------- | ------- | ---------------- |
| Chrome  | Latest  | ✅ Full support  |
| Firefox | Latest  | ✅ Full support  |
| Safari  | Latest  | ✅ Full support  |
| Edge    | Latest  | ✅ Full support  |
| IE 11   | -       | ❌ Not supported |

---

## 🔐 Security Checklist

- [ ] No sensitive data in code
- [ ] No API keys in version control
- [ ] Use environment variables for secrets
- [ ] HTTPS enabled (automatic with Vercel/Netlify)
- [ ] Content Security Policy headers set
- [ ] No untrusted external scripts

---

## 📊 Analytics Setup (Optional)

### Google Analytics

Add to `index.html`:

```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    dataLayer.push(arguments);
  }
  gtag("js", new Date());
  gtag("config", "GA_ID");
</script>
```

### Vercel Analytics

Already included if using Vercel - no setup needed!

---

## 🐛 Troubleshooting Deployment

### Issue: Build fails

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Issue: Page shows blank

1. Check browser console for errors (F12)
2. Check if `index.html` is serving correctly
3. Verify all asset paths are correct
4. Check if JavaScript is enabled

### Issue: Dark mode not working after deploy

- Clear browser cache
- Check if localStorage is working
- Verify CSS classes are applied to `<html>`

### Issue: 3D scene doesn't render

- Check WebGL support: https://get.webgl.org/
- Check browser console for shader errors
- Verify Three.js library loaded correctly

---

## 📈 Monitoring & Maintenance

### After Deployment

1. **Test all links** daily for first week
2. **Monitor performance** via Lighthouse
3. **Check analytics** for traffic patterns
4. **Test responsiveness** on various devices

### Regular Updates

- [ ] Keep dependencies updated: `npm update`
- [ ] Audit for vulnerabilities: `npm audit`
- [ ] Review and update content quarterly
- [ ] Backup your code (Git)

---

## 💡 Pro Tips

### Speed Up Development

```bash
# Install Vite extension for VS Code for instant feedback
```

### Debug 3D Scene

```typescript
// In HeroScene.tsx, add camera helper
import { PerspectiveCamera } from '@react-three/drei'

<PerspectiveCamera makeDefault />
<axesHelper args={[5]} />  // Shows X, Y, Z axes
```

### Monitor Build Size

```bash
npm run build -- --profile
# Creates profile.json with detailed bundle analysis
```

### Add Pre-commit Hooks

```bash
npm install -D husky lint-staged
npx husky install
# Prevents commits with linting errors
```

---

## 📞 Support & Resources

- **Vite Docs**: https://vitejs.dev
- **React Docs**: https://react.dev
- **Three.js Docs**: https://threejs.org/docs
- **Tailwind Docs**: https://tailwindcss.com/docs
- **Framer Motion**: https://www.framer.com/motion/

---

## 🎉 You're Ready!

Your award-winning portfolio is ready to showcase your work!

**Next Steps**:

1. Personalize content
2. Deploy to Vercel/Netlify
3. Share on Twitter, LinkedIn, GitHub
4. Watch the recruiter responses roll in! 🚀

---

**Questions?** Open an issue or reach out to dayalbhi2018@gmail.com
