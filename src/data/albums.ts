export interface Photo {
  id: string;
  url: string;
  caption: string;
  width?: number;
  height?: number;
}

export interface Album {
  id: string;
  title: string;
  cover: string;
  date: string;
  location: string;
  description: string;
  photos: Photo[];
}

export const albums: Album[] = [
  {
    id: "swiss-alps-2023",
    title: "Swiss Alps",
    cover: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=800",
    date: "Oct 2023",
    location: "Switzerland",
    description: "A week of hiking through the Bernese Oberland.",
    photos: [
      { id: "1", url: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=1200", caption: "Morning mist" },
      { id: "2", url: "https://images.unsplash.com/photo-1506905925340-98fddcef2494?auto=format&fit=crop&q=80&w=1200", caption: "Mountain peak" },
      { id: "3", url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1200", caption: "Valley view" },
    ]
  },
  {
    id: "norway-winter",
    title: "Arctic Norway",
    cover: "https://images.unsplash.com/photo-1506905925340-98fddcef2494?auto=format&fit=crop&q=80&w=800",
    date: "Dec 2023",
    location: "Norway",
    description: "Chasing the northern lights in Tromsø.",
    photos: [
      { id: "4", url: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&q=80&w=1200", caption: "Aurora Borealis" },
      { id: "5", url: "https://images.unsplash.com/photo-1516939884455-1445c8652f83?auto=format&fit=crop&q=80&w=1200", caption: "Snowy cabin" },
    ]
  },
  {
    id: "patagonia-trek",
    title: "Patagonia",
    cover: "https://images.unsplash.com/photo-1454441871374-ee210269c003?auto=format&fit=crop&q=80&w=800",
    date: "Jan 2024",
    location: "Argentina",
    description: "The rugged peaks of Fitz Roy.",
    photos: [
      { id: "6", url: "https://images.unsplash.com/photo-1454441871374-ee210269c003?auto=format&fit=crop&q=80&w=1200", caption: "Fitz Roy" },
      { id: "7", url: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&q=80&w=1200", caption: "Forest trail" },
    ]
  }
];
