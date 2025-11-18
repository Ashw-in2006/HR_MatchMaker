import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Sparkles } from "lucide-react";
import AnimatedBackground from "@/components/AnimatedBackground";
import SoftwareCard from "@/components/SoftwareCard";
import { softwareDatabase } from "@/data/softwareData";
import { useEffect, useState } from "react";

interface QuizAnswers {
  companySize: string[];
  painPoints: string[];
  budget: string[];
  features: string[];
}

const Results = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const answers = location.state?.answers as QuizAnswers;
  const [matches, setMatches] = useState<Array<{ software: typeof softwareDatabase[0]; score: number }>>([]);

  useEffect(() => {
    if (!answers) {
      navigate("/");
      return;
    }

    // Simple matching algorithm
    const calculateMatch = (software: typeof softwareDatabase[0]) => {
      let score = 0;
      
      // Company size match (30 points)
      if (answers.companySize.length > 0) {
        const sizeMatch = software.companySize.some((size) =>
          answers.companySize.includes(size)
        );
        if (sizeMatch) score += 30;
      }

      // Budget match (25 points)
      if (answers.budget.length > 0) {
        const budget = answers.budget[0];
        const price = software.pricing.startingPrice;
        
        if (budget === "free" && software.pricing.free) score += 25;
        else if (budget === "1-50" && price <= 50) score += 25;
        else if (budget === "51-200" && price > 50 && price <= 200) score += 25;
        else if (budget === "200+" && price > 200) score += 25;
      }

      // Features match (25 points)
      if (answers.features.length > 0) {
        const featureScore = answers.features.filter((feature) => {
          if (feature === "mobile") return software.features.some(f => f.items.find(i => i.name === "Mobile App" && i.available));
          if (feature === "analytics") return software.features.some(f => f.items.find(i => i.name === "Analytics Dashboard" && i.available));
          if (feature === "integrations") return software.integrations.length > 0;
          return true;
        }).length;
        score += (featureScore / answers.features.length) * 25;
      }

      // Rating bonus (20 points)
      score += (software.rating / 5) * 20;

      return Math.round(score);
    };

    const scoredSoftware = softwareDatabase
      .map((software) => ({
        software,
        score: calculateMatch(software),
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);

    setMatches(scoredSoftware);
  }, [answers, navigate]);

  if (!answers) {
    return null;
  }

  return (
    <div className="min-h-screen relative">
      <AnimatedBackground />
      
      <div className="relative z-10 min-h-screen">
        {/* Header */}
        <header className="py-6 px-6 md:px-12 flex items-center justify-between">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl font-bold text-primary"
          >
            HR Software Finder
          </motion.h1>
          <Button variant="outline" onClick={() => navigate("/")} size="sm">
            <ArrowLeft className="mr-2 w-4 h-4" />
            Start Over
          </Button>
        </header>

        {/* Results Content */}
        <div className="px-6 md:px-12 py-12">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-12"
            >
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
                <Sparkles className="w-4 h-4" />
                <span className="text-sm font-medium">Your Personalized Matches</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                Here Are Your Top 3 HR Software Matches
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Based on your company size, budget, and requirements, we've found the perfect solutions for you.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {matches.map((match, index) => (
                <SoftwareCard
                  key={match.software.id}
                  software={match.software}
                  matchScore={match.score}
                  index={index}
                />
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-card/95 backdrop-blur-sm rounded-2xl p-8 border border-border text-center"
            >
              <h2 className="text-2xl font-bold text-foreground mb-4">
                Want to explore more options?
              </h2>
              <p className="text-muted-foreground mb-6">
                Compare all features side-by-side or browse our complete software directory
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" onClick={() => navigate("/compare")}>
                  Compare All Software
                </Button>
                <Button size="lg" variant="outline" onClick={() => navigate("/directory")}>
                  Browse Directory
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Results;
