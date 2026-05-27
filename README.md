# JCS Data Matrix

This repository contains strategic JCS ecosystem documents and a local Vite/React viewer for reading Markdown with interactive Mermaid diagrams.

## Structure

- `diagram-viewer/` - React app for browsing the Markdown documents and architecture diagrams.
- `diagram-viewer/src/content/masterToc.ts` - Canonical 5-volume master TOC, content matrix metadata, status, owners, and source traceability.
- `public/` - Static assets served by Vite, including sidebar logos and financial report charts.
- `JCS *.md` - Source documents loaded by the viewer.
- `cupr_master_unpack/` - Unpacked source/export artifacts kept for reference.

## Development

Use Node `22.22.0` and npm `10.x`; the version is pinned in `.node-version`.

```bash
cd diagram-viewer
npm ci
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). Port **5173** is pinned in `diagram-viewer/vite.config.ts` (`strictPort: true`) so this viewer does not collide with other local tools on **3000**.

### Local sibling apps

When `npm run dev` is running, sidebar links for **BudBook** and **BudBeat** automatically point at localhost. Start the sibling repos in separate terminals:

| App | Repo | Command | Local URL |
|-----|------|---------|-----------|
| JCS viewer (this repo) | [jcs-technical-app](https://github.com/jackcooperyc/jcs-technical-app) | `cd diagram-viewer && npm run dev` | [http://localhost:5173](http://localhost:5173) |
| BudBook | [budbook-app](https://github.com/jackcooperyc/budbook-app) | `npm run dev` | [http://localhost:3010/budbook-app/?mock=1](http://localhost:3010/budbook-app/?mock=1) |
| BudBeat | [budbeat-app](https://github.com/jackcooperyc/budbeat-app) | `npm run dev` | [http://localhost:3002/budbeat-app](http://localhost:3002/budbeat-app) |

Production builds keep the deployed BudBook / BudBeat URLs; only the Vite dev server swaps in localhost links (`diagram-viewer/src/config/appLinks.ts`).

Useful commands:

- `npm run build` - Type-check and build the static viewer.
- `npm test` - Run focused unit/component tests.
- `npm run lint` - Run ESLint.
- `npm run format:check` - Check formatting.
- `npm audit --audit-level=moderate` - Check dependency advisories.

If a Cloudflare tunnel is needed for local preview, set an exact host:

```bash
VITE_TUNNEL_HOST=example.trycloudflare.com npm run dev
```

The dev server intentionally does not allow every `.trycloudflare.com` host by default.

## Content Updates

The viewer opens with a generated Master Document organized into 5 volumes, 18 sections, and 63 subsections. The editorial source of truth for that structure is `diagram-viewer/src/content/masterToc.ts`; `diagram-viewer/src/content/masterDocument.ts` generates the master narrative and Content Matrix from the same metadata.

When editing the Master Document / TOC:

1. Update `MASTER_TOC` in `diagram-viewer/src/content/masterToc.ts`.
2. Keep every subsection populated with `id`, `number`, `title`, `anchor`, `status`, `owner`, `lastReviewed`, and either a valid `sourceDoc` or an intentional `net-new` / `draft` status.
3. Add or update `sourceHeadings` so the Content Matrix can trace each subsection back to source material.
4. Run `npm test` to verify the 5 / 18 / 63 structure, unique anchors, and source references.
5. Run `npm run build` before publishing.

The viewer also loads Markdown lazily from the repository root through `diagram-viewer/src/content/docs.ts`. When adding a reference document:

1. Add the Markdown file to the repo.
2. Add a manifest entry in `docs.ts`.
3. Put referenced static assets under `public/`.
4. Run `npm run build` to verify Vite can resolve the raw Markdown import.

`diagram-viewer/src/architecture/diagramSource.ts` is canonical for the interactive architecture diagrams and their accessibility outlines. The Markdown docs remain canonical for business narrative and requirements.

## Security Notes

- Mermaid is initialized with `securityLevel: "strict"`.
- Rendered Mermaid SVG is sanitized before insertion into Shadow DOM.
- Sidebar prototype links are intentionally public-facing config, but should be reviewed before external deployment.
- Google Fonts are loaded from Google in `diagram-viewer/index.html`; self-host fonts if visit privacy or offline operation is required.
- Static deployment should include the headers in `public/_headers` or an equivalent host-level configuration.

## Asset Guidelines

Keep public assets compressed before commit. PNGs in `public/` were optimized losslessly with `oxipng`; preserve filenames unless updating Markdown or config references at the same time.

## CI

GitHub Actions runs install, lint, format check, tests, build, and `npm audit --audit-level=moderate` for the viewer. Audit is blocking by design so dependency advisories surface quickly.
