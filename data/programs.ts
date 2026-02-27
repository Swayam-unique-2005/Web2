export interface Program {
  id: string;
  title: string;
  description: string;
  price: number;
  duration: string;
  startDate: string;
  image: string;
  instructor: string;
  level: "Beginner" | "Intermediate" | "Advanced" | "All Levels";
  features: string[];
  curriculum: { module: string; topic: string }[];
  language?: string;
  mode?: "Online" | "Offline";
  time?: string;
}

export const programs: Program[] = [
  {
    id: "p1",
    title: "Maha Shivaratri 2026",
    description: "Join us for a powerful Maha Shivaratri program. Awaken the divine within a night of transformation.",
    price: 1499,
    duration: "2 Hours",
    startDate: "15 FEB 2026",
    time: "10.30 PM - 12.30 AM (IST)",
    image: "https://images.unsplash.com/photo-1567591414240-e136309583e8?q=80&w=800&auto=format&fit=crop", // Placeholder for Shiva image
    instructor: "Azhakkiran Madhavan",
    level: "All Levels",
    language: "Tamil",
    mode: "Online",
    features: [
      "Live Guided Meditation",
      "Powerful Chanting",
      "Spiritual Discourse",
      "Energy Transmission",
    ],
    curriculum: [
      { module: "Part 1", topic: "Significance of Shivaratri" },
      { module: "Part 2", topic: "Guided Meditation Process" },
      { module: "Part 3", topic: "Chanting & Vibrations" },
      { module: "Part 4", topic: "Q&A Session" },
    ],
  },
  {
    id: "p2",
    title: "Prana Awakening Workshop",
    description: "A comprehensive workshop to understand and harness your life force energy for better health and vitality.",
    price: 2499,
    duration: "3 Days",
    startDate: "20 MAR 2026",
    time: "6.00 PM - 8.00 PM (IST)",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=800&auto=format&fit=crop",
    instructor: "Azhakkiran Madhavan",
    level: "Beginner",
    language: "Tamil",
    mode: "Online",
    features: [
      "Breathwork Techniques",
      "Energy Healing Basics",
      "Daily Practice Routine",
      "Lifetime Access to Recordings",
    ],
    curriculum: [
      { module: "Day 1", topic: "Introduction to Prana" },
      { module: "Day 2", topic: "Cleansing Techniques" },
      { module: "Day 3", topic: "Energizing Practices" },
    ],
  },
  {
    id: "p3",
    title: "Divine Connection Retreat",
    description: "An immersive offline retreat to disconnect from the chaos and reconnect with your inner divinity.",
    price: 15000,
    duration: "5 Days",
    startDate: "10 APR 2026",
    time: "Full Day",
    image: "https://images.unsplash.com/photo-1528319725582-ddc096101511?q=80&w=800&auto=format&fit=crop",
    instructor: "Azhakkiran Madhavan",
    level: "Intermediate",
    language: "Tamil",
    mode: "Offline",
    features: [
      "Nature Walks",
      "Group Meditations",
      "Satsang",
      "Personal Guidance",
    ],
    curriculum: [
      { module: "Day 1", topic: "Arrival & Orientation" },
      { module: "Day 2-4", topic: "Deep Dive Practices" },
      { module: "Day 5", topic: "Closing Ceremony" },
    ],
  },
];
