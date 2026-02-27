import React, { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatCurrency } from "@/lib/utils";

export default function Consultation() {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  
  const services = [
    { id: "thithi", label: "Find Thithi Devathai (திதி தேவதை)", price: 200 },
    { id: "horoscope", label: "My Horoscope Remedies Suggestion (பரிகாரம்)", price: 1500 },
  ];

  const handleServiceToggle = (id: string) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const totalAmount = services
    .filter((s) => selectedServices.includes(s.id))
    .reduce((sum, s) => sum + s.price, 0);

  return (
    <div className="container mx-auto px-4 md:px-6 py-12 max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-8"
      >
        <div className="text-center mb-12">
          <h1 className="font-serif text-4xl font-bold mb-4">Consultation</h1>
          <p className="text-muted-foreground">
            Get personalized spiritual guidance and remedies based on your birth chart.
          </p>
        </div>

        <form className="bg-card p-8 rounded-2xl border border-border shadow-sm space-y-8" onSubmit={(e) => e.preventDefault()}>
          {/* Services Selection */}
          <div className="space-y-4">
            <h2 className="font-serif text-2xl font-bold flex items-center gap-2">
              What Services Do You Require? <span className="text-red-500">*</span>
            </h2>
            <div className="space-y-3">
              {services.map((service) => (
                <label
                  key={service.id}
                  className="flex items-center gap-3 p-4 border border-input rounded-lg cursor-pointer hover:bg-secondary/20 transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={selectedServices.includes(service.id)}
                    onChange={() => handleServiceToggle(service.id)}
                    className="w-5 h-5 text-accent border-gray-300 rounded focus:ring-accent"
                  />
                  <span className="font-medium text-lg">
                    {service.label} – <span className="font-bold">{formatCurrency(service.price)}/-</span>
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Personal Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="font-bold text-lg flex items-center gap-1">
                Full Name: <span className="text-red-500">*</span>
              </label>
              <Input placeholder="Enter your full name" className="h-12 text-lg" required />
            </div>

            <div className="space-y-2">
              <label className="font-bold text-lg flex items-center gap-1">
                Gender: <span className="text-red-500">*</span>
              </label>
              <select className="flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-lg ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="font-bold text-lg flex items-center gap-1">
                Date of Birth: <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Input type="date" className="h-12 text-lg" required />
              </div>
            </div>

            <div className="space-y-2">
              <label className="font-bold text-lg flex items-center gap-1">
                Time of Birth: <span className="text-red-500">*</span>
              </label>
              <div className="flex gap-2">
                <select className="flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-lg">
                  <option value="">Hour</option>
                  {[...Array(12)].map((_, i) => (
                    <option key={i} value={i + 1}>{i + 1}</option>
                  ))}
                </select>
                <select className="flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-lg">
                  <option value="">Minute</option>
                  {[...Array(60)].map((_, i) => (
                    <option key={i} value={i}>{i.toString().padStart(2, '0')}</option>
                  ))}
                </select>
                <select className="flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-lg">
                  <option value="AM">AM</option>
                  <option value="PM">PM</option>
                </select>
              </div>
            </div>
          </div>

          {/* Place of Birth */}
          <div className="space-y-2">
            <label className="font-bold text-lg flex items-center gap-1">
              Place of Birth: <span className="text-red-500">*</span>
            </label>
            <Input placeholder="City, State, Country" className="h-12 text-lg" required />
          </div>

          {/* Submit */}
          <div className="pt-6 border-t border-border flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-xl font-bold">
              Total: <span className="text-accent">{formatCurrency(totalAmount)}</span>
            </div>
            <Button size="lg" className="w-full md:w-auto h-14 text-lg bg-accent text-accent-foreground hover:bg-accent/90 px-12 rounded-full">
              Book Consultation
            </Button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
