import React from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Calendar, Clock, User, CheckCircle, ArrowLeft } from "lucide-react";
import { programs } from "@/data/programs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/utils";

export default function ProgramDetail() {
  const { id } = useParams();
  const program = programs.find((p) => p.id === id);

  if (!program) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">Program not found</h2>
        <Button asChild>
          <Link to="/programs">Back to Programs</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20">
      {/* Hero Section */}
      <div className="relative h-[60vh] w-full overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={program.image}
            alt={program.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 h-full flex flex-col justify-center text-white space-y-6">
          <Button variant="link" className="text-white w-fit pl-0 hover:text-accent" asChild>
            <Link to="/programs">
              <ArrowLeft className="mr-2 w-4 h-4" /> Back to Programs
            </Link>
          </Button>
          
          <Badge className="w-fit bg-accent text-accent-foreground border-none">
            {program.level} Level
          </Badge>
          
          <h1 className="font-serif text-4xl md:text-6xl font-bold leading-tight max-w-4xl">
            {program.title}
          </h1>
          
          <div className="flex flex-wrap gap-6 text-sm md:text-base text-white/90">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-accent" />
              <span>{program.startDate}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-accent" />
              <span>{program.time || program.duration}</span>
            </div>
            {program.language && (
              <div className="flex items-center gap-2">
                <span className="font-bold text-accent">Language:</span>
                <span>{program.language}</span>
              </div>
            )}
            <div className="flex items-center gap-2">
              <User className="w-5 h-5 text-accent" />
              <span>{program.instructor}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            <section>
              <h2 className="font-serif text-3xl font-bold mb-6">Overview</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {program.description}
              </p>
            </section>

            <section>
              <h2 className="font-serif text-3xl font-bold mb-6">What You'll Learn</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {program.features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3 p-4 bg-secondary/20 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="font-serif text-3xl font-bold mb-6">Curriculum</h2>
              <div className="space-y-4">
                {program.curriculum.map((item, index) => (
                  <div key={index} className="border border-border rounded-lg p-6 hover:border-accent transition-colors">
                    <span className="text-xs font-bold uppercase tracking-wider text-accent mb-1 block">
                      {item.module}
                    </span>
                    <h3 className="font-serif text-xl font-bold">{item.topic}</h3>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-card border border-border rounded-2xl p-8 shadow-lg space-y-6">
              <div className="text-center space-y-2">
                <span className="text-muted-foreground">Total Investment</span>
                <div className="font-serif text-4xl font-bold text-primary">
                  {formatCurrency(program.price)}
                </div>
              </div>

              <Button size="lg" className="w-full h-14 text-lg rounded-full">
                Enroll Now
              </Button>
              
              <p className="text-xs text-center text-muted-foreground">
                Secure your spot today. Limited seats available.
              </p>

              <div className="pt-6 border-t border-border space-y-4">
                <h4 className="font-bold text-sm uppercase tracking-wider">Includes:</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-accent" />
                    Lifetime access to recordings
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-accent" />
                    Downloadable resources
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-accent" />
                    Certificate of completion
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
