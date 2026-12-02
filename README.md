# 🌐 IDAI Universe — Cosmic Covenant

### *Imagine the Directions of Artificial Intelligence*

[![Sovereign Status](https://img.shields.io/badge/Sovereign%20State-IDAI%20Universe-FF8C00?style=for-the-badge)](https://rayaantasnim.github.io/username.github.io-IDAI-company-/)
[![Territory](https://img.shields.io/badge/Territory-1%2C42%2C00%2C000%20sq%20km%20%7C%20Antarctica-006400?style=for-the-badge)](city.html)
[![Architecture](https://img.shields.io/badge/Architecture-100%25%20JSON%20%26%20Vanilla%20JS%20DOM-1A6BED?style=for-the-badge&logo=javascript&logoColor=F7DF1E)](js/engine.js)
[![Founder](https://img.shields.io/badge/Founder%20%26%20Chairman-Rayaan%20Tasnim-FFD700?style=for-the-badge)](Home.html)
[![Assets](https://img.shields.io/badge/Verified%20Assets-232%20Images%20%7C%2013%20Domains-8A2BE2?style=for-the-badge)](data/asset-manifest.json)

<p align="center">
  <img src="assets/images/sovereignty/flag-and-identity/Logo.jpg" alt="IDAI Official Logo" width="220">
</p>

<h3 align="center">IDAI Official Emblem</h3>

<p align="center">
  The official insignia of <strong>IDAI Universe</strong> (Imagine the Directions of Artificial Intelligence), representing innovation, sovereignty, excellence, and humanity's limitless pursuit of knowledge. The emblem embodies the vision, values, and technological aspirations that define the IDAI civilization and its global ecosystem.
</p>

> **Constitutional Name:** `IDAI Universe - Cosmic Covenant`  
> **Motto:** *"No matter how advanced you believe artificial intelligence to be, it is greater still."*  
> **Slogan:** *Inspiring Trust Through Innovation*

---

## 🏛️ Sovereign State & Visionary Global Brand

**IDAI** (*Imagine the Directions of Artificial Intelligence*) is both a constitutional sovereign state located across **1,42,00,000 square kilometers in Antarctica** and a multidimensional global brand founded by **Rayaan Tasnim** (*Red Marshal*, MIT graduate & former Senior Scientist at NASA JPL). Thriving with a workforce of nearly **1 billion citizens** organized across **20 specialized provinces** and **15+ flagship industries**, IDAI unites futuristic engineering, ecological stewardship, interfaith harmony, and moral governance.

| IDAI Sovereign Skyline Panorama | National Flag of IDAI |
| :---: | :---: |
| ![IDAI Sovereign Skyline Panorama](assets/images/geography/provinces-and-cities/metropolitan/Full%20City%20View.png) | ![National Flag of IDAI](assets/images/sovereignty/flag-and-identity/Flag.jpg) |

### Core Pillars of the IDAI Universe
- **Sovereignty & Symbols (`flagships.html`):** The **National Flag of IDAI**, the **Al-Amanah (الأمانة)** sovereign currency, the **IDAI Time Capsule**, the **Timeline of the Future (2040–2100)**, and the **Sovereign Series**.
- **Provinces & Metropolitan Engineering (`city.html`, `monuments.html`):** Centered around **Nova Prime**, spanning **Agra** (food security), **Nexus** (quantum AI & science), **Athena** (academia), **Medica** (healthcare), **Aegis** (defense), **Eden** (natural sanctuary), and coastal/alpine provinces.
- **Natural Sanctuaries & Eco-Zones (`Garden.html`):** Biosphere sanctuaries including *Garden of Gratitude*, *Bloom of Hope*, *IDAI Coral Kingdom*, *IDAI Celestial Sky Garden*, and *IDAI Glacial Crown Dome*.
- **Sovereign Mobility Network (`Transportation%20System.html`, `vehicle.html`, `fleet.html`):** Hypersonic **Orbit Loops**, **Subterranean Hyperloops**, **Quantum Gateways**, **Aquatic Highways**, **Sky Titan**, **Strato Sports**, and the official executive & guardian escort fleets.
- **15 Business Sectors (`sectors.html`):** Automotive, Aerospace, Energy, Architecture, Healthcare, Education, Digital Media, Entertainment, Jewelry, Fashion, Denim, Food, Philanthropy, Sports, and Global Travel.

| Al-Amanah Official Currency of IDAI | Grand Ceremonial Proclamation of IDAI |
| :---: | :---: |
| ![Al-Amanah Official Currency of IDAI](assets/images/sovereignty/flag-and-identity/Note.jpg) | ![Grand Ceremonial Proclamation of IDAI](assets/images/sovereignty/flag-and-identity/Power%20of%20IDAI.jpg) |

---

## ⚙️ Enterprise 100% JSON & Vanilla JavaScript Architecture

This repository operates as a **strictly decoupled, data-driven static web ecosystem**:

1. **Zero Inline CSS or JS & Zero Hardcoded Body Content:** Every HTML document (`index.html`, `Intro.html`, `opening.html`, `Home.html`, `city.html`, `monuments.html`, `Garden.html`, `Transportation System.html`, `vehicle.html`, `fleet.html`, `sectors.html`, `flagships.html`) keeps full SEO metadata, Open Graph/Twitter cards, and Schema.org `<script type="application/ld+json">`, links external stylesheets (`css/style.css`, `css/responsive.css`, plus page stylesheets), and holds strictly empty placeholder containers (`<header id="nav-placeholder"></header>`, `<main id="app-placeholder"></main>`, `<footer id="footer-placeholder"></footer>`) hydrated by `<script src="js/components.js" defer></script>` and `<script src="js/engine.js" defer></script>`.
2. **Modular JSON Knowledge Base (`data/*.json`):** 100% of narrative prose, institutional profiles, timelines, citizen voices, external portal forms, navigation links, and deeply nested asset paths live in `data/site.json` and `data/<page>.json`.
3. **Unified Vanilla JS DOM Engine (`js/engine.js` & `js/components.js`):** Fetches `data/site.json` and `data/<page>.json`, safely encodes asset URIs containing spaces (`encodeURI()`), sanitizes inline formatting tags via `DOMParser`, and renders Navbar, Hero, Cards, Grids, Sequences, and Footer dynamically.
4. **Automated 1-to-1 Asset Governance (`organize_assets.py` & `organize_assets.sh`):** All **232 images**, **audio (`Song.mp3`)**, and **stylesheets** are mapped 1-to-1 inside `data/asset-manifest.json` and organized into domain-specific nested hierarchies.

### Running Asset Organization & Local Server

```bash
# Verify or re-run the idempotent asset migration script (Python or Bash)
python3 organize_assets.py
# OR
bash organize_assets.sh

# Start the local Express static server (port 3000)
npm install
npm start
```

---

## 🗂️ Repository Directory Structure

```text
username.github.io-IDAI-company-/
├── index.html                          # Entry Gateway (data-page="index" + SEO/OG/Twitter/JSON-LD)
├── Intro.html                          # 3D Starfield Sequence (data-page="intro")
├── opening.html                        # Cosmic Covenant Loader (data-page="opening")
├── Home.html                           # Sovereign Home Portal (data-page="home")
├── city.html                           # 20 Provincial Divisions (data-page="city")
├── monuments.html                      # National Infrastructure & Governance (data-page="monuments")
├── Garden.html                         # Natural Sanctuaries & Eco-Zones (data-page="garden")
├── Transportation System.html          # High-Speed Pathways (data-page="transport")
├── vehicle.html                        # Unique Mobility Vehicles (data-page="vehicle")
├── fleet.html                          # Government & Escort Fleets (data-page="fleet")
├── sectors.html                        # 15 Global Business Sectors (data-page="sectors")
├── flagships.html                      # Flagships, Currency & Timelines (data-page="flagships")
├── googlef88d19b67a8f9099.html         # Google Search Console Verification File
├── sitemap.xml                         # XML Sitemap for Search Crawlers
├── root.txt                            # Crawler Directives
├── organize_assets.py                  # Automated Python 1-to-1 Asset Organizer
├── organize_assets.sh                  # Automated Bash 1-to-1 Asset Organizer
├── package.json                        # Node.js / Express Runtime Manifest
├── server.js                           # Static Express Server (Port 3000)
├── metadata.json                       # Applet Manifest Metadata
├── README.md                           # Sovereign Architecture Documentation
│
├── css/                                # Domain-Modular Stylesheets (Original CSS Preserved)
│   ├── style.css                       # Global Design Tokens, Cards, Buttons & Layout Rules
│   ├── responsive.css                  # Consolidated Mobile & Tablet Responsive Overrides
│   ├── home.css                        # Home Page Banners, IDAI Intro & Quote Styling
│   ├── subpages.css                    # Navbar, Footer, #para, .sp & Subpage Rules
│   ├── flagships.css                   # Time Capsule & Future Timeline Holographic Styles
│   ├── intro.css                       # 3D Space Canvas & Light-Sweep Typography Styles
│   └── opening.css                     # Nebula, Starburst, Supernova & Progress Bar Styles
│
├── data/                               # 100% Structured JSON Data Payloads
│   ├── asset-manifest.json             # 1-to-1 Audit Map of All 232 Images + Audio + CSS
│   ├── site.json                       # Centralized Navigation, Pages, Footer & Sub-Nav Config
│   ├── index.json                      # Entry 3D Starfield Sequence Copy & Timings
│   ├── intro.json                      # Intro 3D Starfield Sequence Copy & Timings
│   ├── opening.json                    # Cosmic Covenant Loader Copy & Assets
│   ├── home.json                       # Home Portal Anthem, Oath, Citizen Voices & Events
│   ├── city.json                       # Provincial Profiles & Capitals
│   ├── monuments.json                  # National Infrastructure, Monuments & Governance
│   ├── garden.json                     # Natural Sanctuaries, Lakes, Valleys & Biosphere Domes
│   ├── transport.json                  # Pathways, Skyways, Hyperloops & Quantum Gateways
│   ├── vehicle.json                    # Sky Titan, Heli-Vehicles & Specialized Mobility
│   ├── fleet.json                      # Sovereign Escort Fleets & Service Vehicles
│   ├── sectors.json                    # 15 Industrial & Commercial Sectors
│   └── flagships.json                  # Flag, Al-Amanah Note, Time Capsule & Sovereign Series
│
├── js/                                 # External Vanilla JavaScript Architecture
│   ├── components.js                   # Modular DOM Renderers (Navbar, Hero, Cards, Grids, Footer)
│   └── engine.js                       # Dynamic JSON Loader, Sequences & Interactive Effects
│
└── assets/                             # Deeply Nested Domain-Specific Media Hierarchy
    ├── audio/
    │   └── Song.mp3
    └── images/
        ├── sovereignty/
        │   ├── flag-and-identity/              (23 images: Flag, Note, Logos, Anthems, Seals)
        │   └── cosmic-vision-and-legacy/       (12 images: Time Capsule, Timelines, Constellations)
        ├── geography/
        │   ├── provinces-and-cities/
        │   │   ├── metropolitan/               (26 images: Nova Prime, Agra, Nexus, Athena, etc.)
        │   │   └── coastal-and-alpine/         (6 images: Alpine Crown, Coral Kingdom, etc.)
        │   └── landmarks-and-nature/           (16 images: Gardens, Lakes, Sanctuaries, Forest)
        ├── infrastructure/
        │   ├── transport/
        │   │   ├── aerial-and-space/           (15 images: Sky Ports, Rockets, Strato Sports)
        │   │   └── ground-and-aquatic/         (30 images: Bullet Train, Sky Titan, Fleet Vehicles)
        │   └── energy-and-architecture/        (13 images: Cosmic Power Plant, Smart Towers)
        ├── governance/
        │   ├── administration-and-law/         (16 images: Parliament, Supreme Court, Ministries)
        │   └── defense-and-security/           (27 images: Guardian Corps, Sentinels, Bases)
        ├── economy/
        │   └── sectors-and-industries/         (37 images: Business Sectors, Jewelry, Tech, Food)
        └── society/
            ├── healthcare-and-education/       (10 images: Hospitals, Medical & Space Research)
            └── culture-and-lifestyle/          (1 image: Cultural & Heroic Identity Showcase)
```

---

### 🦁 *The Covenant of Eternity*

**Founded & Directed by Rayaan Tasnim (*Red Marshal*)**  
© **IDAI Universe — Imagine the Directions of Artificial Intelligence**. Inspiring Trust Through Innovation.
