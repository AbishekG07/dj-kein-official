# DJ KEIN — Official Website Asset Inventory

> **Source Preservation:** All original supplied files inside `D:\DJ Kein Essentials\Artist Logo\` and `D:\DJ Kein Essentials\Artist Pictures\` remain **completely untouched**. Optimized web-ready copies live under `public/assets/`.

## 1. Official Brand Logo (`Artist Logo/` → `public/assets/logo/`)

| Source File | Web File | Format | Dimensions | Transparency | Website Role |
|---|---|---|---|---|---|
| `Artist Logo/DJ KEIN TW.png` | `public/assets/logo/dj-kein-logo-white.png` | PNG (RGBA) | 1499 × 480 | Transparent white | Primary dark-background logo: sticky header, hero, preloader, overlay menu, footer |
| `Artist Logo/DJ KEIN TB-1.png` | `public/assets/logo/dj-kein-logo-black.png` | PNG (RGBA) | 1499 × 480 | Transparent black | Dynamic contrast-inverted logo when sticky header overlaps the chalk-white Mixes band |
| `Artist Logo/DJ KEIN W.png` | `public/assets/logo/dj-kein-logo-on-black.png` | PNG (RGB) | 1600 × 1067 | Solid black bg | Open Graph / Twitter share plate (`og:image`) & press kit dark badge |
| `Artist Logo/DJ KEIN B.png` | `public/assets/logo/dj-kein-logo-on-white.png` | PNG (RGB) | 1499 × 480 | Solid white bg | Light press kit / print reference |
| Generated from `DJ KEIN TW.png` | `public/assets/icons/apple-touch-icon.png` | PNG (RGB) | 512 × 512 | `#060607` bg | Favicon & Apple touch icon (official wordmark scaled proportionally, no redraw) |

## 2. Official Artist Photographs (`Artist Pictures/` → `public/assets/`)

All images are delivered in two sizes: full desktop (`1600px` max side or `1846px` hero) and mobile (`-md.jpg`, `900px` / `1080px` max side) for `srcSet` optimization. EXIF-rotated portraits were physically rotated upright so every browser renders them cleanly.

| Source File | Raw Size / Orientation | Optimized Web File(s) | Final Dimensions | Size (Desktop / Mobile) | Status | Website Section |
|---|---|---|---|---|---|---|
| `Artist Pictures/1E0466C2-9330-48F4-9EDF-0C157333F027.JPG` | 1846×1846 (EXIF 1) | `hero/dj-kein-live-neon-booth.jpg` & `-md.jpg` | 1846×1846 / 1080×1080 | 378.5 KB / 125.9 KB | Optimized | **Hero centerpiece**, Selected Works (Live Booth), Performance Experience |
| `Artist Pictures/_DSC0460.jpg` | 4288×2848 (EXIF 8 → CCW90) | `artist/dj-kein-traktor-controller-portrait.jpg` & `-md.jpg` | 1063×1600 / 598×900 | 255.4 KB / 96.2 KB | Rotated & Optimized | **About ("Behind The Decks")**, Selected Works (Gear & Prep), Services |
| `Artist Pictures/_DSC0463.jpg` | 4288×2848 (EXIF 8 → CCW90) | `events/dj-kein-controller-outdoor-action.jpg` & `-md.jpg` | 1063×1600 / 598×900 | 244.0 KB / 93.5 KB | Rotated & Optimized | **Performance Experience**, Selected Works (Gear & Prep), Mix Cover |
| `Artist Pictures/_DSC0439.NEF` | Nikon RAW (embedded 4288×2848 JPEG preview, CCW90) | `artist/dj-kein-studio-headphones-front.jpg` & `-md.jpg` | 1063×1600 / 598×900 | 125.2 KB / 43.3 KB | Extracted, Rotated & Optimized | **Selected Works (Artist Portraits)**, Mix Cover, Overlay Menu Preview |
| `Artist Pictures/_DSC0442.jpg` | 4288×2848 (EXIF 1) | `artist/dj-kein-headphones-forward.jpg` & `-md.jpg` | 1600×1063 / 900×598 | 133.1 KB / 43.8 KB | Optimized | **Selected Works (Gear & Prep)**, Mix Cover, Services |
| `Artist Pictures/_DSC0440.jpg` | 4288×2848 (EXIF 1) | `artist/dj-kein-headphones-prep.jpg` & `-md.jpg` | 1600×1063 / 900×598 | 113.7 KB / 40.2 KB | Optimized | **Selected Works (Gear & Prep)**, About Accent Strip |
| `Artist Pictures/_DSC0429.jpg` | 4288×2848 (EXIF 1) | `artist/dj-kein-portrait-shades-adjust.jpg` & `-md.jpg` | 1600×1063 / 900×598 | 224.9 KB / 80.7 KB | Optimized | **Performance Experience**, Selected Works (Artist Portraits), Mix Cover |
| `Artist Pictures/_DSC0431.jpg` | 4288×2848 (EXIF 1) | `artist/dj-kein-portrait-profile.jpg` & `-md.jpg` | 1600×1063 / 900×598 | 192.8 KB / 70.5 KB | Optimized | Selected Works (removed), Services, Contact |
| User-supplied studio edit (`media_1798274262147_32707b1b.jpg`) | 2000×1500 (4:3) | `artist/dj-kein-studio-traktor-remix.jpg` & `-md.jpg` | 1600×1200 / 900×675 | 204.3 KB / 66.8 KB | Optimized | **Featured Remix (`#mixes`)** — Pop × Kollywood Remix card |

### Services & Bookings Images (`Service & Bookings/` → `public/assets/services/`)

| Source File | Web File | Format | Size | Service Card |
|---|---|---|---|---|
| `Service & Bookings/Wedding&Reception_Ref.avif` | `services/wedding-and-reception.avif` | AVIF | 21.2 KB | `01` Wedding & Reception |
| `Service & Bookings/Sangeeth.jpg` | `services/sangeeth.jpg` | JPEG | 446.4 KB | `02` Sangeeth |
| `Service & Bookings/Coorporate Events.avif` | `services/corporate-events.avif` | AVIF | 50.3 KB | `03` Corporate Events |
| `Service & Bookings/Birthday Parties.jpg` | `services/birthday-parties.jpg` | JPEG | 662.5 KB | `04` Birthday Parties |
| `Service & Bookings/Private Parties.jpg` | `services/private-parties.jpg` | JPEG | 82.3 KB | `05` Private Parties |
| `Service & Bookings/Special Parties.webp` | `services/special-celebrations.webp` | WebP | 100.8 KB | `06` Special Celebrations |

## 3. Color Palette Extraction Note

- The **official `KEIN` wordmark** is pure **monochrome black & white** (`#000000` / `#FFFFFF`), setting the stark editorial foundation (`#050506` obsidian black, `#F6F5F2` chalk white, `#FFFFFF` signal white).
- The **primary neon accent (`#FF1F2D` / `#B80F1E`)** is extracted directly from the glowing red neon signage (`NO MUSIC NO LIFE`) and booth reflection in DJ KEIN's live Pioneer DJ booth photograph (`1E0466C2-9330-48F4-9EDF-0C157333F027.JPG`).

## 4. Missing Media Slots (Zero Fake / Stock Assets Used)

| Media Type | Folder | Current Website Handling | How To Add Later |
|---|---|---|---|
| Performance Videos (`.mp4` / `.webm`) | `public/assets/videos/` | Hero uses animated canvas spotlight atmosphere + live booth photo; Video filter shows clearly labelled upload-ready slot | Drop `.mp4` into `public/assets/videos/` and set `heroVideoUrl` in `src/data/siteConfig.ts` or add item in `src/data/portfolio.ts` |
| Event Photography (Weddings, Sangeeth, Corporate, Private, Birthday) | `public/assets/events/` | Portfolio category filters are live and clearly display *"Event Media Slot — Upload Ready"* instead of stock photos | Drop photos into `public/assets/events/` and append items in `src/data/portfolio.ts` |
| Audio Mixes / Authorized Tracks | `public/assets/music/` | All synthesized audio previews removed. Featured **Pop × Kollywood Remix** streams directly via DJ KEIN's official Instagram post (`https://www.instagram.com/p/CPxeX-ijGjk/`) | Add future embed URLs or authorized tracks inside `src/data/mixes.ts` |
