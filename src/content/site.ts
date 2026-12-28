/** Brand, navigation and contact details. All public copy lives in src/content. */
export const site = {
  name: "Kreeda",
  tagline: "Cricket lives here",
  url: "https://www.kreeda.live",
  /** Placeholder: replace with the real inbox before launch. Enquiries are sent here. */
  contactEmail: "hello@kreeda.live",
} as const;

export const nav = [
  { label: "Play", href: "/play/" },
  { label: "Enterprise", href: "/enterprise/" },
  { label: "Intelligence", href: "/intelligence/" },
  { label: "ICL T10", href: "/icl-t10/" },
  { label: "Pricing", href: "/pricing/" },
] as const;

export const cta = {
  start: { label: "Start playing free", href: "/contact/?topic=play" },
  demo: { label: "Request a demo", href: "/contact/?topic=enterprise" },
} as const;
