export interface Review {
  stars: number;
  text: string;
  name: string;
  role: string;
  avatar: string;
}

export const REVIEWS: Review[] = [
  {
    stars: 5,
    text: "An absolutely magical dining experience. The wagyu steak was the best I've ever had — melt-in-your-mouth perfection. The ambiance was intimate yet vibrant.",
    name: "Sarah Mitchell",
    role: "Food Critic, Gourmet Weekly",
    avatar: "/images/avatar-1.jpg",
  },
  {
    stars: 5,
    text: "Flavour Haven is our family's go-to for celebrations. The staff treats you like royalty and every dish is a masterpiece. The chocolate fondant is a must-try!",
    name: "David Chen",
    role: "Regular Guest",
    avatar: "/images/avatar-2.jpg",
  },
  {
    stars: 5,
    text: "From the moment you walk in, you know you're somewhere special. The sommelier paired the perfect wine with each course. Truly world-class.",
    name: "Elena Rodriguez",
    role: "Wine Enthusiast",
    avatar: "/images/avatar-3.jpg",
  },
];

export const STATS = [
  { number: "25+", label: "Years Serving" },
  { number: "50K+", label: "Happy Guests" },
  { number: "120+", label: "Menu Items" },
  { number: "15", label: "Awards Won" },
] as const;
