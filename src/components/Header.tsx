import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Menu, X, Search, User, ChevronDown } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { categories } from "@/data/products";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isShopHovered, setIsShopHovered] = useState(false);
  const { toggleCart, cart } = useCart();
  const location = useLocation();

  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
        isScrolled
          ? "bg-white/80 backdrop-blur-md shadow-sm border-border/40 py-3"
          : "bg-transparent py-5"
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 z-50">
          <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center shadow-lg">
            <span className="text-accent-foreground font-serif font-bold text-xl">A</span>
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-serif text-lg font-bold tracking-wide text-primary">AZHAIKKIRAN</span>
            <span className="font-sans text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase">Madhavan</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <Link
            to="/free-meditation"
            className="text-sm font-medium hover:text-accent transition-colors"
          >
            Free Meditation
          </Link>
          <Link
            to="/consultation"
            className="text-sm font-medium hover:text-accent transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[2px] after:bg-accent after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
          >
            Consultation
          </Link>
          <Link
            to="/programs"
            className="text-sm font-medium hover:text-accent transition-colors"
          >
            Programs
          </Link>
          
          <div
            className="relative group"
            onMouseEnter={() => setIsShopHovered(true)}
            onMouseLeave={() => setIsShopHovered(false)}
          >
            <Link
              to="/shop"
              className="text-sm font-medium hover:text-accent transition-colors flex items-center gap-1"
            >
              Shop <ChevronDown className="w-3 h-3" />
            </Link>
            
            {/* Mega Menu */}
            <AnimatePresence>
              {isShopHovered && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[600px] bg-white rounded-xl shadow-xl border border-border p-6 grid grid-cols-3 gap-6"
                >
                  <div className="col-span-1">
                    <h4 className="font-serif font-bold mb-3 text-lg">Categories</h4>
                    <ul className="space-y-2">
                      {categories.slice(1).map((cat) => (
                        <li key={cat}>
                          <Link
                            to={`/shop?category=${cat}`}
                            className="text-sm text-muted-foreground hover:text-primary transition-colors block py-1"
                          >
                            {cat}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="col-span-2 bg-secondary/30 rounded-lg p-4 flex flex-col justify-center items-start">
                    <span className="text-xs font-bold uppercase tracking-wider text-accent mb-2">New Arrival</span>
                    <h3 className="font-serif text-xl font-bold mb-2">Crystal Healing Set</h3>
                    <p className="text-sm text-muted-foreground mb-4">Balance your chakras with our ethically sourced crystal collection.</p>
                    <Button size="sm" asChild>
                      <Link to="/shop">Shop Now</Link>
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            to="/programs"
            className="text-sm font-medium hover:text-accent transition-colors"
          >
            Programs
          </Link>
          <Link
            to="/about"
            className="text-sm font-medium hover:text-accent transition-colors"
          >
            About
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 md:gap-4">
          <Button variant="ghost" size="icon" className="hidden md:flex">
            <Search className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" className="hidden md:flex">
            <User className="w-5 h-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="relative"
            onClick={toggleCart}
          >
            <ShoppingBag className="w-5 h-5" />
            {cartItemCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-accent text-accent-foreground text-[10px] font-bold flex items-center justify-center rounded-full">
                {cartItemCount}
              </span>
            )}
          </Button>
          
          {/* Mobile Menu Toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background border-b border-border overflow-hidden"
          >
            <nav className="flex flex-col p-4 space-y-4">
              <Link to="/" className="text-lg font-medium py-2 border-b border-border/50">Home</Link>
              <Link to="/shop" className="text-lg font-medium py-2 border-b border-border/50">Shop</Link>
              <Link to="/programs" className="text-lg font-medium py-2 border-b border-border/50">Programs</Link>
              <Link to="/about" className="text-lg font-medium py-2 border-b border-border/50">About</Link>
              <Link to="/contact" className="text-lg font-medium py-2">Contact</Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
