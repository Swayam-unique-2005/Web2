import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ShoppingBag, Star } from "lucide-react";
import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
}

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="group relative bg-card rounded-xl overflow-hidden border border-border hover:shadow-lg transition-shadow duration-300"
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-secondary/20">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </Link>
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isNew && <Badge variant="secondary">New</Badge>}
          {product.isBestSeller && <Badge className="bg-accent text-accent-foreground">Best Seller</Badge>}
          {product.isOnSale && <Badge variant="destructive">Sale</Badge>}
        </div>

        {/* Quick Add Button */}
        <div className="absolute bottom-4 right-4 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <Button
            size="icon"
            className="rounded-full shadow-md"
            onClick={(e) => {
              e.preventDefault();
              addToCart(product, undefined, 1);
            }}
          >
            <ShoppingBag className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-2">
        <div className="flex justify-between items-start">
          <Link to={`/product/${product.id}`} className="block">
            <h3 className="font-serif font-bold text-lg leading-tight group-hover:text-accent transition-colors">
              {product.name}
            </h3>
          </Link>
          <div className="flex items-center gap-1 text-yellow-500 text-xs font-medium">
            <Star className="w-3 h-3 fill-current" />
            <span>{product.rating}</span>
          </div>
        </div>
        
        <p className="text-sm text-muted-foreground line-clamp-2">
          {product.description}
        </p>
        
        <div className="flex items-center gap-2 pt-2">
          {product.isOnSale && product.salePrice ? (
            <>
              <span className="font-bold text-lg">{formatCurrency(product.salePrice)}</span>
              <span className="text-sm text-muted-foreground line-through">
                {formatCurrency(product.price)}
              </span>
            </>
          ) : (
            <span className="font-bold text-lg">{formatCurrency(product.price)}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
