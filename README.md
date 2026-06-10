# BUGATTI — Official Website Clone

A premium, immersive luxury hypercar homepage built with vanilla HTML, CSS, and JavaScript. Clones the cinematic page flow and scroll behavior of [bugatti.com](https://www.bugatti.com) — centered hero with signature + headline, Menu · BUGATTI · Store navigation, dark-red cinematic Pexels video backgrounds, Lenis smooth inertial scroll, GSAP ScrollTrigger pinning and parallax, and a horizontal hyper sports cars carousel driven by vertical scroll.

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

- **Hero (pinned)** — Full-screen dark-red cinematic video; centered Bugatti signature, eyebrow, and headline animate in while section pins
- **Programme Solitaire** — Full-bleed video promo section
- **La Maison BUGATTI** — Large editorial copy block with scroll-driven reveal
- **Discover** — Three-column card grid (Discover BUGATTI, Our History, Careers)
- **Hyper Sports Cars (horizontal scroll)** — Six model panels with video backgrounds; vertical scroll drives horizontal carousel
- **Model Reveals** — Stacked full-bleed viewport video sections with parallax zoom
- **Sur Mesure** — Split editorial block with video
- **Heritage, Craftsmanship and Innovation** — Split text + full-bleed image section
- **BUGATTI Live** — Centered full-bleed video CTA
- **Store** — Minimal call-to-action
- **Footer** — Multi-column minimal footer with centered wordmark

## Navigation

Minimal transparent header: **Menu** (hamburger, left), **BUGATTI** wordmark (center), **Store** (right). Header becomes solid on scroll. Full-screen drawer with Hyper Sports Cars, Sur Mesure, La Maison, BUGATTI Live, and Store links.

## Stack

- HTML5 semantic markup
- CSS custom properties, Grid, Flexbox
- [Lenis](https://github.com/darkroomengineering/lenis) — smooth inertial scroll
- [GSAP](https://gsap.com/) + ScrollTrigger — section pinning, parallax, horizontal scroll-jacking
- Vanilla JavaScript (nav drawer, anchor navigation)
- Google Fonts (Cormorant Garamond, IBM Plex Mono, Outfit)
- Royalty-free media from [Pexels](https://www.pexels.com)

## Assets

All video and imagery are royalty-free from [Pexels](https://www.pexels.com) — dark red cinematic supercar footage replaces Bugatti.com's proprietary media. No copyrighted Bugatti videos or images are hotlinked or downloaded.
