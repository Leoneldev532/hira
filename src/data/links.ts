const SITE = 'https://hira.localtechstudio.com'

export const links = {
  site: SITE,
  register: `${SITE}/register`,
  login: `${SITE}/portal/login`,
  docs: `${SITE}/docs`,
  docsEn: `${SITE}/en/docs`,
  quickstart: `${SITE}/docs/quickstart`,
  billing: `${SITE}/docs/billing`,
  errors: `${SITE}/docs/errors`,
  mcp: `${SITE}/docs/mcp`,
  openapi: `${SITE}/openapi.json`,
  relay: `${SITE}/relay`,
  terms: `${SITE}/legal/terms`,
  privacy: `${SITE}/legal/privacy`,
  contact: 'mailto:contact@hira.localtechstudio.com',
} as const
