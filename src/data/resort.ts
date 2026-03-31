export interface Villa {
  id: string;
  name: string;
  description: string;
  image: string;
  size: string;
  guests: number;
  price: string;
  features: string[];
}

export interface Experience {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  quote: string;
  rating: number;
  stayType: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  span: "normal" | "tall" | "wide";
}

export interface Offer {
  id: string;
  title: string;
  description: string;
  discount: string;
  validUntil: string;
}

export const villas: Villa[] = [
  {
    id: "overwater-pavilion",
    name: "Overwater Pavilion",
    description:
      "Suspended above a crystalline lagoon, this pavilion offers floor-to-ceiling ocean views, a private infinity pool, and direct lagoon access from your sundeck.",
    image:
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=800&q=80",
    size: "240 m²",
    guests: 2,
    price: "From $2,800 / night",
    features: ["Private infinity pool", "Glass floor panels", "Butler service"],
  },
  {
    id: "beach-villa",
    name: "Beachfront Villa",
    description:
      "Nestled among swaying palms with uninterrupted views of the Indian Ocean. Featuring a private garden, plunge pool, and an outdoor rain shower surrounded by tropical foliage.",
    image:
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80",
    size: "320 m²",
    guests: 4,
    price: "From $3,600 / night",
    features: ["Beachfront access", "Private garden", "Outdoor rain shower"],
  },
  {
    id: "jungle-retreat",
    name: "Jungle Retreat",
    description:
      "Elevated among ancient banyan trees, this treehouse-inspired retreat blends raw timber, natural stone, and panoramic jungle canopy views with every modern luxury.",
    image:
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&q=80",
    size: "280 m²",
    guests: 3,
    price: "From $3,200 / night",
    features: ["Canopy views", "Natural stone bath", "Private yoga deck"],
  },
  {
    id: "overwater-pavilion",
    name: "Overwater Pavilion",
    description:
      "Suspended above a crystalline lagoon, this pavilion offers floor-to-ceiling ocean views, a private infinity pool, and direct lagoon access from your sundeck.",
    image:
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=800&q=80",
    size: "240 m²",
    guests: 2,
    price: "From $2,800 / night",
    features: ["Private infinity pool", "Glass floor panels", "Butler service"],
  },
  
];

export const experiences: Experience[] = [
  {
    id: "spa",
    title: "The Aurelian Spa",
    description:
      "A sanctuary of restoration. Our overwater spa pavilions offer ancient healing rituals, bespoke aromatherapy, and treatments drawn from centuries of island tradition.",
    image:
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80",
    category: "Wellness",
  },
  {
    id: "dining",
    title: "Ocean-to-Table Dining",
    description:
      "Three signature restaurants celebrate the ocean's bounty. From torchlit beachside dinners to an intimate chef's table, each meal becomes an unforgettable occasion.",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    category: "Culinary",
  },
  {
    id: "diving",
    title: "Coral Reef Expeditions",
    description:
      "Explore a private marine reserve teeming with manta rays, sea turtles, and over 200 species of coral. Our PADI-certified guides lead dawn dives and sunset snorkeling.",
    image:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80",
    category: "Adventure",
  },
  {
    id: "sunset-cruise",
    title: "Private Sunset Sailing",
    description:
      "Glide across the lagoon aboard a traditional dhoni as the sky ignites in amber and violet. Champagne, canapes, and the gentle rhythm of the Indian Ocean.",
    image:
      "https://images.unsplash.com/photo-1500514966906-fe245eea9344?w=800&q=80",
    category: "Leisure",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Isabelle Moreau",
    location: "Paris, France",
    quote:
      "Aurelian redefined what luxury means to me. The silence, the attention to detail, the way the staff remembered every preference without being asked — it was nothing short of transformative.",
    rating: 5,
    stayType: "Overwater Pavilion — 7 nights",
  },
  {
    id: "t2",
    name: "James & Victoria Harrington",
    location: "London, United Kingdom",
    quote:
      "We have stayed at the finest resorts across the globe. Aurelian stands apart. The beachfront villa felt like our own private estate. We are already planning our return.",
    rating: 5,
    stayType: "Beachfront Villa — 10 nights",
  },
  {
    id: "t3",
    name: "Kenji Takahashi",
    location: "Tokyo, Japan",
    quote:
      "The coral reef expedition was the most extraordinary underwater experience of my life. The marine biologist who guided us turned a dive into a profound connection with nature.",
    rating: 5,
    stayType: "Jungle Retreat — 5 nights",
  },
  {
    id: "t4",
    name: "Amara Osei",
    location: "Accra, Ghana",
    quote:
      "Every moment felt curated yet effortless. From the private sunset sail to the spa treatments at dawn, Aurelian understands that true luxury is the gift of presence.",
    rating: 5,
    stayType: "Overwater Pavilion — 6 nights",
  },
];

export const galleryImages: GalleryImage[] = [
  {
    id: "g1",
    src: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=800&q=80",
    alt: "Aerial view of crystal-clear lagoon and overwater villas",
    span: "wide",
  },
  {
    id: "g2",
    src: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
    alt: "Luxurious resort pool at sunset",
    span: "normal",
  },
  {
    id: "g3",
    src: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80",
    alt: "Beachfront dining setup with ocean view",
    span: "tall",
  },
  {
    id: "g4",
    src: "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&q=80",
    alt: "Tropical jungle pathway to villa",
    span: "normal",
  },
  {
    id: "g5",
    src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
    alt: "Pristine white sand beach at golden hour",
    span: "wide",
  },
  {
    id: "g6",
    src: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
    alt: "Elegant resort suite interior",
    span: "tall",
  },
  {
    id: "g7",
    src: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80",
    alt: "Luxury hotel with infinity pool overlooking the sea",
    span: "normal",
  },
  {
    id: "g8",
    src: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&q=80",
    alt: "Tropical resort cabana beside turquoise waters",
    span: "normal",
  },
];

export const specialOffer: Offer = {
  id: "summer-2026",
  title: "The Aurelian Summer Escape",
  description:
    "Book five nights or more and receive a complimentary sunset sailing excursion, daily spa credits, and a private candlelit dinner on the beach.",
  discount: "Complimentary experiences included",
  validUntil: "September 30, 2026",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Villas", href: "#villas" },
  { label: "Experiences", href: "#experiences" },
  { label: "Gallery", href: "#gallery" },
  { label: "Offers", href: "#offers" },
  { label: "Book", href: "#booking" },
];
