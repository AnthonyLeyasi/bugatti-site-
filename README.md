# BUGATTI — Cinematic Homepage Clone

A premium, immersive luxury hypercar homepage built with vanilla HTML, CSS, and JavaScript. Clones the layout, hero video backgrounds, section order, and scroll behavior of [bugatti.com](https://www.bugatti.com) — Lenis smooth inertial scroll, GSAP ScrollTrigger pinning and parallax, horizontal model carousel driven by vertical scroll, and a minimal black-and-white aesthetic with dark red cinematic overlays.

All media is royalty-free from [Pexels](https://www.pexels.com). This is a layout/interaction reference clone for demonstration purposes.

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

- **Hero (pinned, centered)** — Full-screen cinematic video; script signature + headline animate in while section pins
- **Discover Grid** — La Maison BUGATTI, Discover BUGATTI, Our History, Careers editorial cards with video backgrounds
- **Brand Statement** — Large editorial copy block with scroll-driven reveal
- **Models (horizontal scroll)** — Our Hyper Sports Cars; vertical scroll drives horizontal video carousel
- **Model Chapters** — Stacked full-bleed viewport video sections with parallax zoom
- **Sur Mesure** — Split editorial block with video background
- **Heritage** — Full-bleed video section for craftsmanship and innovation
- **BUGATTI Live** — Immersive video CTA section
- **Footer** — Multi-column minimal footer with centered wordmark

## Navigation

Minimal transparent header: **Menu** (hamburger, left), **BUGATTI** wordmark (center), **Store** (right). Header becomes solid on scroll. Full-screen drawer with La Maison, Discover, History, Hyper Sports Cars, Sur Mesure, and Store links.

## Stack

- HTML5 semantic markup
- CSS custom properties, Grid, Flexbox
- [Lenis](https://github.com/darkroomengineering/lenis) — smooth inertial scroll
- [GSAP](https://gsap.com/) + ScrollTrigger — section pinning, parallax, horizontal scroll-jacking
- Vanilla JavaScript (nav drawer, anchor navigation)
- Google Fonts (Cormorant Garamond, IBM Plex Mono, Outfit)
- Royalty-free media from [Pexels](https://www.pexels.com)

## Assets

All video and image assets are royalty-free from Pexels (dark red cinematic supercar footage). No copyrighted Bugatti media is hotlinked or downloaded.
