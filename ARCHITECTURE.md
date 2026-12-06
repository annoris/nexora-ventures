# Nexora Ventures — Technical Architecture

This document outlines the frontend rendering, 3D WebGL geometry, motion choreography, and static deployment architecture powering **[Nexora Ventures](https://annoris.github.io/nexora-ventures/)**.

---

## 1. 3D WebGL Folded-Nexus Engine

The hero and persistent background canvas are powered by a dedicated WebGL application mounted alongside the Next.js app shell:

- **Custom Triangulated Mesh Geometry** — The 3D centerpiece uses extruded, ear-clipped polygon buffers (`aPos`, `aNormal`, `aUV0`) representing the Nexora folded-nexus monogram in both animated (`bitkraftLogo.json` buffer target) and static (`logoStatic.json`) states while preserving keyframe clip samples, transform hierarchy, and animation timing.
- **Shader & Texture Pipeline** — Procedural 4D noise lookups (`shadertoyNoise4DSingleLookup`), grime overlays, and optical flare textures (`.webp` with `.png` fallback) drive metallic reflections and depth lighting against the Ink Navy (`#071a21`) canvas.
- **Camera Choreography** — Three camera distance presets (`cameraDistanceFar = 16`, `cameraDistanceDefault = 4`, `cameraDistanceClose = 1.8`) interpolate smoothly across scroll progress and route changes.
- **Graceful Degradation** — WebGL initialization is wrapped in a safe fallback boundary so environments without GPU acceleration continue rendering the editorial UI cleanly.

---

## 2. Motion Stack (GSAP ScrollTrigger + Lenis)

- **Lenis Smooth Scroll** decouples native wheel/touch input from frame-locked scroll interpolation for fluid desktop and trackpad momentum.
- **GSAP ScrollTrigger** synchronizes kinetic headline reveals, hairline SVG dividers, strategy sections, and WebGL camera progress to scroll position.
- **Preloader & Transition Lifecycle** coordinates WebGL texture preloading with route transitions and terminal progress choreography before revealing the hero stage.

---

## 3. Static 211-Route Architecture (`gh-pages`)

To run with **zero backend server** under GitHub Pages' project subpath (`/nexora-ventures/`):

| Layer | Implementation |
| :--- | :--- |
| **Base Path Routing** | Next.js client router (`addBasePath`, `removeBasePath`, `hasBasePath`, `Router.basePath`) and webpack `publicPath` are configured for `/nexora-ventures/`. |
| **Route Inventory** | 211 pre-rendered static HTML routes (`/` home, `/strategies/`, `/portfolio/` + 145 company pages, `/insights/` + 50 research articles, `/people/`, `/careers/`, `/contact/`, `/privacy/`, `/legal/`) paired with `_next/data/*.json` payloads. |
| **Static Image Delivery** | Next.js `ImageConfigContext` runs in `unoptimized: true` mode so every `<img>` resolves directly to static files without requiring a `/_next/image` server endpoint. |
| **Explicit MIME Extensions** | All 180 originally extensionless vector logos (`org-logo/*` → `.svg`) and team portraits (`staff-photo/*` → `.png`/`.jpg`) are materialized with canonical file extensions so GitHub Pages serves exact `Content-Type` headers. |
| **SPA & Jekyll Guard** | `.nojekyll` disables Jekyll's underscore filtering (preserving `_next/`), and `404.html` mirrors `index.html` for clean static fallback handling. |
| **Privacy-First Demo Mode** | External analytics, consent scripts, and form submissions are neutralized locally via a static no-op script and client-side preview notice. |

---

## 4. Brand Identity System

- **Primary Surface**: Ink Navy `#071a21` / Deep Abyss `#0a2028`
- **Structural Borders & Muted Ink**: Slate Teal `#24404a` / `#54717c`
- **Primary Light Ink**: Pale Mint `#e0f5ed` / Mist `#edf9f4`
- **Accent**: Luminous Mint `#99e7c7`
- **Vector Marks**: `nexora/logo.svg` (full wordmark) and `nexora/symbol.svg` (folded-nexus monogram)
