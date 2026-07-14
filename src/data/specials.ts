export interface Special {
  featured?: boolean;
  badge?: string;
  category: string;
  title: string;
  desc: string;
  price: string;
  img: string;
  alt: string;
}

export const SPECIALS: Special[] = [
  {
    featured: true,
    badge: "Chef's Pick",
    category: "Signature",
    title: "Flame-Grilled Wagyu Steak",
    desc: "Premium A5 wagyu seared to perfection, served with truffle mash, seasonal vegetables, and our house red wine reduction.",
    price: "$68",
    img: "/images/special-1.jpg",
    alt: "Flame grilled wagyu steak with truffle mash",
  },
  {
    category: "Seafood",
    title: "Pan-Seared Salmon",
    desc: "Atlantic salmon with lemon butter, capers, and roasted asparagus.",
    price: "$42",
    img: "/images/special-2.jpg",
    alt: "Pan seared salmon with lemon butter",
  },
  {
    badge: "New",
    category: "Pasta",
    title: "Lobster Linguine",
    desc: "Fresh lobster tossed in saffron cream sauce with handmade pasta.",
    price: "$52",
    img: "/images/special-3.jpg",
    alt: "Lobster linguine in saffron cream",
  },
  {
    category: "Appetizer",
    title: "Burrata & Heirloom Tomato",
    desc: "Creamy burrata with vine-ripened tomatoes, basil oil, and aged balsamic.",
    price: "$24",
    img: "/images/special-4.jpg",
    alt: "Burrata and heirloom tomato salad",
  },
];
