import React from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/src/components/ui/card";
import { LucideIcon } from "lucide-react";

interface FormSectionCardProps {
  title: string;
  description?: string;
  icon?: LucideIcon;
  children: React.ReactNode;
}

export default function FormSectionCard({ title, description, icon: Icon, children }: FormSectionCardProps) {
  return (
    <Card className="mb-6 border-slate-200 shadow-sm overflow-hidden border-l-4 border-l-primary">
      <CardHeader className="bg-slate-50/50 pb-4">
        <CardTitle className="text-xl flex items-center gap-2">
          {Icon && <Icon className="h-5 w-5 text-primary" />}
          {title}
        </CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent className="pt-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {children}
        </div>
      </CardContent>
    </Card>
  );
}
