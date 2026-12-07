export const ROUTES = {
  home: "/",
  about: "/about",
  services: "/services",
  projects: "/projects",
  projectDetail: "/projects/:slug",
  process: "/process",
  journal: "/journal",
  article: "/journal/:slug",
  contact: "/contact",
  consultation: "/consultation",
  careers: "/careers",
  faq: "/faq",
  privacy: "/privacy",
  terms: "/terms",
} as const;

export const projectPath = (slug: string) => `/projects/${slug}`
export const articlePath = (slug: string) => `/journal/${slug}`

