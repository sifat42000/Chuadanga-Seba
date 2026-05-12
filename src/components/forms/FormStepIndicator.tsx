import React from "react";
import { cn } from "@/src/lib/utils";
import { Check } from "lucide-react";

interface Step {
  label: string;
}

interface FormStepIndicatorProps {
  steps: string[];
  currentStep: number;
}

export default function FormStepIndicator({ steps, currentStep }: FormStepIndicatorProps) {
  return (
    <div className="mb-8 w-full">
      <div className="flex items-center justify-between relative">
        {/* Progress Line */}
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-muted -translate-y-1/2 z-0" />
        <div 
          className="absolute top-1/2 left-0 h-0.5 bg-primary -translate-y-1/2 z-0 transition-all duration-500 ease-in-out" 
          style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
        />

        {steps.map((step, index) => {
          const isActive = index === currentStep;
          const isCompleted = index < currentStep;
          
          return (
            <div key={index} className="relative z-10 flex flex-col items-center">
              <div 
                className={cn(
                  "h-8 w-8 rounded-full border-2 flex items-center justify-center transition-all duration-300",
                  isActive ? "bg-background border-primary text-primary" : 
                  isCompleted ? "bg-primary border-primary text-primary-foreground" : 
                  "bg-background border-muted text-muted-foreground"
                )}
              >
                {isCompleted ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <span className="text-xs font-bold">{index + 1}</span>
                )}
              </div>
              <span 
                className={cn(
                  "absolute top-10 whitespace-nowrap text-xs font-medium transition-all duration-300",
                  isActive ? "text-primary opacity-100" : "text-muted-foreground opacity-70"
                )}
              >
                {step}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
