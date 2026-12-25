# M.A.E Contracting website

Static site, no build step. Live at https://mae-contracting.vercel.app

| File | What it holds |
| --- | --- |
| `index.html` | Layout, styles and text |
| `app.js` | Clips, photos, questions and all behaviour |
| `logo.webp` | Logo |

## Run it locally

```
npx serve .
```

## Change the content

The lists at the top of `app.js` control the page.

- **Clips (`STAGES`)**: one row per swipe. To use M.A.E's own footage, put the files in a `video/` folder, set `FROM = 'video/'` and change the file names in each row. Film upright for phones, about 10 seconds each. Compress to 720p MP4 (H.264) and aim for under 3 MB.
- **Play-through**: on arrival the clips advance by themselves, 4.5 seconds each, once. Change the time in `index.html` (`animation:fill 4.5s`). A swipe or the Next button moves on early.
- **Clip stills (`STAGES`)**: shown until a clip loads, or if a phone blocks autoplay. They load from Pexels through `PIC`.
- **Photos (`PHOTOS`)**: Pexels photo ID, title, description. `photo()` builds the address.
- **Questions (`FAQ`)** and **services (`SERVICES`)**: plain text.

## Before launch

- All footage and photos are free stock from [Pexels](https://www.pexels.com/license/), not M.A.E's jobs. Replace them and remove the sample note under the photos.
- Confirm the list of towns, the answers in `FAQ`, and add a phone number and email.
- The quote form writes a message for the customer to paste into Instagram. It does not send anything by itself.
- Remove `<meta name="robots" content="noindex">` from `index.html` so Google can list the site.
