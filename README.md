# Vifont

Vifont is a desktop-first font tooling app for previewing Vietnamese support in fonts that are not fully localized yet. The current MVP focuses on import, compare, and specimen flows so type designers can inspect Vietnamese rhythm before the accent-generation engine is wired in.

## What ships in this MVP

- real browser upload for `TTF`, `OTF`, and `WOFF`
- font parsing with `opentype.js`
- source vs generated compare view
- dedicated specimen page with waterfall, paragraphs, stress strings, and Stage 1 glyph families
- typed stubs for future actions: generate accents, review AI placement, override glyph, export font

## Stack

- `Next.js` App Router
- `TypeScript`
- `Tailwind CSS`
- `opentype.js`

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project notes

- [OSS survey](./docs/oss-survey.md)
- [Vietnamese glyph model](./docs/vietnamese-glyph-model.md)
- [Brand direction](./docs/brand-direction.md)
- [Stage 1 component data](./data/stage1/components.json)

## License

MIT
