# Just Relax – Spa Website

Single-page frontend built with React + Vite.

## Run

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in /dist
```

## Set your Google Form link

Open `src/App.jsx` and replace the placeholder at the top:

```js
const GOOGLE_FORM_URL = 'https://forms.gle/YOUR_FORM_ID'
```

All "Book Now", "Book an Appointment", "Book this" and "Contact Us" buttons use this link.

## Photos

Photos are in `public/images/` (free-to-use photos from Unsplash). To use your own spa photos,
replace a file with one of the same name, e.g. `public/images/hero.jpg`.
