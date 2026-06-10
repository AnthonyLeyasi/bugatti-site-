# BUGATTI — Immersive Homepage Clone

A premium, immersive luxury hypercar homepage built with vanilla HTML, CSS, and JavaScript. Rebuilt to mirror the cinematic page flow and scroll behavior of [bugatti.com](https://www.bugatti.com) — Lenis smooth inertial scroll, GSAP ScrollTrigger pinning and parallax, horizontal model carousel driven by vertical scroll, full-bleed video backgrounds, and a minimal black-and-white aesthetic with dark red cinematic overlays.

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

- **Announcement bar** — Careers hiring banner (dismissible)
- **Hero (pinned, centered)** — Full-screen dark red cinematic video; signature + headline animate in while section pins
- **Featured stories** — Two side-by-side promo cards with looping video backgrounds
- **Discover grid** — Five navigation tiles (La Maison, Discover, History, Careers, Hyper Sports Cars)
- **Brand statement** — Large editorial copy block with scroll-driven reveal
- **Models (horizontal scroll)** — One car per viewport width; vertical scroll drives horizontal carousel with video backgrounds
- **Story reveals** — Full-bleed video sections with model headlines (Timeless elegance, Legendary wind, Coachbuilding, Reminiscence)
- **Sur Mesure** — Split editorial block with video background
- **Heritage** — Craftsmanship split text + image section
- **BUGATTI Live** — Full-bleed video experience section
- **Store** — Minimal call-to-action
- **Footer** — Multi-column minimal footer with centered wordmark

## Navigation

Minimal transparent header: **Menu** (hamburger, left), **BUGATTI** wordmark (center), **Store** (right). Header becomes solid on scroll. Full-screen drawer with La Maison, Discover, History, Careers, Hyper Sports Cars, Sur Mesure, and Store links.

## Stack

- HTML5 semantic markup
- CSS custom properties, Grid, Flexbox
- [Lenis](https://github.com/darkroomengineering/lenis) — smooth inertial scroll
- [GSAP](https://gsap.com/) + ScrollTrigger — section pinning, parallax, horizontal scroll-jacking
- Vanilla JavaScript (nav drawer, anchor navigation, video autoplay)
- Google Fonts (Cormorant Garamond, IBM Plex Mono, Outfit, Mrs Saint Delafield)
- Royalty-free media from [Pexels](https://www.pexels.com)

## Assets

All video and image assets are royalty-free from Pexels — dark red cinematic supercar footage used wherever bugatti.com employs video backgrounds. No copyrighted Bugatti media is hotlinked or downloaded.
