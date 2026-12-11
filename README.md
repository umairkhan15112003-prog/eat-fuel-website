# Eat Fuel — Restaurant Website

A responsive, cinematic restaurant/cafe website starter built with React + Vite.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build for deployment

```bash
npm run build
```

Deploy the generated `dist/` folder to Netlify, Vercel, or any static hosting provider. For Netlify, the included `netlify.toml` sets the build command and publish directory.

## Important setup before launch

Edit `src/main.jsx` and update the `CONFIG` object near the top:

- `whatsapp`: international phone number with country code, digits only (India example: `919876543210`).
- `address`: the real restaurant address.
- `hours`: actual opening hours.
- `instagram`: the real Instagram profile URL.

Replace the demo menu, prices, descriptions and image URLs with Eat Fuel's approved menu and licensed photography. Update SEO title/description and social preview metadata in `index.html`.

## Admin dashboard

Open the public site and choose **STAFF ACCESS** in the footer. Demo password: `eatfuel2026`.

The dashboard can add and remove menu items. It saves to browser `localStorage` on that device only. It is a front-end demo, not secure authentication or a shared database. Before using it for a live business, replace it with server-side authentication and a database (for example Supabase) and remove the demo password from client code.

## Restaurant details

- WhatsApp: +91 80557 72945
- Address: 3rd Floor, Fuel, Swastik Trade Center, inside 24Seven Gym, Bodhale Nagar, Samta Nagar, Nashik, Maharashtra 422006
- Hours from supplied menu: Monday–Saturday, 7 AM–11 PM; Sunday closed.
- Instagram: @fuelproteincafe

## Ordering

The cart builds an order summary and opens WhatsApp using the configured number. It does not take online payments or confirm orders automatically; staff confirm availability and payment in WhatsApp.

## SEO and performance

The project includes a mobile viewport, page title, meta description, Open Graph basics, semantic sections, image alt text, lazy-loaded menu/editorial images, and reduced-motion support. Add the real business address/phone, Google Business Profile, canonical URL, sitemap, robots.txt and LocalBusiness structured data once the final domain and business details are known.

## Notes

- Demo photography is loaded from Unsplash URLs and requires internet access. Replace with owned/licensed assets for production.
- No external customer data is collected by this starter.
