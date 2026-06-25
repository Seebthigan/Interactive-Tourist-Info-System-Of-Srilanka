# Project Structure Guide

This file explains the project layout in simple terms so the codebase is easy
to present, maintain, and review.

## Active Application

The active website is the React/Vite application.

```text
index.html
src/
  main.jsx
  App.jsx
  index.css
public/
  app-data.js
  assets/
    places/
    hotels/
assets/
  sri-lankan-travel-explorer-logo-clear.png
```

## File Roles

| File or folder | Purpose |
| --- | --- |
| `index.html` | Browser entry page. Loads `public/app-data.js` and the React app. |
| `src/main.jsx` | Starts React and renders the app. |
| `src/App.jsx` | Main screens: home, hotels, trip planner, favourites, emergency, login, about. |
| `src/index.css` | Styling, colour palette, dropdown fixes, and shared UI polish. |
| `public/app-data.js` | Tourist place and hotel data used by the app. |
| `public/assets/places/` | Images for tourist places. |
| `public/assets/hotels/` | Images for hotels. |
| `tools/generate_app_data.py` | Data generation helper for rebuilding app data from source documents/images. |

## Presentation Points

- The app includes 126 tourist places and hotel data with images.
- Tourist place cards show district, province, category, rating, description, best time, opening time, and closing time.
- Hotel cards show location, category, rating, description, guest reviews, and price tier.
- Emergency page includes grouped emergency contacts and a 5-second hold Police SOS button.
- Login page includes sign in, sign up, and a registered-email-only forgot password flow.
- The shared styling keeps place names, descriptions, chips, and dropdowns readable.

## Legacy Reference Files

These files are older reference files and are not the main React/Vite app:

```text
script.js
style.css
server.js
run-localhost-3333.cmd
app-data.js
menu-bar-code.html
```

Keep them only as reference unless you intentionally want to restore the older
non-React version.
