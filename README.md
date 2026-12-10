# EOD Subhash Park — Website & Mini-Games

A destination website for **EOD Subhash Park** (Panchkuian, Civil Lines, Agra), built with React, TypeScript, Vite, Tailwind CSS, Motion, Lenis smooth scrolling, and two HTML5 Canvas mini-games (**Boat Dash** and **Park Match**).

## 1. Editing Content & Placeholders (`/src/data/site.ts`)

All editable text, prices, timings, FAQs, placeholder photos, and links live in **`src/data/site.ts`**:

- **Contact & Links**: Update `contact.googleMapsPlaceUrl`, `contact.googleReviewsUrl`, `contact.instagramUrl`, and `brand.siteUrlPlaceholder`.
- **Opening Hours**: Stored structurally under `hours` (`openHour24: 11`, `closeHour24: 20`, `timezone: 'Asia/Kolkata'`). Confirm any seasonal timing changes with the park.
- **Prices & Packages**: Look for `₹XX` and `Confirm with park` across `attractions`, `pricing`, `groupPackages`, `visitorGuide`, and `faqs`.
- **Photos**: Replace the illustrative images in `hero.heroImage`, `attractions[].image`, and `gallery[]` with real photographs of EOD Subhash Park, and set `isPlaceholder: false`.
- **Game Reward Banner**: Controlled by `gameRewards.enabled` (default `false`). Keep `false` until an official in-park reward is approved.
- **Reviewer Names**: Currently set to `"Google Reviewer"` with `TODO` comments in `reviews[]`.

## 2. Setting Up the Enquiry Webhook (Google Sheets)

1. Create a Google Sheet with columns: `Submitted At`, `Name`, `Phone`, `Enquiry Type`, `People`, `Preferred Date`, `Message`.
2. Open **Extensions → Apps Script** in your Sheet and deploy a `doPost(e)` Web App (access: Anyone).
3. Paste the Web App URL into `integrations.enquiryWebhookUrl` in `src/data/site.ts`.
4. Even without a webhook URL, submitting the form opens a prefilled WhatsApp message to `+91 99101 75472`.

## 3. Optional Gemini Planner Enhancement

The **Plan Your Visit** tool uses a local deterministic itinerary generator (`src/lib/planner.ts`) by default and calls `POST /api/plan` when available.

- In full-stack mode (`server.ts`), set `GEMINI_API_KEY` in your server environment variables (never in client `VITE_*` variables).
- If `GEMINI_API_KEY` is omitted or unavailable (such as on static hosting), `/api/plan` silently falls back to the local itinerary generator with zero errors shown to visitors.

## 4. Development & Deployment

```bash
npm install
npm run dev       # Starts server.ts + Vite on port 3000
npm run build     # Builds production bundle into dist/
```

- **Static hosts (Netlify / Vercel)**: Build command `npm run build`, publish directory `dist`. The local itinerary planner and WhatsApp/webhook enquiry flow work seamlessly without a Node backend.
- **Node full-stack host**: Run `npm run build` then `NODE_ENV=production node server.ts` (with `GEMINI_API_KEY` configured in environment variables).
