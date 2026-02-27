import React from "react";
import { motion } from "framer-motion";
import ProgramCard from "@/components/ProgramCard";
import { programs } from "@/data/programs";

export default function Programs() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <span className="text-accent font-medium uppercase tracking-wider text-sm">Transformative Learning</span>
        <h1 className="font-serif text-4xl md:text-6xl font-bold">Spiritual Programs</h1>
        <p className="text-muted-foreground text-lg leading-relaxed">
          Embark on a journey of self-discovery with our expert-led courses. Whether you're a beginner or an advanced practitioner, we have a path for you.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {programs.map((program, index) => (
          <motion.div
            key={program.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <ProgramCard program={program} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
