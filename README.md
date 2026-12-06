<p align="center">
  <img src="nexora/logo.svg" alt="Nexora Ventures" width="240" />
</p>

<h1 align="center">Nexora Ventures</h1>

<p align="center">
  <strong>Interactive 3D WebGL Venture Platform &amp; Editorial Showcase</strong><br />
  <em>Ink Navy &amp; Luminous Mint Identity · Folded-Nexus 3D Geometry · GSAP ScrollTrigger + Lenis Motion Choreography</em>
</p>

<p align="center">
  <a href="https://annoris.github.io/nexora-ventures/">
    <img src="https://img.shields.io/badge/LIVE_DEMO-Launch_Interactive_Site-99e7c7?style=for-the-badge&logo=vercel&logoColor=071a21&labelColor=071a21" alt="Live Demo" />
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/WebGL_3D-Custom_Mesh_%26_Shaders-071a21?style=flat-square&logo=webgl&logoColor=99e7c7" alt="WebGL 3D" />
  <img src="https://img.shields.io/badge/Next.js-Static_Runtime-071a21?style=flat-square&logo=nextdotjs&logoColor=e0f5ed" alt="Next.js" />
  <img src="https://img.shields.io/badge/GSAP-ScrollTrigger-071a21?style=flat-square&logo=greensock&logoColor=99e7c7" alt="GSAP ScrollTrigger" />
  <img src="https://img.shields.io/badge/Lenis-Smooth_Scroll-071a21?style=flat-square&color=071a21&labelColor=0a2028" alt="Lenis Smooth Scroll" />
  <img src="https://img.shields.io/badge/Routes-211_Static_Pages-071a21?style=flat-square&color=99e7c7&labelColor=071a21" alt="211 Static Routes" />
</p>

<h3 align="center">
  <a href="https://annoris.github.io/nexora-ventures/">🚀 Launch Live Interactive Demo → https://annoris.github.io/nexora-ventures/</a>
</h3>

---

<p align="center">
  <img src="nexora/nexora-ventures-linkedin-demo.gif" alt="Nexora Ventures Interactive 3D WebGL Hero and Scroll Experience" width="100%" />
</p>

---

## Experience Overview

**Nexora Ventures** is a high-craft interactive venture platform engineered around a real-time 3D WebGL folded-nexus centerpiece, synchronized scroll choreography, and a 211-route static publishing architecture deployed cleanly to GitHub Pages.

### Key Highlights

- **3D Folded-Nexus WebGL Hero** — Real-time WebGL canvas rendering custom triangulated Nexora folded-nexus mesh geometry (`aPos`, `aNormal`, `aUV0`), dynamic camera transitions (`far → default → close`), procedural noise textures, specular flare shaders, and responsive mouse/scroll parallax.
- **GSAP + Lenis Motion Choreography** — Smooth inertial scrolling via Lenis paired with GSAP ScrollTrigger timelines, editorial section reveals, kinetic typography, and seamless client-side route transitions.
- **Investment Strategies** — Dedicated interactive strategy views detailing multi-stage venture, token, and synthetic reality investment theses with synchronized visual transitions.
- **145+ Portfolio Directory** — Filterable portfolio index and 145 individual company detail pages featuring crisp vector SVG organization marks, investment stage metadata, and cross-linked leadership profiles.
- **50+ Research Insights & Leadership** — Editorial research publications, thesis essays, team directory, careers, and contact surfaces built on pre-rendered static data bundles.
- **Ink Navy & Luminous Mint Identity** — Bespoke Nexora brand system anchored by deep Ink Navy (`#071a21`), Slate Teal (`#24404a`), Pale Mint (`#e0f5ed`), and Luminous Mint (`#99e7c7`), paired with custom SVG wordmark (`nexora/logo.svg`) and monogram (`nexora/symbol.svg`).

---

## System Architecture

```mermaid
flowchart TB
  subgraph Client["Client Runtime (Browser · 1280×720+ & Mobile)"]
    WebGL["3D WebGL Engine<br/>Folded-Nexus Mesh · Shaders · Camera Rig"]
    Motion["Motion Layer<br/>GSAP ScrollTrigger · Lenis Smooth Scroll"]
    Router["Next.js Client Router<br/>basePath: /nexora-ventures · Prefetch & SPA Nav"]
  end

  subgraph Static["GitHub Pages Static Bundle (gh-pages)"]
    HTML["211 Pre-Rendered HTML Routes<br/>Home · Strategies · 145 Portfolio · 50 Insights · People"]
    Data["Static Page Data<br/>_next/data/*.json"]
    Assets["Typed Static Media<br/>Brand SVGs · Vector Org Logos · WebGL Textures"]
  end

  Router --> HTML
  Router --> Data
  WebGL --> Assets
  Motion --> WebGL
  Motion --> Router
```

For a deeper technical breakdown of the 3D WebGL pipeline, GSAP/Lenis choreography, and static route architecture, see **[ARCHITECTURE.md](ARCHITECTURE.md)**.

---

## Curated Showcase Note

This `main` branch is intentionally maintained as a **curated public showcase** containing the Nexora brand identity assets (`nexora/`), interactive motion preview GIF, and architectural documentation. The compiled, 100% static 211-route production bundle is published separately on the `gh-pages` branch and served live at **[https://annoris.github.io/nexora-ventures/](https://annoris.github.io/nexora-ventures/)**.
