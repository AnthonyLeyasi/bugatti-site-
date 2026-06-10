# AURION — Luxury Automotive Homepage

A premium, immersive luxury hypercar brand homepage built with vanilla HTML, CSS, and JavaScript. Restructured to mirror the cinematic page flow and scroll behavior of [bugatti.com](https://www.bugatti.com) — Lenis smooth inertial scroll, GSAP ScrollTrigger pinning and parallax, multi-slide video hero, horizontal model carousel driven by vertical scroll, discovery navigation grid, and a minimal black-and-white aesthetic.

## Preview Locally

```bash
# Python 3
python3 -m http.server 8080

# Or Node.js (if npx is available)
npx serve .
```

Open [http://localhost:8080](http://localhost:8080) in your browser.

## GitHub Pages

Enable **Settings → Pages → Deploy from branch → main** (or this PR branch) with root `/` to publish the site.

## Page Flow (matches bugatti.com section order)

1. **Announcement banner** — Dismissible careers call-to-action
2. **Hero (pinned, multi-slide)** — Three scroll-driven story slides with full-screen video backgrounds
3. **Brand Statement** — Large editorial copy block with scroll-driven reveal
4. **Discovery Grid** — La Maison, Discover, History, Careers, Hyper Sports Cars navigation cards
5. **Models (horizontal scroll)** — Six models with Bugatti-inspired taglines; vertical scroll drives horizontal carousel
6. **Sur Mesure (Bespoke)** — Split editorial block with full-bleed video loop
7. **Heritage & Craftsmanship** — Split text + full-bleed image section
8. **Careers** — Hiring call-to-action
9. **AURION Live** — Full-bleed video section for atelier experience
10. **Store** — Minimal call-to-action
11. **Footer** — Multi-column minimal footer with centered wordmark

## Navigation

Minimal transparent header: **Menu** (hamburger, left), **AURION** wordmark (center), **Store** (right). Header sits below the announcement banner and becomes solid on scroll. Full-screen drawer with La Maison, Models, Sur Mesure, History, AURION Live, and Store links.

## Stack

- HTML5 semantic markup
- CSS custom properties, Grid, Flexbox
- [Lenis](https://github.com/darkroomengineering/lenis) — smooth inertial scroll
- [GSAP](https://gsap.com/) + ScrollTrigger — section pinning, parallax, horizontal scroll-jacking, multi-slide hero
- Vanilla JavaScript (nav drawer, announcement banner, anchor navigation, video management)
- Google Fonts (Cormorant Garamond, IBM Plex Mono, Outfit)
- Royalty-free media from [Pexels](https://www.pexels.com)

## Brand

**AURION** is a fictional ultra-luxury hypercar manufacturer. All copy, imagery, and assets are original or royalty-free — no copyrighted Bugatti materials are used.
