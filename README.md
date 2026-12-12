# OpenView — 360° Virtual Tours & Commercial Photography

**Open Your Doors Digitally.**  
Interactive 360° virtual tour agency website built with React, Vite, Tailwind CSS, Framer Motion, Lucide Icons, and Marzipano.

## Features
- **Interactive 360° Virtual Tour Viewer** powered by Marzipano (4K equirectangular & cube-tile support, room-to-room hotspots, info markers, zoom, fullscreen, auto-rotate, keyboard controls, and mobile gyroscope).
- **Reels in Motion** responsive 9:16 muted auto-playing video carousel (`public/reels/`).
- **Asymmetric Services Bento Grid**, **Industries**, **Filterable Portfolio** with 360° modal preview, **Interactive Location Pricing Estimator**, **FAQ**, and **Validated WhatsApp Booking Form**.
- **Centralized Customization** via `src/config/siteConfig.js` and `src/config/reelVideos.js`.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npx tsc --noEmit
npm run build
```

Deploy the generated `dist/` folder to **Cloudflare Pages**, **Vercel**, **Netlify**, or **GitHub Pages** (static hosting, no backend required).

## Customization
- **Business info, pricing, services, portfolio & FAQs:** edit `src/config/siteConfig.js`
- **360° panoramas:** place `.jpg` panoramas in `public/panoramas/` and reference them in `src/config/siteConfig.js`
- **Reel videos:** place `.mp4` videos in `public/reels/` and list them in `src/config/reelVideos.js`
