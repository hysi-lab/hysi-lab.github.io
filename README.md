# Hybrid SuperIntelligence Lab (`hysi-lab.github.io`)

Official static website of **Hybrid SuperIntelligence Lab (HySI Lab)** at the Institute for AI Industry Research (AIR), Tsinghua University.

- **Target Deployment:** `https://hysi-lab.github.io/` (`https://github.com/hysi-lab/hysi-lab.github.io`)
- **Theme:** Minimalist Obsidian (`#111318`) & Celestial Slate (`#233b69`) on Warm Alabaster (`#fafaf9`)
- **Architecture:** Zero-build pure static HTML5 / CSS3 / Vanilla JS (`.nojekyll` enabled for direct GitHub Pages hosting)

## Site Structure

- `index.html` — Lab Homepage (Full-Viewport Animated Cosmic Hero, Three Dimensions `[Human-AI Synergy, Neural-Symbolic Synergy, Cloud-Edge Synergy]`, Research Highlight `[RDUA, AOHP, AutoDroid-V2, ScaleWoB, ParaThinker]`, Recent News)
- `research/index.html` — Interactive Academic Publications List (Topic & Year filtering + instant search)
- `blog/index.html` & `blog/<slug>/index.html` — Technical Blog & Featured Research Deep-Dives
- `products/index.html` — Flagship Products, Agent Infrastructure & Open-Source Ecosystem (`Domi`, `AOHP`, `ScaleWoB`, `ScreenMem`, `MobileClaw`, `HYSI GUI Model`, `AutoDroid-V2`, `ParaThinker`)
- `about/index.html` — Lab Mission, PI & Team Overview, Openings, and Contact Information
- `assets/` — Brand stylesheet (`style.css`), interactive scripts (`main.js`), and local figures/icons

## Local Preview

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000` in your browser.
