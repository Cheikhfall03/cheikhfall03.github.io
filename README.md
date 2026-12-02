# cheikhfall03.github.io

Personal portfolio of Cheikh Fall, full stack data scientist and machine learning engineer.

Live site: https://cheikhfall03.github.io/

## How it works

- Built on the [devportfolio](https://github.com/RyanFitzgerald/devportfolio) template by Ryan Fitzgerald (MIT license, see `LICENSE.md`), with Astro and Tailwind CSS.
- All content lives in `src/config.ts`.
- `npm run build` writes the static site to `docs/`, which GitHub Pages serves from the `main` branch.

## Update the site

```bash
npm install
npm run build   # rebuilds docs/
git add -A && git commit -m "Update content" && git push
```
