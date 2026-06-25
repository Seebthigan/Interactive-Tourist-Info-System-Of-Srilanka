# Sri Lanka Travel Explorer

Responsive React travel guide for Sri Lanka tourism, hotels, trip planning,
emergency contacts, favourites, login, and translation.

## Developer

- Developer: SEEBTHI33
- Active year: 2026

## Run The App

Use the Vite development server:

```powershell
cmd /c npm run dev -- --host 127.0.0.1 --port 5173
```

Open:

```text
http://127.0.0.1:5173/
```

Build check:

```powershell
cmd /c npm run build
```

## Main Files

- `src/main.jsx` - React entry point.
- `src/App.jsx` - Main app screens and UI components.
- `src/index.css` - Tailwind CSS imports, colour palette, and shared styling.
- `public/app-data.js` - Tourism and hotel data loaded into `window.APP_DATA`.
- `public/assets/places/` - Tourist place images.
- `public/assets/hotels/` - Hotel images.
- `assets/sri-lankan-travel-explorer-logo-clear.png` - App logo.

## Imported Content

- 126 tourist places from `Sri_Lanka_All_126_Places.docx`.
- Hotel data from `sri_lanka_80_hotels_collection.docx`.
- Images from the `Tourist_Places` and `hotel` folders.

## Notes

- The active app is the React/Vite app in `src/`.
- Older root files such as `script.js`, `style.css`, and `server.js` are legacy reference files and are not the main React app.
- No Google Maps dependency is used. Map display uses Leaflet and OpenStreetMap tiles.
