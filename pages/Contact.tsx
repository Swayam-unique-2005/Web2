import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Contact() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-20">
      <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
        <h1 className="font-serif text-4xl md:text-5xl font-bold">Get in Touch</h1>
        <p className="text-muted-foreground text-lg">
          Have a question about our products or programs? We'd love to hear from you.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
        <div className="space-y-8">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-secondary/30 rounded-full flex items-center justify-center text-accent flex-shrink-0">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-lg mb-1">Email Us</h3>
              <p className="text-muted-foreground mb-2">For general inquiries and support.</p>
              <a href="mailto:hello@amsouls.com" className="text-primary font-medium hover:text-accent transition-colors">hello@amsouls.com</a>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-secondary/30 rounded-full flex items-center justify-center text-accent flex-shrink-0">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-lg mb-1">Call Us</h3>
              <p className="text-muted-foreground mb-2">Mon-Fri from 9am to 6pm IST.</p>
              <a href="tel:+919876543210" className="text-primary font-medium hover:text-accent transition-colors">+91 98765 43210</a>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-secondary/30 rounded-full flex items-center justify-center text-accent flex-shrink-0">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-lg mb-1">Visit Us</h3>
              <p className="text-muted-foreground">
                123 Spiritual Avenue,<br />
                Bandra West, Mumbai,<br />
                Maharashtra 400050, India
              </p>
            </div>
          </div>
        </div>

        <form className="space-y-6 bg-card p-8 rounded-2xl border border-border shadow-sm">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">First Name</label>
              <Input placeholder="John" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Last Name</label>
              <Input placeholder="Doe" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Email</label>
            <Input type="email" placeholder="john@example.com" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Message</label>
            <textarea
              className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              placeholder="How can we help you?"
            />
          </div>
          <Button className="w-full h-12 text-lg">Send Message</Button>
        </form>
      </div>
    </div>
  );
}
