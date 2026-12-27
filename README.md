# DJ KEIN — Official Artist Website

A dynamic, cinematic, fully responsive official portfolio website built for **DJ KEIN** using React, TypeScript, Vite, Tailwind CSS, Framer Motion, GSAP ScrollTrigger, Lucide Icons, and the official Instagram embed for his featured Pop × Kollywood remix.

## Source Assets & Visual Integrity

- All original files in `Artist Logo/` and `Artist Pictures/` are **preserved untouched**.
- Optimized, properly oriented web assets live in `public/assets/` and are catalogued in [ASSET_INVENTORY.md](public/assets/ASSET_INVENTORY.md).
- Zero stock photos, AI-generated artist images, invented achievements, or unauthorized copyrighted music files are used anywhere on the site.
- The **pure monochrome official `KEIN` wordmark** (`dj-kein-logo-white.png` / `dj-kein-logo-black.png`) dynamically swaps contrast as you scroll across the obsidian dark sections and the stark chalk-white Mixes editorial band.
- The **crimson neon accent (`#FF1F2D`)** is extracted directly from the live Pioneer DJ booth photograph supplied by DJ KEIN (`1E0466C2-9330-48F4-9EDF-0C157333F027.JPG`).

## Project Structure

```text
public/assets/
  logo/         Official DJ KEIN PNG logos (white, black, solid plates)
  hero/         Pioneer DJ crimson neon booth hero photos (full + mobile)
  artist/       Upright, optimized artist & studio portraits (incl. NEF RAW preview)
  events/       Action controller photo + drop folder for future event uploads
  videos/       Drop authorized MP4/WebM performance reels here
  music/        Drop authorized MP3/M4A mixes here
  icons/        Favicon / Apple touch icon generated from official logo
  ASSET_INVENTORY.md

src/
  components/              Reusable UI sections & interactive modules
  data/
    siteConfig.ts          Artist bio, contact info, hero video hook, socials, nav
    genres.ts              7 musical genres in priority order & tempo/energy configs
    portfolio.ts           Central media gallery & event archive categories
    mixes.ts               Featured Instagram Pop × Kollywood remix & future embed slots
    services.ts            6 booking services & form event type options
    reviews.ts             Verified 5-star Google review entries & strict filter
```

## Quick Start

```bash
npm install
npm run dev
```

Visit `http://localhost:5173`.

## Type-Check & Production Build

```bash
npm run typecheck
npm run build
npm run preview
```

The production build outputs to `dist/`.

## Environment Variables (Booking Form Delivery)

Copy `.env.example` to `.env`:

```env
# Option A: Formspree or custom serverless POST endpoint accepting JSON
VITE_BOOKING_ENDPOINT=

# Option B: Web3Forms public access key (sends directly to dj.kein@outlook.com)
VITE_WEB3FORMS_KEY=

# Optional WhatsApp number override (country code + number, digits only)
VITE_WHATSAPP_NUMBER=918608849801
```

> Without an endpoint or Web3Forms key configured, the booking form performs full client-side validation and honestly provides one-click **pre-filled WhatsApp** and **pre-filled Email (`mailto:`)** dispatch buttons rather than displaying a fake submission success message.

## Updating Content Without Editing UI Code

1. **Add Event Photos / Performance Videos**
   - Drop files into `public/assets/events/` or `public/assets/videos/`.
   - Append an entry in `src/data/portfolio.ts` using categories such as `'Weddings'`, `'Sangeeth'`, `'Corporate'`, `'Private Parties'`, `'Birthday Events'`, or `'Videos'`.
2. **Enable Full-Screen Hero Video**
   - Drop an optimized looping `.mp4` into `public/assets/videos/hero-loop.mp4`.
   - Set `heroVideoUrl: '/assets/videos/hero-loop.mp4'` in `src/data/siteConfig.ts`.
3. **Update Featured Remixes or Streaming Embeds**
   - Edit `featuredRemixes` in `src/data/mixes.ts` (currently showcasing DJ KEIN's official Instagram **Pop × Kollywood Remix** at `https://www.instagram.com/p/CPxeX-ijGjk/`).
   - Connect future SoundCloud, Mixcloud, Spotify, or YouTube embeds in the same file.
4. **Connect Social Profiles**
   - Update `url` and set `status: 'active'` inside `siteConfig.socials` in `src/data/siteConfig.ts`.
5. **Add Genuine 5-Star Google Business Reviews**
   - Paste only genuine, verified 5-star reviews with exact original wording into `publishedReviews` in `src/data/reviews.ts` (`verificationStatus: 'verified'`, `isMeaningful: true`).
   - Optionally fill `googleReviewsConfig.overallRating` and `totalReviewCount` **only** using verified values from your Google Business Profile.
   - Do **not** put Google API keys in frontend code or `VITE_*` variables; if syncing automatically later, fetch via a server-side endpoint using the official Google Business Profile API.

## Live Website & Deployment

- **Live URL (GitHub Pages):** https://abishekg07.github.io/dj-kein-official/
- **Auto-Deploy:** [.github/workflows/deploy.yml](.github/workflows/deploy.yml) automatically builds and deploys every push to `main` via GitHub Actions.
- **Live Booking Email Delivery:** Enabled via **Web3Forms** using the `VITE_WEB3FORMS_KEY` repository secret (`Settings → Secrets and variables → Actions`).
- **Alternative Hosts (Vercel / Netlify / Cloudflare Pages):** Build command `npm run build`, output directory `dist`. Add `VITE_BOOKING_ENDPOINT` or `VITE_WEB3FORMS_KEY` in the dashboard Environment Variables.
