# BUGATTI — bugatti.com Layout Clone

An educational recreation of [bugatti.com](https://www.bugatti.com) built with vanilla HTML, CSS, and JavaScript. Matches the cinematic page flow — Lenis smooth inertial scroll, GSAP ScrollTrigger pinning and parallax, horizontal model carousel driven by vertical scroll, stacked full-bleed video hero chapters, and a minimal black-and-white aesthetic with dark red cinematic grading.

> **Note:** This is an educational clone using royalty-free Pexels media. It is not affiliated with Bugatti Automobiles.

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

- **Hero (pinned, centered)** — Full-screen cinematic video; horseshoe signature + headline animate in while section pins
- **Promo strip** — Careers, Veyron tribute, Programme Solitaire announcement cards
- **Video hero chapters** — Six stacked full-viewport video sections with centered headlines
- **Explore grid** — La Maison, Discover, History, Careers, Hyper Sports Cars cards
- **Models (horizontal scroll)** — One car per viewport width; vertical scroll drives horizontal carousel
- **Sur Mesure** — Split editorial block with video background
- **Heritage** — Craftsmanship split text + image section
- **BUGATTI Live** — Full-bleed video section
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

## Assets

All video and image assets are royalty-free from Pexels. A CSS cinematic grade (`saturate`, `contrast`, `sepia`, `hue-rotate`) gives supercar footage a dark red mood matching bugatti.com's palette. No copyrighted Bugatti media is used.
