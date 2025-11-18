import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, TrendingUp } from "lucide-react";
import { Software } from "@/data/softwareData";
import { Link } from "react-router-dom";

interface SoftwareCardProps {
  software: Software;
  matchScore?: number;
  index?: number;
}

const SoftwareCard = ({ software, matchScore, index = 0 }: SoftwareCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
    >
      <Card className="p-6 hover:shadow-xl transition-all duration-300 border-border bg-card">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-foreground mb-1">
              {software.name}
            </h3>
            <p className="text-sm text-muted-foreground mb-3">
              {software.tagline}
            </p>
            
            <div className="flex items-center gap-2 mb-3">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-primary text-primary" />
                <span className="font-semibold text-foreground">{software.rating}</span>
              </div>
              <span className="text-sm text-muted-foreground">
                ({software.reviewCount} reviews)
              </span>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {software.bestFor.slice(0, 2).map((tag) => (
                <Badge key={tag} variant="secondary" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          {matchScore && (
            <div className="flex flex-col items-center ml-4">
              <div className="relative w-16 h-16">
                <svg className="w-16 h-16 transform -rotate-90">
                  <circle
                    cx="32"
                    cy="32"
                    r="28"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                    className="text-muted"
                  />
                  <circle
                    cx="32"
                    cy="32"
                    r="28"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 28}`}
                    strokeDashoffset={`${2 * Math.PI * 28 * (1 - matchScore / 100)}`}
                    className="text-primary"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-sm font-bold text-foreground">{matchScore}%</span>
                </div>
              </div>
              <span className="text-xs text-muted-foreground mt-1">Match</span>
            </div>
          )}
        </div>

        <div className="border-t border-border pt-4 mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Pricing</span>
            <span className="font-semibold text-foreground">
              {software.pricing.free ? "Free plan available • " : ""}
              ${software.pricing.startingPrice}/{software.pricing.priceUnit}
            </span>
          </div>
        </div>

        <div className="flex gap-2">
          <Button asChild className="flex-1" variant="default">
            <Link to={`/software/${software.id}`}>
              View Details
            </Link>
          </Button>
          <Button asChild variant="outline" className="flex-1">
            <Link to={`/compare?software=${software.id}`}>
              Compare
            </Link>
          </Button>
        </div>
      </Card>
    </motion.div>
  );
};

export default SoftwareCard;
