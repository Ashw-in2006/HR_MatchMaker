import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Search, SlidersHorizontal, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AnimatedBackground from "@/components/AnimatedBackground";
import SoftwareCard from "@/components/SoftwareCard";
import { softwareDatabase } from "@/data/softwareData";

const Directory = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(true);
  const [filters, setFilters] = useState({
    rating: [0],
    companySize: [] as string[],
    features: [] as string[],
    pricing: [] as string[],
  });

  const toggleFilter = (category: keyof typeof filters, value: string) => {
    setFilters((prev) => {
      const current = prev[category] as string[];
      const updated = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value];
      return { ...prev, [category]: updated };
    });
  };

  const filteredSoftware = softwareDatabase.filter((software) => {
    // Search filter
    if (searchQuery && !software.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !software.description.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }

    // Rating filter
    if (filters.rating[0] > 0 && software.rating < filters.rating[0]) {
      return false;
    }

    // Company size filter
    if (filters.companySize.length > 0) {
      if (!software.companySize.some((size) => filters.companySize.includes(size))) {
        return false;
      }
    }

    // Features filter
    if (filters.features.length > 0) {
      const hasRequiredFeatures = filters.features.every((feature) => {
        if (feature === "mobile") return software.features.some(f => f.items.find(i => i.name === "Mobile App" && i.available));
        if (feature === "analytics") return software.features.some(f => f.items.find(i => i.name === "Analytics Dashboard" && i.available));
        return true;
      });
      if (!hasRequiredFeatures) return false;
    }

    // Pricing filter
    if (filters.pricing.length > 0) {
      const matchesPricing = filters.pricing.some((range) => {
        const price = software.pricing.startingPrice;
        if (range === "free" && software.pricing.free) return true;
        if (range === "1-50" && price >= 1 && price <= 50) return true;
        if (range === "51-200" && price > 50 && price <= 200) return true;
        if (range === "200+" && price > 200) return true;
        return false;
      });
      if (!matchesPricing) return false;
    }

    return true;
  });

  return (
    <div className="min-h-screen relative">
      <AnimatedBackground />
      
      <div className="relative z-10 min-h-screen">
        {/* Header */}
        <header className="py-6 px-6 md:px-12 flex items-center justify-between border-b border-border bg-background/80 backdrop-blur-sm">
          <Button variant="ghost" onClick={() => navigate("/")}>
            <ArrowLeft className="mr-2 w-4 h-4" />
            Home
          </Button>
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xl font-bold text-primary"
          >
            HR Software Directory
          </motion.h1>
        </header>

        <div className="px-6 md:px-12 py-12">
          <div className="max-w-7xl mx-auto">
            {/* Page Title */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-8"
            >
              <h1 className="text-4xl font-bold text-foreground mb-4">
                Explore All HR Software
              </h1>
              <p className="text-lg text-muted-foreground">
                Browse and compare {softwareDatabase.length} HR software solutions
              </p>
            </motion.div>

            {/* Search Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mb-8"
            >
              <div className="flex gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    placeholder="Search software by name or description..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Button
                  variant="outline"
                  onClick={() => setShowFilters(!showFilters)}
                  className="gap-2"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  Filters
                </Button>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* Filters Sidebar */}
              {showFilters && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="lg:col-span-1"
                >
                  <Card className="p-6 sticky top-6 bg-card/95 backdrop-blur-sm">
                    <h2 className="text-lg font-bold text-foreground mb-4">Filters</h2>

                    {/* Rating Filter */}
                    <div className="mb-6">
                      <Label className="text-sm font-semibold text-foreground mb-3 block">
                        Minimum Rating: {filters.rating[0]}/5
                      </Label>
                      <Slider
                        value={filters.rating}
                        onValueChange={(value) => setFilters({ ...filters, rating: value })}
                        max={5}
                        step={0.5}
                        className="mb-2"
                      />
                    </div>

                    {/* Company Size Filter */}
                    <div className="mb-6">
                      <Label className="text-sm font-semibold text-foreground mb-3 block">
                        Company Size
                      </Label>
                      <div className="space-y-2">
                        {["1-10", "11-50", "51-200", "200+"].map((size) => (
                          <div key={size} className="flex items-center space-x-2">
                            <Checkbox
                              id={`size-${size}`}
                              checked={filters.companySize.includes(size)}
                              onCheckedChange={() => toggleFilter("companySize", size)}
                            />
                            <label
                              htmlFor={`size-${size}`}
                              className="text-sm text-foreground cursor-pointer"
                            >
                              {size} employees
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Pricing Filter */}
                    <div className="mb-6">
                      <Label className="text-sm font-semibold text-foreground mb-3 block">
                        Pricing
                      </Label>
                      <div className="space-y-2">
                        {[
                          { value: "free", label: "Free Plan Available" },
                          { value: "1-50", label: "$1 - $50" },
                          { value: "51-200", label: "$51 - $200" },
                          { value: "200+", label: "$200+" },
                        ].map((option) => (
                          <div key={option.value} className="flex items-center space-x-2">
                            <Checkbox
                              id={`price-${option.value}`}
                              checked={filters.pricing.includes(option.value)}
                              onCheckedChange={() => toggleFilter("pricing", option.value)}
                            />
                            <label
                              htmlFor={`price-${option.value}`}
                              className="text-sm text-foreground cursor-pointer"
                            >
                              {option.label}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Features Filter */}
                    <div className="mb-6">
                      <Label className="text-sm font-semibold text-foreground mb-3 block">
                        Must-Have Features
                      </Label>
                      <div className="space-y-2">
                        {[
                          { value: "mobile", label: "Mobile App" },
                          { value: "analytics", label: "Analytics" },
                        ].map((feature) => (
                          <div key={feature.value} className="flex items-center space-x-2">
                            <Checkbox
                              id={`feature-${feature.value}`}
                              checked={filters.features.includes(feature.value)}
                              onCheckedChange={() => toggleFilter("features", feature.value)}
                            />
                            <label
                              htmlFor={`feature-${feature.value}`}
                              className="text-sm text-foreground cursor-pointer"
                            >
                              {feature.label}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() =>
                        setFilters({
                          rating: [0],
                          companySize: [],
                          features: [],
                          pricing: [],
                        })
                      }
                    >
                      Clear All Filters
                    </Button>
                  </Card>
                </motion.div>
              )}

              {/* Software Grid */}
              <div className={showFilters ? "lg:col-span-3" : "lg:col-span-4"}>
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">
                    Showing {filteredSoftware.length} of {softwareDatabase.length} results
                  </p>
                </div>

                {filteredSoftware.length === 0 ? (
                  <Card className="p-12 text-center bg-card/95 backdrop-blur-sm">
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      No software found
                    </h3>
                    <p className="text-muted-foreground">
                      Try adjusting your filters or search query
                    </p>
                  </Card>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {filteredSoftware.map((software, index) => (
                      <SoftwareCard
                        key={software.id}
                        software={software}
                        index={index}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Directory;
