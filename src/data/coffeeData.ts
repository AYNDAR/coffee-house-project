// src/data/coffeeData.ts
import type { Coffee, Testimonial, BlogPost } from "../types/coffeeTypes";

export const coffeeData: Coffee[] = [
  {
    id: "1",
    name: "Espresso Blend",
    description:
      "Bold, rich, and packed with flavor. Perfect for those who crave an intense coffee experience.",
    price: 15.99,
    image: "/public/coffee1.webp",
    category: "espresso",
    bestFor: ["Espresso", "Cappuccino", "Latte"],
    details: ["100% Arabica Beans", "Roasted in small batches for freshness"],
    sizes: ["12 oz", "1 lb", "5 lb"],
    isBestSeller: true,
  },
  {
    id: "2",
    name: "House Blend",
    description:
      "A smooth and balanced blend ideal for everyday enjoyment. Light, medium roast with notes of caramel and chocolate.",
    price: 12.99,
    image: "/public/blendcoffee.jpg",
    category: "house",
    bestFor: ["Drip Coffee", "French Press", "Pour Over"],
    details: ["100% Arabica Beans", "Medium Roast"],
    sizes: ["12 oz", "1 lb", "5 lb"],
    isBestSeller: true,
  },
  {
    id: "3",
    name: "Cold Brew Concentrate",
    description:
      "Refreshing, smooth, and ready-to-drink. Our cold brew concentrate is perfect for hot days or a quick pick-me-up.",
    price: 18.99,
    image: "/public/coffee6.webp",
    category: "cold brew",
    bestFor: ["Cold Brew", "Iced Coffee", "Coffee Cocktails"],
    details: ["Ready to drink", "Makes 4 servings"],
    sizes: ["16 oz"],
    isBestSeller: true,
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    quote:
      "The House Blend is my go-to every morning! Smooth, never bitter. It's the perfect way to start my day.",
    author: "Emily R.",
  },
  {
    id: "2",
    quote:
      "I love the espresso blend! It's bold but not overpowering, and it makes the best lattes.",
    author: "James T.",
  },
  {
    id: "3",
    quote:
      "The subscription service is a game-changer! Fresh coffee delivered right to my door.",
    author: "Sarah M.",
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "Coffee Land",
    description:
      "Coffee Land blog explores coffee culture, brewing tips, and reviews for passionate coffee enthusiasts.",
    image: "/images/blog-coffee-land.jpg",
    slug: "coffee-land",
  },
  {
    id: "2",
    title: "Coffee beans",
    description:
      "Coffee Beans blog offers expert insights, brewing tips, and reviews for coffee lovers & artisans.",
    image: "/images/blog-coffee-beans.jpg",
    slug: "coffee-beans",
  },
  {
    id: "3",
    title: "Coffee Tips",
    description:
      "Coffee Tips blog shares expert advice, brewing techniques, and flavor exploration for coffee enthusiasts.",
    image: "/images/blog-coffee-tips.jpg",
    slug: "coffee-tips",
  },
];
