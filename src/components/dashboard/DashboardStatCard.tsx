import React from "react";
import { Card, CardContent } from "@/src/components/ui/card";
import { cn } from "@/src/lib/utils";
import * as Icons from "lucide-react";
import { LucideIcon } from "lucide-react";

interface DashboardStatCardProps {
  key?: React.Key;
  title: string;
  value: string | number;
  description?: string;
  icon: string;
  trend?: string;
  variant?: "primary" | "secondary" | "success" | "warning" | "default";
}

export default function DashboardStatCard({ title, value, description, icon, trend, variant = "default" }: DashboardStatCardProps) {
  // @ts-ignore - Dynamic icon loading from string
  const IconComponent = (Icons[icon] as LucideIcon) || Icons.Activity;
  
  const variantStyles = {
    primary: "text-blue-600 bg-blue-50 border-blue-100",
    secondary: "text-purple-600 bg-purple-50 border-purple-100",
    success: "text-emerald-600 bg-emerald-50 border-emerald-100",
    warning: "text-amber-600 bg-amber-50 border-amber-100",
    default: "text-primary bg-primary/5 border-primary/10",
  };

  const isPositiveTrend = trend?.startsWith("+");
  const isNegativeTrend = trend?.startsWith("-");

  return (
    <Card className="overflow-hidden border-slate-200 shadow-sm hover:shadow-md transition-all duration-300">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className={cn("p-2.5 rounded-xl border", variantStyles[variant])}>
            <IconComponent className="h-6 w-6" />
          </div>
          {trend && (
            <span className={cn(
              "text-xs font-bold px-2 py-1 rounded-full",
              isPositiveTrend ? "bg-emerald-50 text-emerald-600" : 
              isNegativeTrend ? "bg-rose-50 text-rose-600" : "bg-slate-50 text-slate-600"
            )}>
              {trend}
            </span>
          )}
        </div>
        <div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <h3 className="text-2xl font-bold text-foreground mt-0.5">{value}</h3>
          {description && <p className="text-xs text-muted-foreground mt-1.5">{description}</p>}
        </div>
      </CardContent>
    </Card>
  );
}
