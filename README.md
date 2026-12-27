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

- **Landing clips (`STAGES`)**: one row per swipe, streamed from Pexels.
- **Services (`JOBS`)**: name, sentence, picture and clip. M.A.E's own clips are in `media/` (MP4, H.264, upright, under 3 MB). `0` for the clip shows the photo only.
- **Play-through**: on arrival the clips advance by themselves, 4.5 seconds each, once. Change the time in `index.html` (`animation:fill 4.5s`).
- **Photos (`PHOTOS`)**: file name, title, description, crop position. Each needs a 1500 px and an 800 px (`-s`) WebP in `media/`. They show together in one frame, then one by one with their titles. The first four also show on the home page.
- **Questions (`FAQ`)** and **quote form choices (`SERVICES`)**: plain text.

## Before launch

- The landing clips and the snow removal clip under Services are free stock from [Pexels](https://www.pexels.com/license/). The other service clips and all photos are M.A.E's own work.
- Confirm the About text, the services, the list of towns and the answers in `FAQ`. Add a phone number and email.
- The quote form writes a message for the customer to paste into Instagram. It does not send anything by itself.
- Remove `<meta name="robots" content="noindex">` from `index.html` so Google can list the site.
