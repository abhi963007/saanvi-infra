# Hero WebP Frame Sequence Directory

Place exported WebP animation frames here to replace the placeholder sequence automatically:

- **Desktop frames:** `/public/frames/hero/frame-0001.webp`, `frame-0002.webp`, ... (natural numeric sort, `.webp`).
- **Lighter mobile frames (optional):** `/public/frames/hero/mobile/frame-0001.webp`, ... (smaller resolution / fewer frames for viewports `< 768px`). If omitted, the hero automatically samples every 2nd desktop frame on mobile.
- **Static reduced-motion poster (optional):** `/public/frames/hero/poster.webp`. If omitted, falls back to `/images/pages/saanvi-altius-page-banner-1.jpg`.

After adding frames, run `npm run dev` or `npm run build` — `lib/heroFrames.ts` discovers `.webp` files automatically.
