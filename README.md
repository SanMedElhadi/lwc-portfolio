# LWC Portfolio

An interactive CV / portfolio built with **Lightning Web Components Open Source (LWC OSS)** and styled with the **Salesforce Lightning Design System (SLDS)** — running entirely outside a Salesforce org and deployable as a static site.

The point of this project is to demonstrate LWC + SLDS fluency *and* hosting freedom. The same component model you'd write on-platform, shipped to Vercel.

## Stack

- **LWC OSS** (`lwc-services`) — component framework and build tooling
- **SLDS** (`@salesforce-ux/design-system`) — official Salesforce CSS, design tokens, and components classes
- **Vercel** — static hosting (works equally on Netlify / GitHub Pages)

> Note: LWC OSS does **not** include the platform base components (`lightning-button`, `lightning-card`, etc.). Those are Salesforce-platform only. Here we build plain LWCs and style them with SLDS markup/classes — which is exactly what shows off SLDS knowledge at the markup level.

## Project structure

```
lwc-portfolio/
├── package.json
├── lwc-services.config.js
├── vercel.json
└── src/client/
    ├── index.html            # entry HTML, links SLDS CSS
    ├── index.js              # bootstraps the root component
    ├── resources/
    │   ├── site.css          # site-wide overrides on top of SLDS
    │   └── assets/           # SLDS assets, copied here at build time (gitignored)
    └── modules/view/
        ├── app/              # root: nav + layout
        ├── hero/             # header / intro
        ├── experience/       # work history (renders from data.js)
        ├── projects/         # project cards (renders from data.js)
        ├── skills/           # skill badges (renders from data.js)
        ├── chat/             # "Ask me" AI chat (API stub)
        └── data/             # data.js — single source of truth for content
```

## Run locally

```bash
npm install        # also copies SLDS assets via the prebuild/prewatch hook
npm run watch      # dev server with hot reload at http://localhost:3001
```

> `npm run copy:slds` runs automatically before `build` and `watch`. If SLDS styles ever look missing, run it manually.

## Build

```bash
npm run build      # outputs a static bundle to ./dist
```

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. In Vercel, **New Project → import the repo**.
3. Vercel reads `vercel.json` automatically:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Deploy. Done — your LWC app is live as a static site.

(For Netlify: build command `npm run build`, publish directory `dist`. For GitHub Pages: serve `dist` and set a base path.)

## Editing content

All content lives in `src/client/modules/view/data/data.js` (experience, projects, skills) and the fields at the top of `app/app.js` (name, tagline, nav). Edit those — no need to touch the markup.

## Wiring up the AI chat

`chat/chat.js` ships in **demo mode** (`Chat.BACKEND_ENABLED = false`) so the UI works immediately with canned replies.

Because a static site can't safely hold an API key, add a serverless function to hold the secret and proxy requests:

1. Create `api/chat.js` at the repo root (Vercel auto-detects the `api/` folder):

   ```js
   // api/chat.js  — runs server-side on Vercel
   export default async function handler(req, res) {
     const { question } = req.body;

     const r = await fetch('https://api.anthropic.com/v1/messages', {
       method: 'POST',
       headers: {
         'x-api-key': process.env.ANTHROPIC_API_KEY, // set in Vercel env vars
         'anthropic-version': '2023-06-01',
         'content-type': 'application/json'
       },
       body: JSON.stringify({
         model: 'claude-haiku-4-5-20251001',
         max_tokens: 512,
         system: 'You answer questions about [Your Name] based on their CV.',
         messages: [{ role: 'user', content: question }]
       })
     });

     const data = await r.json();
     res.status(200).json({ answer: data.content?.[0]?.text ?? '...' });
   }
   ```

2. Add `ANTHROPIC_API_KEY` in **Vercel → Project → Settings → Environment Variables**.
3. In `chat/chat.js`, set `Chat.BACKEND_ENABLED = true`.

Swap the provider/model for whatever you prefer; the front end just POSTs `{ question }` to `/api/chat` and reads back `{ answer }`.

## Styling components with SLDS (important)

SLDS is a **global** stylesheet (linked in `index.html`). LWC components render
into **shadow DOM**, and native shadow DOM blocks global CSS from styling
anything inside a component — so SLDS classes like `slds-welcome-mat` would have
no effect. This project enables **synthetic shadow** (`import '@lwc/synthetic-shadow'`
as the first line of `index.js`) which removes the native shadow boundary so the
global SLDS stylesheet reaches component markup.

The bundled LWC engine is `1.18.0`, so synthetic shadow must be the matching
`1.18.0` build. `webpack.custom.js` aliases `@lwc/synthetic-shadow` to that
version (a stray top-level 9.x copy would otherwise be picked up). This custom
config is wired into both scripts via `--webpack ./webpack.custom.js`.

## Troubleshooting

**`npm run watch` fails: `Can't resolve 'querystring'`**

lwc-services runs webpack 5 internally and its dev-server error overlay imports
Node's `querystring`, which webpack 5 no longer polyfills. `webpack.custom.js`
supplies the `querystring-es3` fallback. If you see a similar "Can't resolve
'<module>'" for another Node core module in `watch`, add it to the
`resolve.fallback` map in `webpack.custom.js`.

**A component renders but is completely unstyled**

Make sure `import '@lwc/synthetic-shadow';` is the very first line of
`index.js` (before importing `lwc`). Without it, native shadow DOM blocks the
global SLDS stylesheet.

**`LWC1058: eof-in-tag` on build**

An HTML template has an unclosed tag (e.g. a file got truncated). Open the named
`.html` file and ensure every tag is closed.
