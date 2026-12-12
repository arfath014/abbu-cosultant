# Abbu Rexine Work And Auto Consultant — Official Website

Multi-page React + TypeScript + Tailwind CSS web application for **Abbu Rexine Work And Auto Consultant** (also known as **Abbu Auto Consultant**), located opposite Balaji Theater on Yawar Road, Jagtial, Telangana.

## Verified Business Information

- **Business Name:** Abbu Rexine Work And Auto Consultant (`Abbu Auto Consultant`)
- **Address:** Yawar Road, Balaji Nagar / Puranipet, H. No. 1-1-182, Opp. Balaji Theater, Jagtial, Telangana – 505327, India
- **Phone / WhatsApp:** `+91 98667 72118`
- **Hours:** Monday – Saturday: `9:00 AM – 8:30 PM` | Sunday: `Closed`
- **Google Rating:** `4.4/5` (`5 reviews`)

## Pages & Routes

- `/` — Home
- `/about` — About Us
- `/services` — Services overview (distinct layouts per service)
- `/two-wheelers` — Two-Wheeler Sales & Purchase (editable showcase structure + buying/selling CTAs)
- `/rexine-work` — Rexine Work showcase & editable before/after comparison slot
- `/gallery` — Filterable Gallery with keyboard-accessible lightbox
- `/contact` — Contact Us with click-to-call, Google Maps embed, and WhatsApp enquiry form

## Updating Shop Photos, Vehicles & Business Profile

- **Business details & owner notes:** `src/data/business.ts`
- **Images:** Place verified shop, vehicle, or rexine photographs in `src/assets/` and update `src/data/assets.ts`
- **Vehicle showcase slots & services:** `src/data/services.ts`
- **Gallery items:** `src/data/gallery.ts`

## Development & Build

```bash
npm install
npm run dev
npm run build
```

## Deployment Notes (GitHub & Static Hosts)

- For SPA routing on static hosts (Netlify, Vercel, Cloudflare Pages), configure a fallback rewrite from `/*` to `/index.html` (or add `vercel.json` / `_redirects` as needed).
