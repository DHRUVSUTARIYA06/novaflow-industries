# NovaFlow Industries — Static Frontend Demo Website

A static, frontend-only industrial product demo website for **NovaFlow Industries**, showcasing Reverse Osmosis (RO) water purifier tubing solutions.

> **Static Demo Scope:** Built exclusively with frontend React code. There is **no backend, no database, no API, no authentication, and no admin dashboard**. Enquiries route directly through encoded WhatsApp links (`7622053480`) without server-side form storage.

---

## Tech Stack

- **React 19** + **Vite 8** (JavaScript)
- **Tailwind CSS** (custom NovaFlow palette: `#082D68`, `#1769D2`, `#52B8FF`, `#F4F8FC`, `#FFFFFF`, `#10243A`)
- **GSAP + ScrollTrigger** (scroll-scrubbed `FlowPipe` conduits and section reveals)
- **Framer Motion** (subtle entrance, hover, filter layout transitions, modal transitions, and global `reducedMotion="user"`)
- **Lucide React** + custom vector SVG visuals

---

## Project Structure

```text
├── index.html                   # SEO metadata, Google Fonts, favicon
├── vercel.json                  # Vercel SPA rewrite & asset caching headers
├── tailwind.config.js           # NovaFlow design tokens & utility theme
├── vite.config.js               # Vite + Rolldown vendor code-splitting config
├── public/
│   ├── favicon.ico              # Legacy & URL bar site favicon
│   ├── favicon.png              # 64x64 company emblem favicon
│   ├── apple-touch-icon.png     # 180x180 touch icon
│   ├── novaflow-logo.png        # Official logo preview image (Open Graph)
│   └── robots.txt               # Search crawler rules
└── src/
    ├── assets/                  # Official WebP logos, product photos & SVG visuals
    ├── components/              # Reusable UI, Navbar, FlowPipe, Modal, WhatsApp button, Footer
    ├── data/                    # Editable centralized copy, products, applications, navigation
    ├── pages/                   # HomePage assembly
    ├── sections/                # Hero, Products, Applications, About, WhyNovaFlow, OemBulk, Contact
    ├── styles/                  # Global Tailwind CSS & precision surface styles
    └── utils/                   # Class helpers, animations/reduced-motion hook, scroll & WhatsApp builders
```

---

## Local Development

### Prerequisites

- **Node.js** `>= 20` (tested on `v22.18.0`)
- **npm** `>= 10`

### Commands

```bash
# Install dependencies
npm install

# Start the Vite development server
npm run dev

# Run Oxlint checks
npm run lint

# Build the production bundle into dist/
npm run build

# Preview the production build locally
npm run preview
```

---

## Customizing Content & Assets

- **Hero & Copy:** Edit `src/data/homeData.js`
- **Products & Placeholder Images:** Edit `src/data/products.js` (swap `.svg` placeholders with real `.webp`/`.jpg` photos)
- **Applications:** Edit `src/data/applications.js`
- **About & Why NovaFlow:** Edit `src/data/aboutData.js` and `src/data/whyNovaFlow.js`
- **OEM & Bulk Section:** Edit `src/data/oemBulk.js`
- **Contact & Social Details:** Edit `src/data/navigation.js`, `src/data/contactData.js`, and `src/utils/whatsapp.js`

---

## Deploying to Vercel (Manual)

This repository includes `vercel.json` pre-configured for Vite (`npm run build` → `dist/`) with SPA fallback rewrites and cache headers.

### Option 1: Deploy via Vercel Dashboard (GitHub / Git)

1. Push this project folder to a GitHub, GitLab, or Bitbucket repository.
2. Sign in to [vercel.com](https://vercel.com) and click **Add New → Project**.
3. Import your repository. Vercel will detect `vite` automatically (`vercel.json` specifies `npm run build` and `dist`).
4. Leave environment variables empty (static frontend only) and click **Deploy**.

### Option 2: Deploy via Vercel CLI

```bash
# Install Vercel CLI globally (if not installed)
npm install -g vercel

# Authenticate with your Vercel account
vercel login

# Preview deployment
vercel

# Production deployment
vercel --prod
```
