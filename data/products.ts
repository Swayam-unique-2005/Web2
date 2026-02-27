export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  rating: number;
  reviews: number;
  isNew?: boolean;
  isBestSeller?: boolean;
  isOnSale?: boolean;
  salePrice?: number;
  variants?: string[];
}

export const products: Product[] = [
  {
    id: "1",
    name: "Crystal Healing Set",
    description: "A curated collection of ethically sourced crystals for balancing your chakras and enhancing your meditation practice. Includes Amethyst, Rose Quartz, and Clear Quartz.",
    price: 2499,
    category: "Crystals",
    image: "https://images.unsplash.com/photo-1596464716127-f2a82984de30?q=80&w=800&auto=format&fit=crop",
    rating: 4.8,
    reviews: 124,
    isBestSeller: true,
    variants: ["Standard", "Premium Box"],
  },
  {
    id: "2",
    name: "Sacred Sage Bundle",
    description: "Premium white sage bundles for cleansing your space and aura. Hand-harvested and sustainably sourced.",
    price: 899,
    category: "Incense & Sage",
    image: "https://images.unsplash.com/photo-1602153508753-4ace888c10a0?q=80&w=800&auto=format&fit=crop",
    rating: 4.9,
    reviews: 89,
    isNew: true,
  },
  {
    id: "3",
    name: "Tibetan Singing Bowl",
    description: "Hand-hammered singing bowl from Nepal. Produces a deep, resonant tone perfect for meditation and sound healing.",
    price: 4999,
    category: "Sound Healing",
    image: "https://images.unsplash.com/photo-1593118247619-e2d6f056869e?q=80&w=800&auto=format&fit=crop",
    rating: 5.0,
    reviews: 45,
    isOnSale: true,
    salePrice: 3999,
  },
  {
    id: "4",
    name: "Chakra Balancing Oil",
    description: "Essential oil blend formulated to align your energy centers. Features notes of lavender, sandalwood, and frankincense.",
    price: 1299,
    category: "Aromatherapy",
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?q=80&w=800&auto=format&fit=crop",
    rating: 4.7,
    reviews: 210,
  },
  {
    id: "5",
    name: "Meditation Cushion",
    description: "Ergonomic zafu cushion filled with organic buckwheat hulls. Provides optimal support for long meditation sessions.",
    price: 3499,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?q=80&w=800&auto=format&fit=crop",
    rating: 4.6,
    reviews: 156,
    variants: ["Sand", "Charcoal", "Sage"],
  },
  {
    id: "6",
    name: "Tarot Deck - Starlight Edition",
    description: "Beautifully illustrated tarot deck with gold foil details. Includes a comprehensive guidebook for beginners and advanced readers.",
    price: 1899,
    category: "Divination",
    image: "https://images.unsplash.com/photo-1630344452077-20696b904538?q=80&w=800&auto=format&fit=crop",
    rating: 4.9,
    reviews: 302,
    isBestSeller: true,
  },
];

export const categories = [
  "All",
  "Crystals",
  "Incense & Sage",
  "Sound Healing",
  "Aromatherapy",
  "Accessories",
  "Divination",
];
