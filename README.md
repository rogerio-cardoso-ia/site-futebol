# site-futebol

Validation landing page for **Bora Racha** (working name), a pickup soccer ("pelada") organizer: attendance list, waitlist, balanced teams and automatic Pix collection, aimed at organizers, clubs and arenas.

The goal of this page is to **validate demand before building the product**: it collects pilot sign-ups and asks how much each lead already pays for a tool today.

## Stack

Plain static site, no build step: `index.html`, `styles.css`, `script.js`, `config.js`.

## Run locally

```sh
python3 -m http.server 8080
# open http://localhost:8080
```

## Lead capture

Edit `config.js` and set `LEAD_ENDPOINT` to a form backend that accepts a JSON `POST` (for example a Formspree form URL). While it is empty, the form shows the success message but **does not store submissions**.

Fields sent: `profile`, `name`, `whatsapp`, `size`, `current_spend`.

## Deploy (Vercel)

1. In Vercel, **Add New > Project** and import this GitHub repository.
2. Framework preset: **Other**. No build command, output directory: root.
3. Every push to `main` deploys automatically.

## License

MIT
