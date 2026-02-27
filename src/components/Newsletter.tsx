import React from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Newsletter() {
  return (
    <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-accent rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-0 w-64 h-64 bg-secondary rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-2xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold">Join Our Soul Circle</h2>
          <p className="text-primary-foreground/80 text-lg leading-relaxed">
            Subscribe to receive mindful insights, exclusive offers on new arrivals, and early access to our transformative programs.
          </p>

          <form className="flex flex-col sm:flex-row gap-4 pt-4" onSubmit={(e) => e.preventDefault()}>
            <Input
              type="email"
              placeholder="Your email address"
              className="bg-white/10 border-white/20 text-white placeholder:text-white/50 h-12 rounded-full px-6 focus:ring-accent focus:border-accent"
            />
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-white h-12 rounded-full px-8">
              Subscribe <Send className="ml-2 w-4 h-4" />
            </Button>
          </form>
          
          <p className="text-xs text-primary-foreground/50 pt-4">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
