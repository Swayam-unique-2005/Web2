import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Star, Minus, Plus, ShoppingBag, ArrowLeft, Truck, ShieldCheck } from "lucide-react";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatCurrency, cn } from "@/lib/utils";
import ProductCard from "@/components/ProductCard";

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const { addToCart } = useCart();
  
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState(
    product?.variants ? product.variants[0] : undefined
  );

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">Product not found</h2>
        <Button asChild>
          <Link to="/shop">Back to Shop</Link>
        </Button>
      </div>
    );
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, selectedVariant, quantity);
  };

  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <Button variant="ghost" className="mb-8 pl-0 hover:pl-2 transition-all" asChild>
        <Link to="/shop">
          <ArrowLeft className="mr-2 w-4 h-4" /> Back to Shop
        </Link>
      </Button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
        {/* Image Gallery */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-4"
        >
          <div className="aspect-square bg-secondary/20 rounded-2xl overflow-hidden border border-border">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        </motion.div>

        {/* Product Info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-8"
        >
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="secondary" className="text-xs">
                {product.category}
              </Badge>
              {product.isNew && <Badge className="bg-accent text-accent-foreground">New Arrival</Badge>}
            </div>
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 leading-tight">
              {product.name}
            </h1>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1 text-yellow-500">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      "w-4 h-4",
                      i < Math.floor(product.rating) ? "fill-current" : "text-muted"
                    )}
                  />
                ))}
                <span className="text-muted-foreground ml-2 text-sm">
                  ({product.reviews} reviews)
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-baseline gap-4">
            {product.isOnSale && product.salePrice ? (
              <>
                <span className="text-3xl font-bold text-primary">
                  {formatCurrency(product.salePrice)}
                </span>
                <span className="text-xl text-muted-foreground line-through">
                  {formatCurrency(product.price)}
                </span>
              </>
            ) : (
              <span className="text-3xl font-bold text-primary">
                {formatCurrency(product.price)}
              </span>
            )}
          </div>

          <p className="text-muted-foreground text-lg leading-relaxed">
            {product.description}
          </p>

          {/* Variants */}
          {product.variants && (
            <div className="space-y-3">
              <span className="font-medium">Select Option:</span>
              <div className="flex flex-wrap gap-3">
                {product.variants.map((variant) => (
                  <button
                    key={variant}
                    onClick={() => setSelectedVariant(variant)}
                    className={cn(
                      "px-4 py-2 rounded-full border transition-all",
                      selectedVariant === variant
                        ? "border-accent bg-accent/10 text-accent font-medium"
                        : "border-input hover:border-accent/50"
                    )}
                  >
                    {variant}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Add to Cart */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-border">
            <div className="flex items-center border border-input rounded-full w-fit">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-3 hover:bg-secondary rounded-l-full transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-12 text-center font-medium">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="p-3 hover:bg-secondary rounded-r-full transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <Button size="lg" className="flex-1 rounded-full h-12 text-lg" onClick={handleAddToCart}>
              <ShoppingBag className="mr-2 w-5 h-5" /> Add to Cart
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-2 gap-4 pt-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4" />
              <span>Free shipping over ₹2999</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" />
              <span>Secure checkout</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="pt-12 border-t border-border">
          <h2 className="font-serif text-3xl font-bold mb-8">You May Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
