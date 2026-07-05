# Where Light Becomes Life

Cinematic maternity & portrait photography portfolio. The homepage travels
through a camera lens — light enters, passes the glass, the aperture opens,
the sensor ignites — then dissolves into the hero photograph. Scroll drives
the journey.

Built with Next.js (App Router) + Tailwind CSS + Lenis smooth scroll.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

## Replace the placeholder images with your photos

Every image is a plain file under `public/images` — drop yours over the
placeholders (same filenames), no code changes needed:

```
public/images/hero.jpg            ← hero reveal (16:9-ish, large)
public/images/about.jpg           ← about portrait (4:5)
public/images/maternity/001.jpg   ← gallery
public/images/portrait/001.jpg    ← gallery
```

### Add a new gallery photo

1. Drop the file in `public/images/maternity/` or `public/images/portrait/`
2. Add one entry to `src/data/gallery.json`:

```json
{
  "id": "maternity-004",
  "image": "/images/maternity/004.jpg",
  "category": "maternity",
  "title": "New Light",
  "caption": "One line about the frame.",
  "exif": "85mm · f/1.4 · ISO 100",
  "featured": true
}
```

`featured: true` shows it on the homepage; every entry shows on its
category page. No component code needs editing.

## Intro film clips

The four Seedance-generated clips currently stream from their generation
CDN (temporary placeholder hosting, configured in `src/data/media.ts`).
To serve them from this repo instead — recommended, and it also produces a
scrub-optimized re-encode plus a compressed mobile cut — run this once on a
machine with normal internet access (ffmpeg recommended):

```bash
node scripts/download-assets.mjs
```

Files land in `public/video/` (`intro-1.mp4` … `intro-4.mp4`,
`intro-mobile.mp4`) and are preferred automatically the moment they exist.
Drop-in replacement with your own clips works the same way.

## Behavior notes

- **First visit:** the intro auto-plays ~1s, then scroll scrubs the film;
  it dissolves into `hero.jpg` at the end.
- **Returning visitors** (`localStorage` key `wlbl:intro-seen`) skip
  straight to the hero. A small "Replay film" button brings it back.
- **Mobile** plays a significantly shortened journey (or the compressed
  `intro-mobile.mp4` when present).
- **Reduced motion** preference skips the intro entirely.

## Site map

`/` home · `/portfolio` (+ `/portfolio/maternity`, `/portfolio/portrait`) ·
`/about` · `/experience` · `/investment` · `/faq` · `/blog` · `/contact`

All pages share the layout, navigation (aperture menu), footer, and film
grain. Interior pages are elegant placeholders ready to be filled in.
