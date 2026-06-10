# AURION — Luxury Automotive Homepage

A premium, immersive luxury hypercar brand homepage built with vanilla HTML, CSS, and JavaScript. Restructured to mirror the cinematic page flow and UX patterns of a modern ultra-luxury automotive site — full-screen video hero, horizontal model showcase, full-bleed scroll reveals, and minimal black-and-white aesthetic.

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

- **Hero** — Full-screen cinematic video with minimal bottom-aligned typography
- **Brand Statement** — Large editorial copy block with generous whitespace
- **Models (horizontal scroll)** — Snap-scroll showcase of Véloce, Nocturne, and Stratos
- **Model Reveals** — Stacked full-bleed viewport sections with scroll-triggered zoom
- **Bespoke (Sur Mesure)** — Split editorial block for atelier commissions
- **Ownership** — Concierge, atelier access, and care programme pillars
- **Lifestyle** — Grid of experiences and collaborations
- **Store** — Minimal call-to-action
- **Footer** — Multi-column minimal footer with centered wordmark

## Navigation

Minimal transparent header: **Menu** (left), **AURION** wordmark (center), **Store** (right). Full-screen drawer with Models, Bespoke, Ownership, Lifestyle, and Store links.

## Stack

- HTML5 semantic markup
- CSS custom properties, Grid, Flexbox, scroll-snap
- Vanilla JavaScript (Intersection Observer, horizontal scroll progress, nav drawer)
- Google Fonts (Cormorant Garamond, IBM Plex Mono, Outfit)
- Royalty-free media from [Pexels](https://www.pexels.com)

## Brand

**AURION** is a fictional ultra-luxury hypercar manufacturer. All copy, imagery, and assets are original or royalty-free — no copyrighted Bugatti materials are used.
