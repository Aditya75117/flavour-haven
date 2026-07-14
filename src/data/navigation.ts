export const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Specials", href: "#specials" },
  { label: "Menu", href: "#menu" },
  { label: "Chefs", href: "#chefs" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#reservation" },
] as const;

export const FOOTER_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "About Us", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Specials", href: "#specials" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reservations", href: "#reservation" },
] as const;

/** Section ids observed for active nav highlighting */
export const SECTION_IDS = [
  "hero",
  "about",
  "specials",
  "menu",
  "chefs",
  "gallery",
  "reservation",
] as const;
