const SITE = 'https://hira.localtechstudio.com'

export const links = {
  site: SITE,
  /** Pages d'inscription et de connexion de ce projet (routage par #). */
  register: '#/inscription',
  login: '#/connexion',
  /** Pages du portail en ligne. */
  portalRegister: `${SITE}/register`,
  portalLogin: `${SITE}/portal/login`,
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
