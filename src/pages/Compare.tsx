import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Star, Check, X, Plus } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import AnimatedBackground from "@/components/AnimatedBackground";
import { softwareDatabase } from "@/data/softwareData";

const Compare = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialSoftwareId = searchParams.get("software");
  
  const [selectedSoftware, setSelectedSoftware] = useState<string[]>(
    initialSoftwareId ? [initialSoftwareId] : []
  );

  const handleAddSoftware = (id: string) => {
    if (selectedSoftware.length < 3 && !selectedSoftware.includes(id)) {
      setSelectedSoftware([...selectedSoftware, id]);
    }
  };

  const handleRemoveSoftware = (id: string) => {
    setSelectedSoftware(selectedSoftware.filter((s) => s !== id));
  };

  const selectedSoftwareData = selectedSoftware
    .map((id) => softwareDatabase.find((s) => s.id === id))
    .filter(Boolean);

  const availableSoftware = softwareDatabase.filter(
    (s) => !selectedSoftware.includes(s.id)
  );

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
            Compare HR Software
          </motion.h1>
        </header>

        <div className="px-6 md:px-12 py-12">
          <div className="max-w-7xl mx-auto">
            {/* Software Selection */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <h1 className="text-4xl font-bold text-foreground mb-6 text-center">
                Compare Software Side-by-Side
              </h1>
              
              <div className="flex flex-wrap gap-4 justify-center mb-8">
                {selectedSoftware.map((id) => {
                  const software = softwareDatabase.find((s) => s.id === id);
                  return (
                    <Badge
                      key={id}
                      variant="secondary"
                      className="text-sm py-2 px-4 cursor-pointer hover:bg-destructive/20"
                      onClick={() => handleRemoveSoftware(id)}
                    >
                      {software?.name}
                      <X className="ml-2 w-3 h-3" />
                    </Badge>
                  );
                })}
                
                {selectedSoftware.length < 3 && (
                  <Select onValueChange={handleAddSoftware}>
                    <SelectTrigger className="w-[200px]">
                      <SelectValue placeholder="Add software" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableSoftware.map((software) => (
                        <SelectItem key={software.id} value={software.id}>
                          {software.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              </div>
            </motion.div>

            {selectedSoftwareData.length === 0 ? (
              <Card className="p-12 text-center bg-card/95 backdrop-blur-sm">
                <Plus className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-bold text-foreground mb-2">
                  Select software to compare
                </h3>
                <p className="text-muted-foreground">
                  Choose up to 3 HR software solutions to compare side-by-side
                </p>
              </Card>
            ) : (
              <div className="overflow-x-auto">
                <div className="min-w-[800px] bg-card/95 backdrop-blur-sm rounded-2xl border border-border">
                  {/* Headers */}
                  <div className="grid grid-cols-4 gap-4 p-6 border-b border-border">
                    <div className="font-bold text-foreground">Feature</div>
                    {selectedSoftwareData.map((software) => (
                      <div key={software!.id} className="text-center">
                        <h3 className="font-bold text-foreground mb-1">{software!.name}</h3>
                        <div className="flex items-center justify-center gap-1 text-sm">
                          <Star className="w-3 h-3 fill-primary text-primary" />
                          <span className="text-muted-foreground">{software!.rating}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Pricing */}
                  <div className="grid grid-cols-4 gap-4 p-6 border-b border-border bg-muted/20">
                    <div className="font-semibold text-foreground">Pricing</div>
                    {selectedSoftwareData.map((software) => (
                      <div key={software!.id} className="text-center">
                        <div className="font-bold text-primary text-lg">
                          ${software!.pricing.startingPrice}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {software!.pricing.priceUnit}
                        </div>
                        {software!.pricing.free && (
                          <Badge variant="secondary" className="mt-2 text-xs">
                            Free plan
                          </Badge>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Best For */}
                  <div className="grid grid-cols-4 gap-4 p-6 border-b border-border">
                    <div className="font-semibold text-foreground">Best For</div>
                    {selectedSoftwareData.map((software) => (
                      <div key={software!.id} className="text-center">
                        <div className="text-sm text-muted-foreground space-y-1">
                          {software!.bestFor.slice(0, 2).map((tag) => (
                            <div key={tag}>{tag}</div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Features Comparison */}
                  {selectedSoftwareData[0]?.features.map((category) => (
                    <div key={category.category}>
                      <div className="grid grid-cols-4 gap-4 p-6 border-b border-border bg-muted/20">
                        <div className="font-semibold text-foreground col-span-4">
                          {category.category}
                        </div>
                      </div>
                      {category.items.map((item) => (
                        <div key={item.name} className="grid grid-cols-4 gap-4 p-4 border-b border-border">
                          <div className="text-sm text-foreground">{item.name}</div>
                          {selectedSoftwareData.map((software) => {
                            const softwareFeature = software!.features
                              .find((f) => f.category === category.category)
                              ?.items.find((i) => i.name === item.name);
                            
                            return (
                              <div key={software!.id} className="flex justify-center">
                                {softwareFeature?.available ? (
                                  <Check className="w-5 h-5 text-primary" />
                                ) : (
                                  <X className="w-5 h-5 text-muted-foreground" />
                                )}
                              </div>
                            );
                          })}
                        </div>
                      ))}
                    </div>
                  ))}

                  {/* DNA Scores */}
                  <div className="grid grid-cols-4 gap-4 p-6 border-b border-border bg-muted/20">
                    <div className="font-semibold text-foreground">Software DNA</div>
                  </div>
                  {["easeOfUse", "featureDepth", "valueForMoney", "supportQuality", "scalability"].map((key) => {
                    const labels: Record<string, string> = {
                      easeOfUse: "Ease of Use",
                      featureDepth: "Feature Depth",
                      valueForMoney: "Value for Money",
                      supportQuality: "Support Quality",
                      scalability: "Scalability",
                    };
                    
                    return (
                      <div key={key} className="grid grid-cols-4 gap-4 p-4 border-b border-border">
                        <div className="text-sm text-foreground">{labels[key]}</div>
                        {selectedSoftwareData.map((software) => (
                          <div key={software!.id} className="text-center">
                            <span className="font-semibold text-primary">
                              {software!.dnaScores[key as keyof typeof software.dnaScores]}/100
                            </span>
                          </div>
                        ))}
                      </div>
                    );
                  })}

                  {/* CTA */}
                  <div className="grid grid-cols-4 gap-4 p-6">
                    <div />
                    {selectedSoftwareData.map((software) => (
                      <div key={software!.id} className="flex flex-col gap-2">
                        <Button size="sm" onClick={() => navigate(`/software/${software!.id}`)}>
                          View Details
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Compare;
