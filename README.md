# M.A.E Contracting website

Static site, no build step. Live at https://mae-contracting.vercel.app

| File | What it holds |
| --- | --- |
| `index.html` | Layout, styles and text |
| `app.js` | Clips, photos, questions and all behaviour |
| `media/` | M.A.E's own clips and photos (`-s` files are the small sizes for phones) |
| `logo.webp` | Logo |

## Run it locally

```
npx serve .
```

## Change the content

The site is one page with tabs (`#about`, `#services`, `#projects`, `#contact`). The logo goes home. The lists at the top of `app.js` control what shows.

- **Clips (`STAGES`)**: one row per swipe. To change one, put an MP4 (H.264, upright, under 3 MB) and a still in `media/` and edit the row. A row with `0` for the clip shows its photo with a slow drift.
- **Play-through**: on arrival the clips advance by themselves, 4.5 seconds each, once. Change the time in `index.html` (`animation:fill 4.5s`).
- **Photos (`PHOTOS`)**: file name, title, description, crop position. Each needs a 1500 px and an 800 px (`-s`) WebP in `media/`. The first four also show on the home page.
- **Services (`JOBS`)**, **questions (`FAQ`)** and **quote form choices (`SERVICES`)**: plain text.

## Before launch

- The landing clip and the snow removal clip are free stock from [Pexels](https://www.pexels.com/license/). Everything else is M.A.E's own work.
- Confirm the About text, the services, the list of towns and the answers in `FAQ`. Add a phone number and email.
- The quote form writes a message for the customer to paste into Instagram. It does not send anything by itself.
- Remove `<meta name="robots" content="noindex">` from `index.html` so Google can list the site.
