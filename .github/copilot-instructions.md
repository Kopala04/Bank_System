# Aurelia Bank Copilot Instructions

## Project Setup Checklist

- [x] Verify that the copilot-instructions.md file in the .github directory is created.
- [x] Clarify Project Requirements (Next.js, TypeScript, Tailwind CSS, Apple-inspired design)
- [x] Scaffold the Project (created with create-next-app)
- [x] Customize the Project (9 premium components, design tokens, animations)
- [x] Install Required Extensions (no additional extensions needed)
- [x] Compile the Project (npm run build successful)
- [x] Create and Run Task (npm run dev running on localhost:3000)
- [x] Launch the Project (development server active)
- [x] Ensure Documentation is Complete (README.md and copilot-instructions.md updated)

## Project Overview

**Name**: Aurelia Bank
**Type**: Next.js 16 Marketing Website (App Router)
**Language**: TypeScript
**Styling**: Tailwind CSS 4 + Custom CSS
**Target**: Apple-first (Safari, iOS, macOS) with cross-browser support

## Key Technologies

- Next.js 16 (App Router) with TypeScript strict mode
- Tailwind CSS with custom design tokens
- Inter variable font with system fallbacks
- CSS animations + requestAnimationFrame
- IntersectionObserver for scroll effects
- Dark mode with localStorage persistence

## Project Structure

```
src/
├── app/
│   ├── layout.tsx (metadata, theme script)
│   ├── page.tsx (main page with all sections)
│   └── globals.css (design system, tokens, animations)
└── components/
    ├── Navigation.tsx (sticky nav with mobile menu)
    ├── HeroSection.tsx (animated headline + cards)
    ├── ServicesSection.tsx (4-column services grid)
    ├── SecuritySection.tsx (trust + security features)
    ├── DevicesSection.tsx (iPhone/iPad/Mac showcase)
    ├── TestimonialsSection.tsx (client testimonials)
    ├── StatsSection.tsx (animated counters)
    ├── CTASection.tsx (call-to-action banner)
    └── Footer.tsx (multi-column footer)
```

## Design System

### Colors
- Navy: #0a1d37, #001f3f
- Blue: #003366, #0066cc
- Success: #00c853
- Warning: #ffab00
- Error: #d32f2f

### Typography
- Font: Inter variable (fallback: system-ui, -apple-system)
- Scales: 16px base → 1.125-1.414 modular ratio
- Line-height: 1.4-1.6

### Spacing
- 4px grid: 4, 8, 16, 24, 32, 48, 64px

## Development Workflow

### Start Development
```bash
npm run dev
# Visit http://localhost:3000
```

### Build for Production
```bash
npm run build
npm start
```

### Linting
```bash
npm run lint
```

## Performance Targets

- Lighthouse: 95-100 (all categories)
- LCP: < 1.8s
- INP: < 100ms
- CLS: < 0.05
- No render-blocking resources

## Accessibility Standards

- WCAG 2.2 AA+ compliance
- Semantic HTML5
- ARIA landmarks & labels
- Keyboard navigation
- Screen reader support
- 48px touch targets
- Reduced motion support

## Browser Support

- Safari 15+
- Chrome 90+
- Firefox 88+
- Edge 90+
- iOS Safari 15+
- Chrome Mobile (Android 10+)

## Key Features Implemented

1. **Navigation**: Sticky header with scroll detection, mobile hamburger menu
2. **Hero**: Full-viewport animated headline with gradient text + floating cards
3. **Services**: 4-column responsive grid with glassmorphic cards
4. **Security**: Trust features with compliance badges
5. **Devices**: iPhone/iPad/Mac device showcases
6. **Testimonials**: Client testimonials with star ratings
7. **Stats**: Animated counters triggered on scroll
8. **CTA**: Gradient banner with dual CTAs
9. **Footer**: Multi-column layout with legal + social

## Important Notes

- Dark mode auto-detects from system preference and includes manual toggle
- All animations respect prefers-reduced-motion
- No external image/video assets—uses placeholders
- Fully responsive from 320px (mobile) to 2560px+ (ultra-wide)
- All components are Client Components with 'use client' for animations
- Focus states and keyboard navigation throughout

## Next Steps for Deployment

1. Replace logo, colors, and copy with actual brand
2. Add real images/videos to hero + devices sections
3. Connect forms (contact, account opening)
4. Integrate payment gateway (Stripe/Square)
5. Add analytics (Google Analytics/Mixpanel)
6. Configure SEO metadata and structured data
7. Set up SSL certificate
8. Deploy to Vercel or self-hosted server

## Customization Guide

### Update Colors
Edit CSS variables in `src/app/globals.css` `:root` section

### Update Typography
Change font imports in `src/app/layout.tsx` and CSS vars

### Add New Sections
Create new component in `src/components/` and import in `src/app/page.tsx`

### Modify Content
Edit text, headings, CTAs directly in component files

## Team Notes

- All animations are GPU-accelerated (transform, opacity only)
- No inline styles—everything in Tailwind classes or globals.css
- Components are modular and independently testable
- Type-safe with TypeScript strict mode
- ESLint configured for code quality

## Support & Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/)
- [Web Vitals](https://web.dev/vitals/)
- [WCAG 2.2](https://www.w3.org/WAI/WCAG22/quickref/)

---

**Status**: Production Ready | **Last Updated**: February 2026
