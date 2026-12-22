# Portfolio - Farah Belaidouni

Interactive portfolio of **Farah Belaidouni**, Data & AI Engineer (apprentice) at Dassault Systèmes, MIAGE Master at Université Paris Dauphine-PSL.

Live site: https://farah-bldn.github.io/Port/

## Stack

React 19, Vite, Framer Motion, Three.js (`@react-three/fiber`). Hosted on GitHub Pages.

## Features

- Full-screen hero with a glass card, round photo that follows the cursor, letter-scramble typewriter, bouncing scroll chevron
- Scrapbook "About" notebook: spiral binding, polaroid with washi tape, handwritten bio, floating stickers
- Education and experience cards that expand to show the missions
- Project grid (wide featured cards) with hover zoom and a detail modal
- 3D skills sphere with technology logos: drag to rotate, auto-rotates again after 2 s, click a logo to filter projects
- Contact footer with an animated gradient ring around the photo
- Self-drawing vine dividers, FR / EN switch, light and dark theme, scroll progress bar

All content lives in `src/data.js` (French and English).

## Develop

```bash
npm install
npm run dev      # http://localhost:5173/Port/
npm run build    # outputs dist/
```

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes `dist/` to GitHub Pages.
In the repository settings, set **Pages > Source** to **GitHub Actions**.

## Links

- LinkedIn: https://www.linkedin.com/in/farah-belaidouni-5a22002bb/
- GitHub: https://github.com/Farah-bldn

## Crédits des logos

Les logos appartiennent à leurs propriétaires respectifs (Dassault Systèmes, Sorbonne Université, Université Paris Dauphine - PSL, Addeus, Parkours) et sont utilisés uniquement pour identifier la formation et les expériences. Logo Dauphine-PSL (2019) : Dauphine-PSL, via Wikimedia Commons, licence CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0).

