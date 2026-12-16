# Personal website

Source code of [tonyscar47.pages.dev](https://tonyscar47.pages.dev): who I am, what I build and the certificates I have earned.

The look comes from my own desktop: gaps, borders, rounding and colours are the ones in the Hyprland config of [arch-hypr-rice](https://github.com/TonyScar47/arch-hypr-rice), and the highlighted border follows the mouse as it does there.

## Stack

- Next.js 15 (App Router) with TypeScript, exported as static files
- Plain CSS, Catppuccin Mocha palette
- JetBrains Mono and Atkinson Hyperlegible Next, served from this repository
- Cloudflare Pages

## Run it

Requires Node.js 20 or later.

```bash
git clone https://github.com/TonyScar47/personal-website.git
cd personal-website
npm install
npm run dev
```

## Build it

```bash
npm run build
```

The site is written to `out/`. After the build, `scripts/csp.mjs` hashes the inline scripts of every page and adds a Content Security Policy to `out/_headers`.

On Cloudflare Pages the build command has to be `npm run build`. With `npx next build` the site works, but the script does not run and the policy is missing.

## Where things are

```
app/             pages, global styles, sitemap and robots
components/      bar, window, credentials, desktop screenshot, parity board
lib/data.ts      every link, project, challenge and certificate on the site
public/          images and HTTP headers
scripts/csp.mjs  Content Security Policy
```

To add a certificate, put a 152×152 WebP in `public/certificates/` and an entry in `lib/data.ts`.

## License

© Antonio Scarano. All rights reserved. The fonts are under the SIL Open Font License, included in `app/fonts/`.
