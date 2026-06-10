# AURION — Luxury Automotive Homepage

A premium, immersive luxury hypercar brand homepage built with vanilla HTML, CSS, and JavaScript. Restructured to mirror the cinematic page flow and scroll behavior of [bugatti.com](https://www.bugatti.com) — Lenis smooth inertial scroll, GSAP ScrollTrigger pinning and parallax, horizontal model carousel driven by vertical scroll, and a minimal black-and-white aesthetic.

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

## Page Flow

- **Hero (pinned)** — Full-screen cinematic video; text animates in while section pins
- **Brand Statement** — Large editorial copy block with scroll-driven reveal
- **Models (horizontal scroll)** — One car per viewport width; vertical scroll drives horizontal carousel; specs fade in per model
- **Model Reveals** — Stacked full-bleed viewport sections with parallax zoom
- **Bespoke (Sur Mesure)** — Split editorial block for atelier commissions
- **Craftsmanship** — Split text + full-bleed image section
- **Ownership** — Concierge, atelier access, and care programme pillars
- **Lifestyle** — Grid of experiences and collaborations
- **Store** — Minimal call-to-action
- **Footer** — Multi-column minimal footer with centered wordmark

## Navigation

Minimal transparent header: **Menu** (hamburger, left), **AURION** wordmark (center), **Store** (right). Header becomes solid on scroll. Full-screen drawer with Models, Bespoke, Ownership, Lifestyle, and Store links.

## Stack

- HTML5 semantic markup
- CSS custom properties, Grid, Flexbox
- [Lenis](https://github.com/darkroomengineering/lenis) — smooth inertial scroll
- [GSAP](https://gsap.com/) + ScrollTrigger — section pinning, parallax, horizontal scroll-jacking
- Vanilla JavaScript (nav drawer, anchor navigation)
- Google Fonts (Cormorant Garamond, IBM Plex Mono, Outfit)
- Royalty-free media from [Pexels](https://www.pexels.com)

## Brand

**AURION** is a fictional ultra-luxury hypercar manufacturer. All copy, imagery, and assets are original or royalty-free — no copyrighted Bugatti materials are used.
