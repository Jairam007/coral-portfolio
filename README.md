# Coral Interiors portfolio

Public interior design studio website built with React, TypeScript and Vite. This repository is independent of the internal ERP.

## Development

From the repository root:

```sh
npm ci
npm run dev
npm run build
npm run lint
```

See [ARCHITECTURE.md](ARCHITECTURE.md) for the source layout and conventions. The Vite base path is `/coral-portfolio/`, and routes use `HashRouter` for GitHub Pages. The published site is [jairam007.github.io/coral-portfolio](https://jairam007.github.io/coral-portfolio/).

Portfolio and editorial entries are sample content. The consultation, contact and newsletter forms currently provide client-side validation or success states and need a service integration before accepting live enquiries.
