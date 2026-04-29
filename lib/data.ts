import { 
  Wifi, 
  Tv, 
  Car, 
  Coffee, 
  ShieldCheck, 
  Wind, 
  Waves, 
  Dumbbell 
} from "lucide-react";

export interface Property {
  id: string;
  title: string;
  location: string;
  description: string;
  pricePerNight: number;
  specs: {
    beds: number;
    baths: number;
    guests: number;
  };
  images: string[];
  amenities: { name: string; icon: any }[];
  featured?: boolean;
}

const defaultAmenities = [
  { name: "High-Speed WiFi", icon: Wifi },
  { name: "Smart TV", icon: Tv },
  { name: "Air Conditioning", icon: Wind },
  { name: "Secure Parking", icon: Car },
  { name: "Coffee Maker", icon: Coffee },
  { name: "24/7 Security", icon: ShieldCheck },
];

const luxuryAmenities = [
  ...defaultAmenities,
  { name: "Swimming Pool", icon: Waves },
  { name: "Fitness Center", icon: Dumbbell },
];

export const PROPERTIES: Property[] = [
  {
    id: "wonder-properties-kilimani",
    title: "Wonder Properties — Alina Harbour",
    location: "Kilimani, Nairobi",
    description: "Experience quiet luxury in the heart of Nairobi. This premium 2-bedroom staycation offers breathtaking views, bespoke furnishings, and an oasis of calm away from the city's hustle. Perfect for business travelers or couples seeking a serene retreat.",
    pricePerNight: 120,
    specs: { beds: 2, baths: 2, guests: 4 },
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&auto=format&fit=crop&q=80",
    ],
    amenities: luxuryAmenities,
    featured: true,
  },
  {
    id: "the-monarch-westlands",
    title: "The Monarch Suites",
    location: "Westlands, Nairobi",
    description: "A sophisticated urban escape featuring floor-to-ceiling windows, minimalist design, and unparalleled access to Nairobi's premier dining and entertainment district. Ideal for those who appreciate modern elegance.",
    pricePerNight: 150,
    specs: { beds: 3, baths: 3, guests: 6 },
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&auto=format&fit=crop&q=80",
    ],
    amenities: luxuryAmenities,
    featured: true,
  },
  {
    id: "serene-loft-lavington",
    title: "Serene Garden Loft",
    location: "Lavington, Nairobi",
    description: "Nestled in the leafy suburbs of Lavington, this secluded loft offers a private garden, earthy tones, and a peaceful environment perfect for long-term stays or a quiet weekend getaway.",
    pricePerNight: 95,
    specs: { beds: 1, baths: 1, guests: 2 },
    images: [
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=1200&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&auto=format&fit=crop&q=80",
    ],
    amenities: defaultAmenities,
  },
  {
    id: "executive-suite-kileleshwa",
    title: "Executive Penthouse",
    location: "Kileleshwa, Nairobi",
    description: "High-end penthouse living with expansive skyline views. Featuring premium fixtures, an open-concept living area, and dedicated workspaces tailored for executive travelers.",
    pricePerNight: 180,
    specs: { beds: 2, baths: 2, guests: 4 },
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1200&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&auto=format&fit=crop&q=80",
    ],
    amenities: luxuryAmenities,
    featured: true,
  }
];

export function getPropertyById(id: string): Property | undefined {
  return PROPERTIES.find(p => p.id === id);
}

export function getFeaturedProperties(): Property[] {
  return PROPERTIES.filter(p => p.featured);
}
