import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Check } from "lucide-react";

interface QuizOption {
  value: string;
  label: string;
  description?: string;
}

interface QuizStepProps {
  question: string;
  options: QuizOption[];
  selectedValues: string[];
  onSelect: (value: string) => void;
  multiSelect?: boolean;
}

const QuizStep = ({ question, options, selectedValues, onSelect, multiSelect = false }: QuizStepProps) => {
  const isSelected = (value: string) => selectedValues.includes(value);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-3xl mx-auto"
    >
      <h2 className="text-3xl font-bold text-foreground mb-8 text-center">
        {question}
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {options.map((option) => (
          <Card
            key={option.value}
            className={`p-6 cursor-pointer transition-all duration-200 hover:shadow-lg ${
              isSelected(option.value)
                ? "border-primary bg-primary/5 shadow-md"
                : "border-border bg-card hover:border-primary/50"
            }`}
            onClick={() => onSelect(option.value)}
          >
            <div className="flex items-start gap-3">
              <div
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                  isSelected(option.value)
                    ? "border-primary bg-primary"
                    : "border-muted-foreground/30"
                }`}
              >
                {isSelected(option.value) && (
                  <Check className="w-4 h-4 text-primary-foreground" />
                )}
              </div>
              
              <div className="flex-1">
                <h3 className="font-semibold text-foreground mb-1">
                  {option.label}
                </h3>
                {option.description && (
                  <p className="text-sm text-muted-foreground">
                    {option.description}
                  </p>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {multiSelect && selectedValues.length > 0 && (
        <p className="text-sm text-muted-foreground text-center mt-4">
          {selectedValues.length} selected • You can select multiple options
        </p>
      )}
    </motion.div>
  );
};

export default QuizStep;
