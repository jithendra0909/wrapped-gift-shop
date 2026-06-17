export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  iconKey: string;     // maps to a lucide-react icon or custom SVG component
  heroImage: string;
}

export const categories: Category[] = [
  {
    id: "cat_1",
    slug: "personalized-gifts",
    name: "Personalized Gifts",
    description: "Make it theirs with custom names, photos, and messages.",
    iconKey: "PenTool",
    heroImage: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "cat_2",
    slug: "hampers-combos",
    name: "Hampers & Combos",
    description: "Curated boxes of joy for every special occasion.",
    iconKey: "Package",
    heroImage: "https://images.unsplash.com/photo-1576088223403-12ce3f73af73?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "cat_3",
    slug: "home-decor",
    name: "Home & Decor",
    description: "Beautiful pieces to make their house feel like home.",
    iconKey: "Home",
    heroImage: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "cat_4",
    slug: "jewelry-accessories",
    name: "Jewelry & Accessories",
    description: "Timeless pieces for the ones who shine brightest.",
    iconKey: "Gem",
    heroImage: "https://images.unsplash.com/photo-1515562141207-7a8efaf06e98?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "cat_5",
    slug: "stationery-desk",
    name: "Stationery & Desk",
    description: "Elegant essentials for the dreamers and doers.",
    iconKey: "BookOpen",
    heroImage: "https://images.unsplash.com/photo-1516568288599-56bfb0d3e580?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "cat_6",
    slug: "festive-seasonal",
    name: "Festive & Seasonal",
    description: "Celebrate the season with our limited edition gifts.",
    iconKey: "Calendar",
    heroImage: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?auto=format&fit=crop&q=80&w=800",
  }
];
