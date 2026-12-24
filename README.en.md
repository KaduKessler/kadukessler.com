<div align="center">

<a href="https://kadukessler.com/en"><img src=".github/images/banner.webp" alt="Kadu Kessler, full-stack developer: web systems, integrations and automations for businesses" width="840"></a>

<h1>My portfolio</h1>

What each project solves, what I did and how it works inside.

<b><a href="https://kadukessler.com/en">Visit the site</a></b> &nbsp;·&nbsp; <a href="https://kadukessler.com/en/projects">Projects</a> &nbsp;·&nbsp; <a href="https://linkedin.com/in/kadukessler">LinkedIn</a> &nbsp;·&nbsp; <a href="README.md">Ler em português</a>

[![Deploy](https://github.com/KaduKessler/kadukessler.com/actions/workflows/deploy.yml/badge.svg)](https://github.com/KaduKessler/kadukessler.com/actions/workflows/deploy.yml) [![Lint](https://github.com/KaduKessler/kadukessler.com/actions/workflows/biome-lint.yml/badge.svg)](https://github.com/KaduKessler/kadukessler.com/actions/workflows/biome-lint.yml)

</div>

## Some projects

<table>
  <tr>
    <td width="33%" valign="top">
      <a href="https://kadukessler.com/en/projects/saldin"><img src=".github/images/saldin.webp" alt="" width="270"></a>
      <br><b><a href="https://kadukessler.com/en/projects/saldin">Saldin</a></b><br>Mention an expense and it’s logged.
    </td>
    <td width="33%" valign="top">
      <a href="https://kadukessler.com/en/projects/pdv-fiscal"><img src=".github/images/pdv-fiscal.webp" alt="" width="270"></a>
      <br><b><a href="https://kadukessler.com/en/projects/pdv-fiscal">Parió PDV</a></b><br>From order to tax receipt.
    </td>
    <td width="33%" valign="top">
      <a href="https://kadukessler.com/en/projects/nutri-adelaine"><img src=".github/images/nutri-adelaine.webp" alt="" width="270"></a>
      <br><b><a href="https://kadukessler.com/en/projects/nutri-adelaine">Adelaine Nutrição</a></b><br>From first question to first visit.
    </td>
  </tr>
  <tr>
    <td width="33%" valign="top">
      <a href="https://kadukessler.com/en/projects/imediato"><img src=".github/images/imediato.webp" alt="" width="270"></a>
      <br><b><a href="https://kadukessler.com/en/projects/imediato">imediato</a></b><br>Is the server fine? The answer fits on a phone.
    </td>
    <td width="33%" valign="top">
      <a href="https://kadukessler.com/en/projects/eloo-pericias-site"><img src=".github/images/eloo-pericias-site.webp" alt="" width="270"></a>
      <br><b><a href="https://kadukessler.com/en/projects/eloo-pericias-site">Eloo Perícias</a></b><br>Credentials in plain sight, contact one tap away.
    </td>
    <td width="33%" valign="top">
      <a href="https://kadukessler.com/en/projects/transcritor"><img src=".github/images/transcritor.webp" alt="" width="270"></a>
      <br><b><a href="https://kadukessler.com/en/projects/transcritor">Transcritor</a></b><br>Many recordings become text without leaving the computer.
    </td>
  </tr>
</table>

<p align="center"><a href="https://kadukessler.com/en/projects"><b>See all projects</b></a></p>

## What the site has

- **One simulation per project**, to try its main feature right there.
- **Portuguese and English**, each with its own address, text and share image.
- **Light and dark themes**, keyboard use and respect for people who prefer less motion.

## How it was solved

**The card becomes the page.** The picture and title of the clicked card travel to the top of the page and, on the way back, return to the same place in the list. It is built on the browser’s View Transitions API. During a transition, the page gets no clicks. So a click halfway through ends the animation and goes on to the element that was under the pointer. The code is in [`navigation.tsx`](src/components/portfolio/navigation.tsx).

**The page arrives ready.** During the build, a browser opens each route in both languages and saves the HTML. Visitors read the content before JavaScript loads, and search engines and link previews find it too. React then takes over the same page. See [`prerender.mjs`](scripts/prerender.mjs).

**The share images come from the site itself.** Neither they nor the ones in this README were put together by hand. A script opens the built pages and photographs a version with larger text, in Portuguese and English. See [`generate-og.mjs`](scripts/generate-og.mjs).

## Technologies

| Part | Built with |
| :-- | :-- |
| Interface | React 19, TypeScript, Tailwind CSS 4, Motion |
| Content | MDX with Velite, i18next |
| Build | Vite 8, HTML per route with Puppeteer |
| Quality | Biome and a check of every route in a browser |
| Publishing | GitHub Actions, own Node.js server |

## Run it on your computer

You need Node.js 22.12 or newer and [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev
```

The site opens at `http://localhost:5173`.

<details>
<summary><b>Other commands</b></summary>

<br>

| Command | What it does |
| :-- | :-- |
| `pnpm build` | Builds the whole site into `dist/` |
| `node scripts/verify-prerender.mjs` | Checks the routes in `dist/`: text, language, links and errors |
| `pnpm lint` | Checks the code |
| `pnpm format` | Formats the code |
| `pnpm og` | Redraws the share images and the ones in this README from `dist/` |

</details>

<details>
<summary><b>How the code is organized</b></summary>

<br>

```text
projects/               data and technical details of each project (MDX)
src/
├── components/
│   ├── pages/          pages of the site
│   ├── sections/       home sections and card scenes
│   ├── portfolio/
│   │   ├── cases/      text of each project page, in PT and EN
│   │   └── demos/      interactive simulations
│   └── ui/             shared components
└── lib/                languages, project data and helpers
scripts/                HTML per route, server, images and checks
```

</details>

<details>
<summary><b>How a change goes live</b></summary>

<br>

Every push to `main` goes through this sequence. If a step fails, the next ones do not run.

```mermaid
flowchart LR
    A[Push to main] --> B[Lint]
    B --> C[Build and HTML per route]
    C --> D[Upload to the server]
    D --> E[Restart and check]
```

</details>

---

<div align="center">
  <sub>Made by <a href="https://kadukessler.com/en">Kadu Kessler</a> in Santa Maria, Brazil</sub>
</div>
