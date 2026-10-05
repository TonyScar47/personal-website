# Personal Website

Source code of my personal website: who I am, what I work on, and the certificates I have earned.

🔗 **Live:** [tonyscar47.pages.dev](https://tonyscar47.pages.dev)

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** plain CSS and CSS Modules, Catppuccin Mocha palette
- **Output:** static export
- **Hosting:** Cloudflare Pages

## Pages

| Route | Content |
| --- | --- |
| `/` | Intro, about, projects and contacts |
| `/projects` | Projects in a timeline layout |
| `/certificates` | Certificates and courses |

## Getting Started

Requires Node.js 18.18 or later.

```bash
git clone https://github.com/TonyScar47/personal-website.git
cd personal-website
npm install
npm run dev
```

The site runs at `http://localhost:3000`.

## Build

```bash
npm run build
```

The static site is generated in the `out/` directory and can be served by any static host.

## Project Structure

```
app/            routes, layout and global styles
components/     Nav, Footer, Prompt, Typewriter, Icons
lib/data.ts     links, roles, skills, projects and certificates
public/         favicon and certificate images
```

All the content shown on the site lives in `lib/data.ts`.

## License

© Antonio Scarano. All rights reserved.
