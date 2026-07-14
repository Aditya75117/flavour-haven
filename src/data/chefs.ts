export interface Chef {
  name: string;
  role: string;
  desc: string;
  img: string;
  instagram: string;
  twitter: string;
}

export const CHEFS: Chef[] = [
  {
    name: "Marco Bellini",
    role: "Head Chef",
    desc: "With 20 years of Michelin-star experience, Marco brings Italian soul to every plate.",
    img: "/images/chef-1.jpg",
    instagram: "https://www.instagram.com/flavourhaven",
    twitter: "https://x.com/flavourhaven",
  },
  {
    name: "Aiko Tanaka",
    role: "Pastry Chef",
    desc: "Aiko's desserts are edible art — blending French technique with Japanese precision.",
    img: "/images/chef-2.jpg",
    instagram: "https://www.instagram.com/flavourhaven",
    twitter: "https://x.com/flavourhaven",
  },
  {
    name: "Carlos Rivera",
    role: "Sous Chef",
    desc: "Carlos infuses bold Latin flavors into modern dishes with flair and creativity.",
    img: "/images/chef-3.jpg",
    instagram: "https://www.instagram.com/flavourhaven",
    twitter: "https://x.com/flavourhaven",
  },
];
