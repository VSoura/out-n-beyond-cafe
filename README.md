# Out n Beyond Cafe & Bistro

Multi-page Next.js website built for **Out n Beyond Cafe & Bistro** (Salt Lake flagship & Gariahat branch, Kolkata) using a Santorini-inspired visual system grounded directly in the café's real interior palette, verified photographs, and published August 2025 menu.

## Pages
- `/` — Editorial homepage with hero, arched story intro, verified drink highlights, kitchen showcase, Santorini interiors, guest reviews, and dusk storefront preview
- `/about` — Design language & extracted palette swatches, interior room breakdown, amenities, and Kolkata addresses
- `/menu` — Interactive menu browser (`135` verified entries with exact INR prices, search, dietary & signature filters, and add-ons)
- `/gallery` — 15 verified photographs with category filters and accessible native `<dialog>` lightbox
- `/reservation` — Table booking request form with IST past-date validation, server-side persistence, pending confirmation state, and pre-filled WhatsApp fallback
- `/reservation/manage` — Owner request log with status updates (`Confirm` / `Cancel` / `Reset`)
- `/contact` — Both Kolkata locations, Google Maps embed, verified contact channels, and inquiry form

## Local Development
```bash
npm install
npm run build
npm run start -- -p 3000
```

## Production Notes
- Reservations and contact inquiries persist to local JSON (`data/` locally, `/tmp/out-n-beyond-data` on Vercel serverless). For durable multi-instance persistence, connect PostgreSQL, Supabase, or Firestore in `src/lib/storage.ts`, and protect `/reservation/manage` plus `GET`/`PATCH /api/reservations` behind authentication.
