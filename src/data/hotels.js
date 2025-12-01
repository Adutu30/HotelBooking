export const hotels = [
  {
    id: 1,
    name: "Grand Hotel Bucharest",
    location: "București",
    rating: 4.8,
    price: 450,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=600&fit=crop"
    ],
    amenities: ["WiFi gratuit", "Piscină", "Spa", "Restaurant", "Parcare"],
    description: "Un hotel de lux în centrul Bucureștiului, cu servicii de înaltă calitate și facilități moderne.",
    rooms: 120,
    category: "luxury"
  },
  {
    id: 2,
    name: "Seaside Resort Constanța",
    location: "Constanța",
    rating: 4.5,
    price: 320,
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop"
    ],
    amenities: ["Plajă privată", "WiFi gratuit", "Restaurant", "Bar", "Activități acvatice"],
    description: "Resort de lux pe malul Mării Negre cu plajă privată și facilități complete.",
    rooms: 85,
    category: "resort"
  },
  {
    id: 3,
    name: "Mountain Lodge Brașov",
    location: "Brașov",
    rating: 4.3,
    price: 280,
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800&h=600&fit=crop"
    ],
    amenities: ["WiFi gratuit", "Restaurant", "Spa", "Sală fitness", "Vedere la munte"],
    description: "Lodge confortabil în inima Carpaților, perfect pentru iubitorii naturii.",
    rooms: 45,
    category: "mountain"
  },
  {
    id: 4,
    name: "City Center Hotel Cluj",
    location: "Cluj-Napoca",
    rating: 4.2,
    price: 220,
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&h=600&fit=crop"
    ],
    amenities: ["WiFi gratuit", "Restaurant", "Bar", "Centru de afaceri", "Parcare"],
    description: "Hotel modern în centrul Clujului, ideal pentru călătorii de afaceri și turism.",
    rooms: 75,
    category: "business"
  },
  {
    id: 5,
    name: "Boutique Hotel Sibiu",
    location: "Sibiu",
    rating: 4.6,
    price: 350,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop"
    ],
    amenities: ["WiFi gratuit", "Restaurant", "Spa", "Terasă", "Design unic"],
    description: "Hotel boutique cu design elegant în centrul istoric al Sibiului.",
    rooms: 30,
    category: "boutique"
  },
  {
    id: 6,
    name: "Wellness Resort Băile Felix",
    location: "Băile Felix",
    rating: 4.4,
    price: 380,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop"
    ],
    amenities: ["Spa termal", "WiFi gratuit", "Restaurant", "Piscină", "Tratamente"],
    description: "Resort wellness cu ape termale și tratamente de relaxare.",
    rooms: 95,
    category: "wellness"
  }
];

export const destinations = [
  "București",
  "Constanța", 
  "Brașov",
  "Cluj-Napoca",
  "Sibiu",
  "Băile Felix",
  "Timișoara",
  "Iași"
];

export const categories = [
  { value: "all", label: "Toate" },
  { value: "luxury", label: "Lux" },
  { value: "resort", label: "Resort" },
  { value: "mountain", label: "Munte" },
  { value: "business", label: "Business" },
  { value: "boutique", label: "Boutique" },
  { value: "wellness", label: "Wellness" }
];
