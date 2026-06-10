# BUGATTI — Layout Clone

A cinematic homepage that mirrors the layout, section order, scroll feel, and video-driven hero experience of [bugatti.com](https://www.bugatti.com). Built with vanilla HTML, CSS, and JavaScript using Lenis smooth scroll and GSAP ScrollTrigger. All media is royalty-free from [Pexels](https://www.pexels.com) — no copyrighted Bugatti assets are used.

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

## Page Flow (matches bugatti.com)

1. **Announcement bar** — Careers call-to-action (dismissible)
2. **Hero (pinned)** — Full-screen dark red cinematic video; centered signature + headline
3. **Editorial cards** — Full-bleed video spotlight stories
4. **Maison grid** — La Maison, Discover, History, Careers, Hyper Sports Cars tiles
5. **Models (horizontal scroll)** — Video-backed carousel; vertical scroll drives horizontal movement
6. **Model story sections** — Six full-bleed video reveals with centered headlines
7. **Brand statement** — Editorial copy block
8. **Sur Mesure** — Split video + text bespoke section
9. **Heritage** — Craftsmanship split editorial
10. **BUGATTI Live** — Full-bleed video events section
11. **Store** — Minimal call-to-action
12. **Footer** — Multi-column minimal footer with centered wordmark

## Navigation

Minimal transparent header: **Menu** (hamburger, left), **BUGATTI** wordmark (center), **Store** (right). Header becomes solid on scroll. Full-screen drawer with Maison, Models, Sur Mesure, Heritage, Live, and Store links.

## Stack

- HTML5 semantic markup
- CSS custom properties, Grid, Flexbox
- [Lenis](https://github.com/darkroomengineering/lenis) — smooth inertial scroll
- [GSAP](https://gsap.com/) + ScrollTrigger — section pinning, parallax, horizontal scroll-jacking
- Vanilla JavaScript (nav drawer, announcement bar, anchor navigation, video autoplay)
- Google Fonts (Cormorant Garamond, IBM Plex Mono, Outfit, Pinyon Script)
- Royalty-free media from [Pexels](https://www.pexels.com)

## Disclaimer

This is a layout and interaction study for educational purposes. All copy and media are original or royalty-free. BUGATTI is a registered trademark of Bugatti Automobiles S.A.S.
