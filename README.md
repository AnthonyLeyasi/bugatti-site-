# BUGATTI — Cinematic Homepage Clone

An immersive luxury automotive homepage built with vanilla HTML, CSS, and JavaScript. Clones the layout, section order, hero video usage, and scroll feel of [bugatti.com](https://www.bugatti.com) using Lenis smooth inertial scroll, GSAP ScrollTrigger pinning and parallax, horizontal model carousel driven by vertical scroll, and a minimal black-and-white aesthetic with dark red cinematic overlays.

All media is royalty-free from [Pexels](https://www.pexels.com). No copyrighted Bugatti assets are used — this is a layout and interaction demo only.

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

- **Hero (pinned)** — Full-screen dark red cinematic video; centered signature + headline; text animates in while section pins
- **Discover grid** — La Maison BUGATTI, Discover BUGATTI, Our History, Careers at BUGATTI
- **Brand Statement** — Large editorial copy block with scroll-driven reveal
- **Models (horizontal scroll)** — One car per viewport width with looping video; vertical scroll drives horizontal carousel
- **Model Reveals** — Full-bleed video sections with centered headlines (Tourbillon, Mistral, Bolide, Chiron)
- **Sur Mesure** — Split editorial block with cinematic video
- **Heritage** — Craftsmanship split with video
- **BUGATTI Live** — Full-bleed night-drive video section
- **Store** — Minimal call-to-action
- **Footer** — Multi-column minimal footer with centered wordmark

## Navigation

Minimal transparent header: **Menu** (hamburger, left), **BUGATTI** wordmark (center), **Store** (right). Header becomes solid on scroll. Full-screen drawer with Maison, Discover, Models, Sur Mesure, Heritage, Live, and Store links.

## Stack

- HTML5 semantic markup
- CSS custom properties, Grid, Flexbox
- [Lenis](https://github.com/darkroomengineering/lenis) — smooth inertial scroll
- [GSAP](https://gsap.com/) + ScrollTrigger — section pinning, parallax, horizontal scroll-jacking
- Vanilla JavaScript (nav drawer, anchor navigation, video autoplay)
- Google Fonts (Cormorant Garamond, IBM Plex Mono, Outfit, Pinyon Script)
- Royalty-free media from [Pexels](https://www.pexels.com)
