export const SITE = {
  brand: "Aureate Estates",
  brandMark: "Aureate",
  brandTail: "Estates",
  phone: "+1 (415) 555-0198",
  phoneHref: "tel:+14155550198",
  email: "hello@aureateestates.com",
  emailHref: "mailto:hello@aureateestates.com",
  address: "27 Marina Boulevard, San Francisco, CA 94123",
  socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "Pinterest", href: "https://pinterest.com" },
  ],
} as const;

export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Villas", href: "/villas" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
] as const;
