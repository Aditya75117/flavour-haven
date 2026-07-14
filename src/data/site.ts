export const SITE = {
  name: "Flavour Haven",
  tagline: "Fine Dining Restaurant",
  description:
    "Experience exquisite cuisine crafted with passion. Flavour Haven offers a warm ambiance, seasonal menus, and unforgettable dining moments.",
  url: "https://flavourhaven.com",
  email: "reservations@flavourhaven.com",
  phone: "+1 (212) 555-0198",
  phoneHref: "tel:+12125550198",
  address: "42 Gourmet Avenue, Manhattan, NY 10012",
  hours: {
    weekday: "Mon – Fri: 11 AM – 11 PM",
    weekend: "Sat – Sun: 10 AM – 12 AM",
  },
  social: {
    facebook: "https://www.facebook.com/flavourhaven",
    instagram: "https://www.instagram.com/flavourhaven",
    twitter: "https://x.com/flavourhaven",
    youtube: "https://www.youtube.com/@flavourhaven",
  },
} as const;

export const FOOTER_HOURS = [
  { day: "Monday – Friday", time: "11 AM – 11 PM" },
  { day: "Saturday", time: "10 AM – 12 AM" },
  { day: "Sunday", time: "10 AM – 10 PM" },
] as const;
