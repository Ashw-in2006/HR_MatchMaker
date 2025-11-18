import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, Star, Check, X, ExternalLink } from "lucide-react";
import AnimatedBackground from "@/components/AnimatedBackground";
import { softwareDatabase } from "@/data/softwareData";
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from "recharts";

const SoftwareDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const software = softwareDatabase.find((s) => s.id === id);

  if (!software) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Software not found</h1>
          <Button onClick={() => navigate("/")}>Go Home</Button>
        </div>
      </div>
    );
  }

  const radarData = [
    { category: "Ease of Use", value: software.dnaScores.easeOfUse },
    { category: "Features", value: software.dnaScores.featureDepth },
    { category: "Value", value: software.dnaScores.valueForMoney },
    { category: "Support", value: software.dnaScores.supportQuality },
    { category: "Scalability", value: software.dnaScores.scalability },
  ];

  return (
    <div className="min-h-screen relative">
      <AnimatedBackground />
      
      <div className="relative z-10 min-h-screen">
        {/* Header */}
        <header className="py-6 px-6 md:px-12 flex items-center justify-between border-b border-border bg-background/80 backdrop-blur-sm">
          <Button variant="ghost" onClick={() => navigate(-1)}>
            <ArrowLeft className="mr-2 w-4 h-4" />
            Back
          </Button>
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xl font-bold text-primary"
          >
            HR Software Finder
          </motion.h1>
        </header>

        {/* Software Header */}
        <div className="px-6 md:px-12 py-12">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-card/95 backdrop-blur-sm rounded-2xl p-8 border border-border mb-8"
            >
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="flex-1">
                  <h1 className="text-4xl font-bold text-foreground mb-2">
                    {software.name}
                  </h1>
                  <p className="text-lg text-muted-foreground mb-4">
                    {software.tagline}
                  </p>

                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex items-center gap-1">
                      <Star className="w-5 h-5 fill-primary text-primary" />
                      <span className="font-bold text-foreground text-lg">{software.rating}</span>
                      <span className="text-muted-foreground">({software.reviewCount} reviews)</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {software.bestFor.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <p className="text-foreground mb-6">{software.description}</p>

                  <div className="flex gap-3">
                    <Button size="lg" className="gap-2">
                      Get Free Demo
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                    <Button size="lg" variant="outline" onClick={() => navigate(`/compare?software=${software.id}`)}>
                      Compare
                    </Button>
                  </div>
                </div>

                <Card className="p-6 min-w-[280px]">
                  <h3 className="font-bold text-foreground mb-4">Pricing</h3>
                  <div className="space-y-3">
                    {software.pricing.free && (
                      <div className="flex items-center gap-2 text-sm">
                        <Check className="w-4 h-4 text-primary" />
                        <span className="text-muted-foreground">Free plan available</span>
                      </div>
                    )}
                    <div>
                      <div className="text-3xl font-bold text-foreground">
                        ${software.pricing.startingPrice}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        per {software.pricing.priceUnit}
                      </div>
                    </div>
                    <div className="pt-3 border-t border-border">
                      <div className="text-sm text-muted-foreground mb-2">Best for:</div>
                      <div className="space-y-1">
                        {software.companySize.map((size) => (
                          <div key={size} className="text-sm text-foreground">
                            • {size} employees
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </motion.div>

            {/* Software DNA Chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-card/95 backdrop-blur-sm rounded-2xl p-8 border border-border mb-8"
            >
              <h2 className="text-2xl font-bold text-foreground mb-6">Software DNA</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={radarData}>
                      <PolarGrid stroke="hsl(var(--border))" />
                      <PolarAngleAxis
                        dataKey="category"
                        tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                      />
                      <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: "hsl(var(--muted-foreground))" }} />
                      <Radar
                        name={software.name}
                        dataKey="value"
                        stroke="hsl(var(--primary))"
                        fill="hsl(var(--primary))"
                        fillOpacity={0.5}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-4">
                  {radarData.map((item) => (
                    <div key={item.category}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-foreground">{item.category}</span>
                        <span className="text-sm text-muted-foreground">{item.value}/100</span>
                      </div>
                      <Progress value={item.value} className="h-2" />
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-card/95 backdrop-blur-sm rounded-2xl p-8 border border-border mb-8"
            >
              <h2 className="text-2xl font-bold text-foreground mb-6">Features</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {software.features.map((category) => (
                  <div key={category.category}>
                    <h3 className="font-bold text-foreground mb-3">{category.category}</h3>
                    <ul className="space-y-2">
                      {category.items.map((item) => (
                        <li key={item.name} className="flex items-center gap-2 text-sm">
                          {item.available ? (
                            <Check className="w-4 h-4 text-primary flex-shrink-0" />
                          ) : (
                            <X className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                          )}
                          <span className={item.available ? "text-foreground" : "text-muted-foreground"}>
                            {item.name}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Pros & Cons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8"
            >
              <Card className="p-6 bg-card/95 backdrop-blur-sm">
                <h3 className="text-xl font-bold text-foreground mb-4">Pros</h3>
                <ul className="space-y-3">
                  {software.pros.map((pro, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-foreground">{pro}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              <Card className="p-6 bg-card/95 backdrop-blur-sm">
                <h3 className="text-xl font-bold text-foreground mb-4">Cons</h3>
                <ul className="space-y-3">
                  {software.cons.map((con, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <X className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                      <span className="text-foreground">{con}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>

            {/* Integrations */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-card/95 backdrop-blur-sm rounded-2xl p-8 border border-border"
            >
              <h2 className="text-2xl font-bold text-foreground mb-4">Integrations</h2>
              <div className="flex flex-wrap gap-2">
                {software.integrations.map((integration) => (
                  <Badge key={integration} variant="outline" className="text-sm">
                    {integration}
                  </Badge>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SoftwareDetail;
