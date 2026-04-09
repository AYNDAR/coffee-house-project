// src/types/coffeeTypes.ts
export interface Coffee {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: "espresso" | "house" | "cold brew" | "specialty";
  bestFor?: string[];
  details?: string[];
  sizes?: string[];
  isBestSeller?: boolean;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  rating?: number;
}

export interface BlogPost {
  id: string;
  title: string;
  description: string;
  image: string;
  slug: string;
}
