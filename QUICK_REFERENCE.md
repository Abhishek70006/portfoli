# 🚀 Quick Reference Card

## Commands

```bash
# Development
npm run dev          # Start dev server (http://localhost:5173)

# Production
npm run build        # Build optimized dist/ folder
npm run preview      # Preview production build locally

# Code Quality
npm run lint         # Check code with ESLint
```

## File Locations (Customize Here)

| What       | File                              | Lines        |
| ---------- | --------------------------------- | ------------ |
| Your Name  | `src/components/Hero.tsx`         | 30-35        |
| Email      | `src/components/Contact.tsx`      | Email method |
| Projects   | `src/components/Projects.tsx`     | 24-59        |
| Skills     | `src/components/Skills.tsx`       | 17-46        |
| Experience | `src/components/Experience.tsx`   | 14-51        |
| Colors     | `tailwind.config.js`              | —            |
| 3D Scene   | `src/components/3d/HeroScene.tsx` | —            |

## Component Structure

```
Hero          → 3D scene + intro text + CTAs
    ↓
About         → Biography + stats + tech stack
    ↓
Skills        → 6 skill categories
    ↓
Projects      → 6 project cards with links
    ↓
Experience    → Professional timeline
    ↓
Contact       → Email + social links
    ↓
Footer        → Copyright
```

## Key Files to Edit

### 1. Update Personal Info

```
src/components/Hero.tsx          ← Your name, headline
src/components/Contact.tsx       ← Your email, socials
index.html                       ← Meta tags, title
```

### 2. Add Your Projects

```
src/components/Projects.tsx      ← Project array (lines 24-59)
```

### 3. Add Your Experience

```
src/components/Experience.tsx    ← Experience array (lines 14-51)
```

### 4. Update Skills

```
src/components/Skills.tsx        ← Skill categories array
```

## Deployment (Easiest → Hardest)

### 1. Vercel (Easiest - 1 click)

```bash
npm install -g vercel
vercel
# Done! Auto-deploys on every git push
```

### 2. Netlify (Easy - Connect GitHub)

1. Go to netlify.com
2. Connect your Git repo
3. Deploy!

### 3. Traditional Hosting

```bash
npm run build
# Upload dist/ folder to server
```

## Project Details to Change

```typescript
// src/components/Projects.tsx - Update these fields:

const projects = [
  {
    title: "Your Project Name",
    description: "What your project does",
    tags: ["Tech1", "Tech2"],
    color: "from-blue-600 to-cyan-500", // Gradient color
    link: "https://your-project.com",
    github: "https://github.com/your/repo",
  },
  // ... add more projects
];
```

## Color Palette

**Light Mode**

- Primary: Blue-600 (#2563eb)
- Accent: Cyan-500 (#06b6d4)
- Background: White
- Text: Slate-900

**Dark Mode**

- Primary: Blue-400 (#60a5fa)
- Accent: Cyan-400 (#22d3ee)
- Background: Slate-950
- Text: White

To change globally: Edit `tailwind.config.js`

## Helpful Keyboard Shortcuts

| Action        | Shortcut                             |
| ------------- | ------------------------------------ |
| Dev Server    | `npm run dev` then press `h + Enter` |
| Stop Server   | `Ctrl + C`                           |
| Format Code   | `Alt + Shift + F` (VS Code)          |
| Open DevTools | `F12`                                |
| Clear Cache   | `Ctrl + Shift + Delete`              |

## Troubleshooting Quick Fixes

| Issue               | Fix                                     |
| ------------------- | --------------------------------------- |
| Dependencies error  | `rm -r node_modules && npm install`     |
| Port already in use | Change port in `vite.config.ts`         |
| Build fails         | Check `npm run build` output for errors |
| Styles not loading  | Clear browser cache (Ctrl+Shift+Delete) |
| 3D not rendering    | Check WebGL: https://get.webgl.org/     |

## Performance Targets

| Metric     | Target | Current |
| ---------- | ------ | ------- |
| Lighthouse | 90+    | —       |
| FCP        | <1s    | —       |
| LCP        | <2.5s  | —       |
| CLS        | <0.1   | —       |

Check: `npm run build` → Lighthouse (Chrome DevTools)

## Browser Support

✅ Chrome, Firefox, Safari, Edge (latest)
✅ Mobile (iOS Safari, Chrome Mobile)
❌ IE 11

## File Size Target

| Type       | Target           |
| ---------- | ---------------- |
| Bundle     | <150KB (gzipped) |
| HTML       | <20KB            |
| CSS        | <30KB            |
| JavaScript | <80KB            |

## Testing Checklist Before Deploy

- [ ] `npm run build` completes without errors
- [ ] `npm run preview` works
- [ ] All links are correct
- [ ] Dark/light toggle works
- [ ] Mobile responsive (test at 375px width)
- [ ] No console errors (F12)
- [ ] Lighthouse score > 90
- [ ] All text is readable and correct

## Important URLs

- **Dev Server**: http://localhost:5173
- **Documentation**: PORTFOLIO_GUIDE.md
- **Deployment Help**: DEPLOYMENT_GUIDE.md
- **Three.js Docs**: https://threejs.org/docs
- **React Docs**: https://react.dev
- **Tailwind Docs**: https://tailwindcss.com/docs

## Customization Priority Order

1. **High Priority** (Do First)
   - [ ] Update name and email
   - [ ] Add your projects
   - [ ] Update experience
   - [ ] Add social links

2. **Medium Priority** (Do Second)
   - [ ] Update about section
   - [ ] Update skills
   - [ ] Adjust colors if desired
   - [ ] Fix all broken links

3. **Low Priority** (Nice-to-have)
   - [ ] Customize 3D scene
   - [ ] Add analytics
   - [ ] Custom domain
   - [ ] SSL certificate

## One-Minute Customization

```bash
# 1. Change your name
# Edit line 30-35 in src/components/Hero.tsx

# 2. Change your email
# Edit contact section in src/components/Contact.tsx

# 3. Change projects
# Edit project array in src/components/Projects.tsx

# 4. Deploy
npm run build
# Upload dist/ folder

# Done!
```

## Advanced Options

### Add Custom Domain

After deploying to Vercel/Netlify, go to settings and add domain

### Enable Analytics

Add Google Analytics code to `index.html`

### Customize 3D Scene

Edit `src/components/3d/HeroScene.tsx`

### Change Animation Duration

Search `duration:` in component files

### Modify Scroll Speed

Edit `src/hooks/useLenisScroll.ts` - change `duration: 1.2`

## Final Checklist

```
✅ Project created with Vite + React
✅ Three.js 3D scene working
✅ Dark/light theme implemented
✅ Smooth scrolling with Lenis
✅ All 6 sections built
✅ Responsive design complete
✅ Accessibility features added
✅ Performance optimized
✅ Dev server running (npm run dev)
✅ Ready for customization!

Next: Personalize your info, deploy, and share! 🚀
```

---

**Need more help?** Read PORTFOLIO_GUIDE.md or DEPLOYMENT_GUIDE.md
