import React from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent } from "@/src/components/ui/card";
import { motion } from "motion/react";

interface FormSuccessStateProps {
  title: string;
  description: string;
  primaryActionText: string;
  primaryActionLink: string;
  secondaryActionText: string;
  onSecondaryAction: () => void;
}

export default function FormSuccessState({
  title,
  description,
  primaryActionText,
  primaryActionLink,
  secondaryActionText,
  onSecondaryAction,
}: FormSuccessStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
    >
      <Card className="max-w-xl mx-auto border-2 border-primary/10 shadow-lg overflow-hidden">
        <div className="h-2 bg-primary"></div>
        <CardContent className="pt-12 pb-10 px-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center">
              <CheckCircle2 className="h-12 w-12 text-primary" />
            </div>
          </div>
          
          <h2 className="text-2xl font-bold text-foreground mb-4">{title}</h2>
          <p className="text-muted-foreground text-lg mb-8">{description}</p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="rounded-full px-8">
              <Link to={primaryActionLink}>
                {primaryActionText}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="rounded-full px-8" onClick={onSecondaryAction}>
              {secondaryActionText}
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
