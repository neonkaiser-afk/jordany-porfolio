/** Single place to change contact details — nothing else hardcodes them. */
export const profile = {
  name: "Jordany Ngoko",
  initials: "JN",
  handle: "jordany.dev",
  role: "CS Student · AI + Web Developer",
  email: "jordanyngoko@gmail.com",
  github: "https://github.com/neonkaiser-afk",
  linkedin: "https://www.linkedin.com/in/ngoko-clinton-907662386",
} as const;

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
] as const;
