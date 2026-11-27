<div align="center">

# PlantSense — Web Dashboard

**React dashboard for the PlantSense IoT plant disease detection system**

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Firebase Hosting](https://img.shields.io/badge/Firebase-Hosting-FFCA28?logo=firebase&logoColor=black)](https://firebase.google.com/products/hosting)

[Live site](https://yourplantsense.vercel.app) · [Demo video](https://youtu.be/vgtTrY1KByk) · [REST API](https://plant-disease-detection-server-one.vercel.app/diseases) · [Project page](https://www.mahfuzhasanreza.dev/projects/plantsense)

</div>

---

## Table of contents

- [Overview](#overview)
- [Where this fits](#where-this-fits)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Configuration](#configuration)
- [Project structure](#project-structure)
- [Routes](#routes)
- [Data model](#data-model)
- [Deployment](#deployment)
- [Related repositories](#related-repositories)
- [Team](#team)
- [License](#license)

## Overview

PlantSense is a low-cost IoT system that photographs a plant leaf, classifies its disease with a ResNet50 model, shows the result on the device, and records every scan in the cloud.

This repository holds the **web dashboard**. It reads detection records from the PlantSense REST API and presents them as live statistics, the latest scan, and a searchable history. It also hosts the project's landing pages (how it works, technology stack, features, FAQ, blog, about).

## Where this fits

```mermaid
flowchart LR
    CAM["ESP32-CAM<br/>leaf capture"] -- "JPEG over UART" --> HUB["ESP32 hub<br/>OLED · LEDs · buzzer"]
    HUB -- "HTTP upload (Wi-Fi)" --> PI["Raspberry Pi 5<br/>FastAPI + TFLite ResNet50"]
    PI -- "POST /diseases" --> API["Express API<br/>(Vercel)"]
    API <--> DB[("MongoDB Atlas")]
    WEB["<b>React dashboard</b><br/>(this repo)"] -- "GET /diseases<br/>every 30 s" --> API

    style WEB fill:#16a34a,color:#fff,stroke:#15803d
```

## Features

| Area | What it does |
| --- | --- |
| **Dashboard** (`/dashboard`) | Total scans, healthy vs. diseased counts, average confidence, the latest detected plant, search and sort, auto-refresh every 30 seconds, manual refresh. |
| **History** (`/history`) | Full detection log with search, health-status filter (all / healthy / diseased), sorting, auto-refresh, and CSV export. |
| **Landing pages** | Hero with demo video, 8-step "How it works", technology stack, features, why-choose-us, FAQ. |
| **Content pages** | Blog and About pages. |
| **Responsive UI** | Built mobile-first with Tailwind CSS and DaisyUI; animations with Framer Motion. |

## Tech stack

| Layer | Tools |
| --- | --- |
| UI | React 19, React Router 7 |
| Styling | Tailwind CSS 4, DaisyUI 5 |
| Motion & UI widgets | Framer Motion, Swiper, React Slick, React Responsive Carousel, Lucide icons |
| Build | Vite 7, ESLint 9 |
| Hosting | Firebase Hosting (site `plant-sense-now`), Vercel |

## Getting started

### Prerequisites

- Node.js 18 or later
- npm

### Install and run

```bash
git clone https://github.com/mahfuzhasanreza/plant-sense-client.git
cd plant-sense-client
npm install
npm run dev
```

Vite serves the app at `http://localhost:5173`.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server with hot reload |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |

## Configuration

The dashboard reads from the deployed PlantSense API:

```
https://plant-disease-detection-server-one.vercel.app/diseases
```

The URL is set in `src/Pages/Dashboard.jsx` and `src/Pages/History.jsx`. To point the client at a local server (for example `http://localhost:5000/diseases`), change it in both files.

## Project structure

```
plant-sense-client/
├── index.html
├── vite.config.js            # React + Tailwind Vite plugins
├── firebase.json             # Firebase Hosting config (SPA rewrites)
├── public/
└── src/
    ├── main.jsx              # App entry, mounts the router
    ├── index.css / App.css
    ├── assets/               # Logo and images
    ├── Layout/
    │   └── Main.jsx          # NavBar + <Outlet/> + Footer
    ├── Routes/
    │   └── Routes.jsx        # Route definitions
    └── Pages/
        ├── Home/Home.jsx     # Composes the landing sections below
        ├── Hero.jsx
        ├── HowItWorks.jsx
        ├── TechnologyStack.jsx
        ├── Features.jsx
        ├── WhyChooseUs.jsx
        ├── FAQ.jsx
        ├── Dashboard.jsx     # Live statistics
        ├── History.jsx       # Detection log + CSV export
        ├── Blog.jsx
        ├── About.jsx
        └── Shared/
            ├── NavBar/NavBar.jsx
            └── Footer/Footer.jsx
```

## Routes

| Path | Page |
| --- | --- |
| `/` | Home (landing sections) |
| `/dashboard` | Live dashboard |
| `/history` | Detection history |
| `/blog` | Blog |
| `/about` | About |

## Data model

Each detection record returned by `GET /diseases`:

```json
{
  "_id": "68f5bcf782f4fe994c27fb40",
  "plantType": "Tomato - Late Blight",
  "diseaseType": "Tomato Late Blight",
  "treatment": "Remove plants and treat with a systemic fungicide immediately.",
  "confidence": "95%",
  "createdAt": "2025-10-20T04:39:51.000Z",
  "updatedAt": "2025-10-20T04:39:51.000Z"
}
```

A record counts as **healthy** when `diseaseType` is `Healthy` (case-insensitive); everything else counts as diseased.

## Deployment

### Firebase Hosting

```bash
npm install -g firebase-tools
npm run build
firebase login
firebase deploy --only hosting
```

`firebase.json` serves `dist/` and rewrites every path to `index.html`, so client-side routes work on refresh.

### Vercel

Import the repository in Vercel. Use the **Vite** preset (build command `npm run build`, output directory `dist`).

## Related repositories

| Repository | Description |
| --- | --- |
| [plant-sense-client](https://github.com/mahfuzhasanreza/plant-sense-client) | React web dashboard (this repo) |
| [plant-sense-server](https://github.com/mahfuzhasanreza/plant-sense-server) | Express + MongoDB REST API |
| [plant-sense-esp32-modules](https://github.com/mahfuzhasanreza/plant-sense-esp32-modules) | ESP32-CAM and ESP32 hub firmware, Raspberry Pi 5 inference server |
| [plant-sense-resnet50](https://github.com/mahfuzhasanreza/plant-sense-resnet50) | ResNet50 training notebook and TFLite model |

## Team

| Name | Role |
| --- | --- |
| **Mahfuz Hasan Reza** | ESP32 and web developer: ESP32-CAM and hub firmware, React dashboard, Express API, project workflow, documentation |
| **Provat Kundu** | ML model developer: trained ResNet50 on PlantVillage and exported it to TFLite |
| **Sumaiya Supti** | Researcher and Raspberry Pi developer |
| **Fahmida** | Hardware specialist: component setup and interfacing |
| **Zareen** | Researcher and Raspberry Pi developer, system testing |

Supervised by **Sidratul Tanzila Tasmi**.

## License

No license file is included yet. All rights reserved by the authors until one is added.
