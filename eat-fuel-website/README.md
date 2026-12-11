# FUEL Restaurant Website

Premium dark/orange restaurant menu website for FUEL, Nashik.

## Run locally

1. Install Node.js LTS from https://nodejs.org/
2. Open a terminal in this folder.
3. Run `npm install`
4. Run `npm run dev` and open the local URL shown.
5. For production, run `npm run build`. Upload the generated `dist` folder to Netlify, or connect this repository to Netlify.

## Netlify settings

- Build command: `npm run build`
- Publish directory: `dist`

## Included updates

- Welcome screen with a cooker lid-opening animation; tap **TAP TO OPEN** to enter the website.
- Sixteen locally stored, compressed food images cropped from the supplied 4x4 food-photo collage.
- Breakfast and protein-bowl imagery updated to use the new warm-beige food photographs.
- Existing 42 menu entries, prices, cart, WhatsApp ordering and layout retained.

## Notes

The supplied collage contains 16 distinct photographs, not 42. The menu's 42 entries all have image assignments, but related variants (for example regular/large bowls) may share a matching image, and other categories retain their existing category imagery. The admin panel remains a browser-only demo; it is not secure multi-user production administration.
