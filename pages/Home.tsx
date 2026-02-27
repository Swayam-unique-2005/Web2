import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Star, Heart, Zap, ShieldCheck, Truck, RefreshCcw } from "lucide-react";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import ProgramCard from "@/components/ProgramCard";
import Testimonials from "@/components/Testimonials";
import Newsletter from "@/components/Newsletter";
import { products } from "@/data/products";
import { programs } from "@/data/programs";
import { Button } from "@/components/ui/button";

export default function Home() {
  const featuredProducts = products.filter((p) => p.isBestSeller || p.isNew).slice(0, 4);
  const featuredPrograms = programs.slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen">
      <Hero />

      {/* Featured Products */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex justify-between items-end mb-12">
            <div className="space-y-2">
              <span className="text-accent font-medium uppercase tracking-wider text-sm">Curated For You</span>
              <h2 className="font-serif text-4xl md:text-5xl font-bold">Sacred Tools</h2>
            </div>
            <Button variant="ghost" className="hidden md:flex group" asChild>
              <Link to="/shop">
                View All <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-12 text-center md:hidden">
            <Button variant="outline" className="w-full" asChild>
              <Link to="/shop">View All Products</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Programs Highlight */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8">
            <div className="space-y-4 max-w-2xl">
              <span className="text-accent font-medium uppercase tracking-wider text-sm">Transform Your Life</span>
              <h2 className="font-serif text-4xl md:text-5xl font-bold">Spiritual Programs</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Join our expert-led courses and workshops designed to deepen your practice and expand your consciousness.
              </p>
            </div>
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90" asChild>
              <Link to="/programs">Explore All Programs</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPrograms.map((program) => (
              <ProgramCard key={program.id} program={program} />
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-16 bg-background border-y border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center gap-4 p-6 hover:bg-secondary/20 rounded-xl transition-colors">
              <div className="w-16 h-16 bg-secondary/50 rounded-full flex items-center justify-center text-accent">
                <Truck className="w-8 h-8" />
              </div>
              <h3 className="font-serif font-bold text-xl">Free Shipping</h3>
              <p className="text-muted-foreground text-sm">On all orders over ₹2999</p>
            </div>
            <div className="flex flex-col items-center gap-4 p-6 hover:bg-secondary/20 rounded-xl transition-colors">
              <div className="w-16 h-16 bg-secondary/50 rounded-full flex items-center justify-center text-accent">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="font-serif font-bold text-xl">Secure Payment</h3>
              <p className="text-muted-foreground text-sm">100% secure checkout process</p>
            </div>
            <div className="flex flex-col items-center gap-4 p-6 hover:bg-secondary/20 rounded-xl transition-colors">
              <div className="w-16 h-16 bg-secondary/50 rounded-full flex items-center justify-center text-accent">
                <RefreshCcw className="w-8 h-8" />
              </div>
              <h3 className="font-serif font-bold text-xl">Easy Returns</h3>
              <p className="text-muted-foreground text-sm">30-day money back guarantee</p>
            </div>
          </div>
        </div>
      </section>

      <Testimonials />
      <Newsletter />
    </div>
  );
}
