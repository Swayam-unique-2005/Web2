import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatCurrency } from "@/lib/utils";
import { ArrowLeft, CheckCircle } from "lucide-react";

export default function Checkout() {
  const { cart, cartTotal, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    zip: "",
    cardName: "",
    cardNumber: "",
    expiry: "",
    cvc: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Simulate payment processing
      setTimeout(() => {
        clearCart();
        setStep(4);
      }, 1500);
    }
  };

  if (step === 4) {
    return (
      <div className="container mx-auto px-4 py-20 text-center max-w-lg">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10" />
        </div>
        <h2 className="font-serif text-3xl font-bold mb-4">Order Confirmed!</h2>
        <p className="text-muted-foreground mb-8">
          Thank you for your purchase. A confirmation email has been sent to {formData.email}.
        </p>
        <Button asChild>
          <Link to="/">Continue Shopping</Link>
        </Button>
      </div>
    );
  }

  if (cart.length === 0 && step !== 4) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
        <Button asChild>
          <Link to="/shop">Start Shopping</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Checkout Form */}
        <div>
          <div className="flex items-center gap-2 mb-8">
            <Link to="/shop" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-1 text-sm">
              <ArrowLeft className="w-4 h-4" /> Back to Shop
            </Link>
          </div>

          <div className="space-y-8">
            <div className="flex items-center gap-4 text-sm font-medium text-muted-foreground">
              <span className={step >= 1 ? "text-primary" : ""}>1. Information</span>
              <span className="w-8 h-[1px] bg-border" />
              <span className={step >= 2 ? "text-primary" : ""}>2. Shipping</span>
              <span className="w-8 h-[1px] bg-border" />
              <span className={step >= 3 ? "text-primary" : ""}>3. Payment</span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {step === 1 && (
                <div className="space-y-4">
                  <h2 className="font-serif text-2xl font-bold">Contact Information</h2>
                  <Input
                    name="email"
                    placeholder="Email address"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      name="firstName"
                      placeholder="First name"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                    />
                    <Input
                      name="lastName"
                      placeholder="Last name"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <Input
                    name="address"
                    placeholder="Address"
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      name="city"
                      placeholder="City"
                      value={formData.city}
                      onChange={handleInputChange}
                      required
                    />
                    <Input
                      name="zip"
                      placeholder="ZIP Code"
                      value={formData.zip}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <h2 className="font-serif text-2xl font-bold">Shipping Method</h2>
                  <div className="border border-accent bg-accent/5 rounded-lg p-4 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded-full bg-accent" />
                      <span className="font-medium">Standard Shipping</span>
                    </div>
                    <span className="font-bold">Free</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Estimated delivery: 3-5 business days.
                  </p>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <h2 className="font-serif text-2xl font-bold">Payment Details</h2>
                  <Input
                    name="cardName"
                    placeholder="Name on card"
                    value={formData.cardName}
                    onChange={handleInputChange}
                    required
                  />
                  <Input
                    name="cardNumber"
                    placeholder="Card number"
                    value={formData.cardNumber}
                    onChange={handleInputChange}
                    required
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      name="expiry"
                      placeholder="MM/YY"
                      value={formData.expiry}
                      onChange={handleInputChange}
                      required
                    />
                    <Input
                      name="cvc"
                      placeholder="CVC"
                      value={formData.cvc}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>
              )}

              <Button type="submit" size="lg" className="w-full h-12 text-lg">
                {step === 3 ? "Pay Now" : "Continue"}
              </Button>
            </form>
          </div>
        </div>

        {/* Order Summary */}
        <div className="bg-secondary/20 p-8 rounded-2xl h-fit sticky top-24">
          <h3 className="font-serif text-xl font-bold mb-6">Order Summary</h3>
          <div className="space-y-4 mb-6">
            {cart.map((item) => (
              <div key={`${item.id}-${item.selectedVariant}`} className="flex justify-between items-start gap-4">
                <div className="relative w-16 h-16 bg-white rounded-md overflow-hidden flex-shrink-0 border border-border">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  <span className="absolute -top-2 -right-2 w-5 h-5 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center font-bold">
                    {item.quantity}
                  </span>
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-sm line-clamp-2">{item.name}</h4>
                  {item.selectedVariant && (
                    <p className="text-xs text-muted-foreground">{item.selectedVariant}</p>
                  )}
                </div>
                <span className="font-medium text-sm">
                  {formatCurrency((item.isOnSale && item.salePrice ? item.salePrice : item.price) * item.quantity)}
                </span>
              </div>
            ))}
          </div>
          
          <div className="border-t border-border pt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span>{formatCurrency(cartTotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Shipping</span>
              <span>Free</span>
            </div>
            <div className="flex justify-between font-bold text-lg pt-2 border-t border-border mt-2">
              <span>Total</span>
              <span>{formatCurrency(cartTotal)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
