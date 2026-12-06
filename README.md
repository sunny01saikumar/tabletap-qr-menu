# TableTap: QR Menu and WhatsApp Ordering

A static, bilingual (English and Telugu) digital menu for restaurants and cafes.
Customers scan a QR code, browse the menu, add dishes and send the order to the restaurant on WhatsApp.
No server, no database, no monthly hosting cost.

## Files

| File | Purpose |
|---|---|
| `data.js` | The only file to edit per restaurant: details, WhatsApp number and menu |
| `index.html` | Page structure |
| `styles.css` | Look and feel (brand colours are at the top) |
| `app.js` | Menu, cart, language toggle and WhatsApp order |

## Set up a new restaurant

1. Copy this folder and rename it.
2. Edit `data.js`: `name`, `tagline`, `address`, `hours`, `phone`, `slug`, and `whatsapp` (country code plus number, digits only, for example `919876543210`). Telugu text goes in the `te` fields.
3. Replace the dishes in `MENU`. Each dish needs a unique `id`, `veg: true/false`, `price`, and `name` and `desc` in `en` and `te`.
4. Set `demo: false`.
5. Open `index.html` through a local server (for example `npx serve`) and send a test order to your own WhatsApp.

## Deploy for free

Upload the folder as it is. There is no build step.

- Netlify Drop: https://app.netlify.com/drop
- Cloudflare Pages, GitHub Pages or Vercel also work.

Then create a QR code that points to the live link and print it for the tables.

## Checklist before handing over

- [ ] WhatsApp number is correct and receives a test order
- [ ] Prices are correct
- [ ] Telugu text checked by a Telugu speaker
- [ ] `demo` is `false`
- [ ] QR code scanned on an Android phone and an iPhone

## Roadmap

- Installable app (PWA) and Android package
- Owner screen to edit dishes and prices
- Dish photos
