export const MENU_CATEGORIES = [
  "All",
  "Starters",
  "Mains",
  "Desserts",
  "Drinks",
] as const;

export type MenuCategory = (typeof MENU_CATEGORIES)[number];

export interface MenuItem {
  name: string;
  desc: string;
  price: string;
  img: string;
  tags: string[];
  category: Exclude<MenuCategory, "All">;
}

export const MENU_ITEMS: MenuItem[] = [
  {
    name: "Truffle Mushroom Soup",
    desc: "Wild mushroom blend with black truffle oil and crusty bread",
    price: "$16",
    img: "/images/menu-1.jpg",
    tags: ["Vegetarian"],
    category: "Starters",
  },
  {
    name: "Tuna Tartare",
    desc: "Fresh yellowfin tuna with avocado, sesame, and wasabi aioli",
    price: "$22",
    img: "/images/menu-2.jpg",
    tags: ["Gluten-free"],
    category: "Starters",
  },
  {
    name: "Filet Mignon",
    desc: "8oz center-cut tenderloin with béarnaise and roasted garlic",
    price: "$58",
    img: "/images/menu-3.jpg",
    tags: ["Signature"],
    category: "Mains",
  },
  {
    name: "Duck Confit",
    desc: "Slow-cooked leg with cherry gastrique and pomme purée",
    price: "$44",
    img: "/images/menu-4.jpg",
    tags: [],
    category: "Mains",
  },
  {
    name: "Grilled Octopus",
    desc: "Charred octopus with chimichurri, fingerling potatoes, and olives",
    price: "$28",
    img: "/images/menu-7.jpg",
    tags: ["Gluten-free"],
    category: "Mains",
  },
  {
    name: "Crème Brûlée",
    desc: "Classic vanilla custard with caramelized sugar and fresh berries",
    price: "$14",
    img: "/images/menu-5.jpg",
    tags: ["Popular"],
    category: "Desserts",
  },
  {
    name: "Chocolate Fondant",
    desc: "Warm dark chocolate cake with molten center and vanilla gelato",
    price: "$16",
    img: "/images/menu-6.jpg",
    tags: [],
    category: "Desserts",
  },
  {
    name: "Aged Old Fashioned",
    desc: "Barrel-aged bourbon, Angostura bitters, Luxardo cherry",
    price: "$18",
    img: "/images/menu-8.jpg",
    tags: ["Craft"],
    category: "Drinks",
  },
];
