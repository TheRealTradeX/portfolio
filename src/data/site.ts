/**
 * Central site configuration. Every external link, contact detail, and
 * metadata string lives here.
 *
 * NEXT_PUBLIC_SITE_URL can override the URL at deploy time. The fallback is
 * the canonical production domain.
 */
export const siteConfig = {
  name: "Jefrey Peralta",
  role: "Software Engineer",
  tagline: "Financial systems and quantitative research",
  company: "Velocity Labs",
  description:
    "Software engineer and founder of Velocity Labs. I build financial systems and quantitative research infrastructure in Python and TypeScript.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.jefreyperalta.dev",
  location: "New Jersey",
  email: "peraltajefrey@gmail.com",
  links: {
    github: "https://github.com/TheRealTradeX",
    linkedin: "https://www.linkedin.com/in/jefrey-peralta-203719139/",
    velocity: "https://velocityfunds.io",
    resume: "/resume.pdf",
  },
} as const;

export type SiteConfig = typeof siteConfig;
