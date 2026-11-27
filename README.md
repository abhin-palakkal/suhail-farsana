# Premium Wedding Invitation

A responsive React + Vite wedding invitation with independently editable component styles.

## Run locally
```bash
npm install
npm run dev
```

## Component styling
Each component imports its own stylesheet from `src/components/<Component>/<Component>.css`.
Edit that file to customize the corresponding component. Shared colors, fonts, spacing and reset styles live in `src/styles/global.css`.

## Main content
Edit `src/data/weddingData.js` to change names, date, event schedule, venue, images, music and invitation text.

## Replace photos and music
Add these files under `public/`:
- `images/groom.jpg`
- `images/bride.jpg`
- `images/venue.jpg`
- `audio/wedding-music.mp3`

Gallery image paths are configured in `weddingData.js` if you add a gallery component later.

## Design notes
- Mobile-first responsive layouts with desktop refinements.
- Motion respects `prefers-reduced-motion`.
- The invitation cover opens into the scrolling invitation.
- No CSS framework is used; styles are plain CSS.
