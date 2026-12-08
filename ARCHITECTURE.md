# Architecture

Coral Interiors is a Vite, React, and TypeScript site using hash based routing. Each route remains lazy loaded. React Router owns navigation, Framer Motion owns animations, and the existing CSS files retain the visual system.

```text
src/
  app/                 App shell and providers
  routes/              Route definitions and paths
  pages/               One folder per screen, with local components
  components/          Shared layout, common UI, and project tiles
  constants/           Shared animation and application constants
  data/                Navigation, images, projects, services, journal, FAQs, materials, testimonials
  types/               Shared project type
  styles/              Existing global and responsive CSS
  assets/              Existing local images and starter assets
  main.tsx             React entry point
public/                Favicon and SVG icons
```

## Placement rules

- Put a complete screen in `pages/<feature>/`. Keep sections and behavior used only on that screen in its `components/` folder. The home page uses this pattern for its interactive sections.
- Put UI shared across screens in `components/`; the header and footer live in `components/layout/`, project tiles in `components/projects/`, and other shared pieces in `components/common/`.
- Put static content in the relevant `data/<domain>/` file. The image URL helper and image collection live in `data/images/`.
- Export each route page as the module's default export so React can lazy load it directly. Register it in `routes/AppRoutes.tsx` and add its path to `routes/routePaths.ts`. Preserve `HashRouter` while GitHub Pages hosts the site under `/coral-portfolio/`.
- Put reusable React behavior in `hooks/` and pure helpers in `utils/` when they actually emerge. Put external API integrations in `services/`; no API integration currently exists.
- Put shared TypeScript models in `types/`, and keep a form schema local to its page when only that page uses it.
- Keep images, icons, fonts, and video under `assets/` when bundled, or `public/` for root served files. Editorial photographs live in `public/images/`; `data/images/photo.ts` builds URLs using the Vite base path.
- Name components `PascalCase.tsx`, hooks `useThing.ts`, data `camelCase.ts`, and folders lowercase or kebab case.
- Use the `@/` alias for imports that cross folder boundaries. Use relative imports only for files in the same feature folder.

## Adding code

Create a page folder and page component, add its route and path, then add page local sections beside it. Move a component to `components/` when a second page needs it. Keep content in domain data files and shared models in `types/`. Add a service only when there is an actual external integration.

The consultation, contact, and newsletter forms retain their current client side behavior. They do not send data to a server; connect a form or CRM service before accepting live enquiries. Existing project and journal entries are sample content.
