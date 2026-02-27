import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight, Globe, Video } from "lucide-react";
import { Program } from "@/data/programs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/utils";

interface ProgramCardProps {
  program: Program;
}

interface ProgramCardProps {
  program: Program;
}

const ProgramCard: React.FC<ProgramCardProps> = ({ program }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="group flex flex-col bg-card rounded-xl overflow-hidden border border-border hover:shadow-xl transition-all duration-300 h-full"
    >
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={program.image}
          alt={program.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
        <Badge className="absolute top-3 right-3 bg-accent text-accent-foreground hover:bg-accent/90 border-none font-bold">
          {program.mode || "Online"}
        </Badge>
        {program.language && (
          <Badge variant="secondary" className="absolute top-3 left-3 font-medium">
            {program.language}
          </Badge>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 p-6 flex flex-col space-y-4">
        <div className="space-y-3">
          <h3 className="font-serif font-bold text-xl leading-tight group-hover:text-accent transition-colors">
            {program.title}
          </h3>
          
          <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-accent" />
              <span>{program.startDate}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-accent" />
              <span>{program.duration}</span>
            </div>
            {program.time && (
              <div className="col-span-2 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-accent" />
                <span>{program.time}</span>
              </div>
            )}
          </div>
          
          <p className="text-sm text-muted-foreground line-clamp-2">
            {program.description}
          </p>
        </div>

        <div className="mt-auto pt-4 flex items-center justify-between border-t border-border">
          <span className="font-bold text-lg text-primary">
            {formatCurrency(program.price)}
          </span>
          <Button className="bg-accent text-accent-foreground hover:bg-accent/90 font-bold" size="sm" asChild>
            <Link to={`/program/${program.id}`}>
              Register Now
            </Link>
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProgramCard;
