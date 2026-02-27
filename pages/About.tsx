import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto text-center space-y-8"
      >
        <span className="text-accent font-medium uppercase tracking-wider text-sm">Our Story</span>
        <h1 className="font-serif text-5xl md:text-6xl font-bold leading-tight">
          Weaving Spirituality into Modern Life
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          AmSouls was born from a desire to bridge the gap between ancient wisdom and contemporary living. We believe that spirituality isn't just a practice—it's a lifestyle.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="aspect-[4/5] rounded-2xl overflow-hidden"
        >
          <img
            src="https://images.unsplash.com/photo-1528319725582-ddc096101511?q=80&w=800&auto=format&fit=crop"
            alt="Meditation"
            className="w-full h-full object-cover"
          />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-6"
        >
          <h2 className="font-serif text-3xl font-bold">Our Mission</h2>
          <p className="text-muted-foreground leading-relaxed">
            Our mission is to provide high-quality, ethically sourced tools and transformative educational programs that empower individuals to explore their inner worlds.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            We work directly with artisans and master teachers from around the globe to bring you authentic products and teachings. Every crystal, every incense stick, and every course is curated with intention and love.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
