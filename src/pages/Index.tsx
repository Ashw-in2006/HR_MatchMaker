import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ArrowRight, ArrowLeft } from "lucide-react";
import AnimatedBackground from "@/components/AnimatedBackground";
import QuizStep from "@/components/QuizStep";
import { useNavigate } from "react-router-dom";

interface QuizAnswers {
  companySize: string[];
  painPoints: string[];
  budget: string[];
  features: string[];
}

const quizSteps = [
  {
    id: "companySize",
    question: "What's your company size?",
    options: [
      { value: "1-10", label: "1-10 employees", description: "Small startup or business" },
      { value: "11-50", label: "11-50 employees", description: "Growing team" },
      { value: "51-200", label: "51-200 employees", description: "Mid-sized company" },
      { value: "200+", label: "200+ employees", description: "Enterprise organization" },
    ],
    multiSelect: false,
  },
  {
    id: "painPoints",
    question: "What are your biggest HR challenges?",
    options: [
      { value: "hiring", label: "Hiring & Recruitment", description: "Finding and onboarding talent" },
      { value: "attendance", label: "Attendance Tracking", description: "Managing time and attendance" },
      { value: "payroll", label: "Payroll Management", description: "Processing compensation" },
      { value: "engagement", label: "Employee Engagement", description: "Keeping teams motivated" },
      { value: "performance", label: "Performance Management", description: "Reviews and feedback" },
    ],
    multiSelect: true,
  },
  {
    id: "budget",
    question: "What's your monthly budget per employee?",
    options: [
      { value: "free", label: "Free", description: "Open source or free plans only" },
      { value: "1-50", label: "$1 - $50", description: "Budget-friendly option" },
      { value: "51-200", label: "$51 - $200", description: "Mid-range solution" },
      { value: "200+", label: "$200+", description: "Premium enterprise solution" },
    ],
    multiSelect: false,
  },
  {
    id: "features",
    question: "Which features are must-haves?",
    options: [
      { value: "mobile", label: "Mobile App", description: "On-the-go access" },
      { value: "analytics", label: "Analytics & Reporting", description: "Data-driven insights" },
      { value: "integrations", label: "Integrations", description: "Connect with other tools" },
      { value: "onboarding", label: "Employee Onboarding", description: "Streamlined new hire process" },
      { value: "timetracking", label: "Time Tracking", description: "Track hours and productivity" },
    ],
    multiSelect: true,
  },
];

const Index = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(-1); // -1 for hero screen
  const [answers, setAnswers] = useState<QuizAnswers>({
    companySize: [],
    painPoints: [],
    budget: [],
    features: [],
  });

  const handleStartQuiz = () => {
    setCurrentStep(0);
  };

  const handleSelectOption = (stepId: string, value: string, multiSelect: boolean) => {
    setAnswers((prev) => {
      const currentValues = prev[stepId as keyof QuizAnswers];
      
      if (multiSelect) {
        const newValues = currentValues.includes(value)
          ? currentValues.filter((v) => v !== value)
          : [...currentValues, value];
        return { ...prev, [stepId]: newValues };
      } else {
        return { ...prev, [stepId]: [value] };
      }
    });
  };

  const handleNext = () => {
    if (currentStep < quizSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Navigate to results with answers
      navigate("/results", { state: { answers } });
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    } else {
      setCurrentStep(-1);
    }
  };

  const currentStepData = quizSteps[currentStep];
  const progress = currentStep >= 0 ? ((currentStep + 1) / quizSteps.length) * 100 : 0;
  const canProceed = currentStep < 0 || answers[currentStepData?.id as keyof QuizAnswers]?.length > 0;

  return (
    <div className="min-h-screen relative">
      <AnimatedBackground />
      
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="py-6 px-6 md:px-12">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl font-bold text-primary"
          >
            HR Software Finder
          </motion.h1>
        </header>

        {/* Main Content */}
        <div className="flex-1 flex items-center justify-center px-6 md:px-12 py-12">
          <AnimatePresence mode="wait">
            {currentStep === -1 ? (
              // Hero Screen
              <motion.div
                key="hero"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                className="text-center max-w-4xl"
              >
                <div className="bg-background/95 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-border">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
                      Find Your Perfect HR Software in 2 Minutes
                    </h1>
                    <p className="text-xl text-muted-foreground mb-8">
                      Get personalized recommendations based on your business needs
                    </p>
                    <Button
                      size="lg"
                      onClick={handleStartQuiz}
                      className="text-lg px-8 py-6 h-auto"
                    >
                      Start the Quiz
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </motion.div>
                </div>
              </motion.div>
            ) : (
              // Quiz Steps
              <div className="w-full max-w-4xl">
                <div className="bg-background/95 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-2xl border border-border">
                  {/* Progress Bar */}
                  <div className="mb-8">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-muted-foreground">
                        Question {currentStep + 1} of {quizSteps.length}
                      </span>
                      <span className="text-sm font-medium text-primary">
                        {Math.round(progress)}% Complete
                      </span>
                    </div>
                    <Progress value={progress} className="h-2" />
                  </div>

                  {/* Quiz Step */}
                  <QuizStep
                    question={currentStepData.question}
                    options={currentStepData.options}
                    selectedValues={answers[currentStepData.id as keyof QuizAnswers]}
                    onSelect={(value) =>
                      handleSelectOption(currentStepData.id, value, currentStepData.multiSelect)
                    }
                    multiSelect={currentStepData.multiSelect}
                  />

                  {/* Navigation Buttons */}
                  <div className="flex gap-4 mt-8 justify-between">
                    <Button
                      variant="outline"
                      onClick={handleBack}
                      className="min-w-32"
                    >
                      <ArrowLeft className="mr-2 w-4 h-4" />
                      Back
                    </Button>
                    <Button
                      onClick={handleNext}
                      disabled={!canProceed}
                      className="min-w-32"
                    >
                      {currentStep === quizSteps.length - 1 ? "See Results" : "Next"}
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Index;
