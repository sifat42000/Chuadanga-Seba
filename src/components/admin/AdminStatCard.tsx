import React from "react";
import { Card, CardContent } from "@/src/components/ui/card";
import { cn } from "@/src/lib/utils";
import * as Icons from "lucide-react";
import { LucideIcon, TrendingUp, TrendingDown, Minus } from "lucide-react";

interface AdminStatCardProps {
  key?: React.Key;
  title: string;
  value: string;
  description: string;
  icon: keyof typeof Icons;
  trend?: "up" | "down" | "neutral";
  variant?: "default" | "primary" | "warning" | "destructive" | "success";
}

export default function AdminStatCard({ 
  title, 
  value, 
  description, 
  icon, 
  trend,
  variant = "default" 
}: AdminStatCardProps) {
  const Icon = Icons[icon] as LucideIcon;

  const getVariantStyles = () => {
    switch (variant) {
      case "primary": return "bg-teal-50 text-teal-600 border-teal-100";
      case "warning": return "bg-amber-50 text-amber-600 border-amber-100";
      case "destructive": return "bg-rose-50 text-rose-600 border-rose-100";
      case "success": return "bg-emerald-50 text-emerald-600 border-emerald-100";
      default: return "bg-slate-50 text-slate-600 border-slate-100";
    }
  };

  const getTrendIcon = () => {
    if (trend === "up") return <TrendingUp className="h-3 w-3 text-emerald-500" />;
    if (trend === "down") return <TrendingDown className="h-3 w-3 text-rose-500" />;
    return <Minus className="h-3 w-3 text-slate-400" />;
  };

  return (
    <Card className="border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 rounded-[2rem] group">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className={cn("p-3 rounded-2xl border transition-colors group-hover:scale-110 duration-300", getVariantStyles())}>
            <Icon className="h-6 w-6" />
          </div>
          {trend && (
            <div className={cn(
              "flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-black uppercase tracking-wider",
              trend === "up" ? "bg-emerald-50 text-emerald-600" : trend === "down" ? "bg-rose-50 text-rose-600" : "bg-slate-50 text-slate-500"
            )}>
              {getTrendIcon()}
              {trend === "up" ? "বৃদ্ধি" : trend === "down" ? "হ্রাস" : "স্থিতিশীল"}
            </div>
          )}
        </div>
        <div>
          <p className="text-sm font-bold text-slate-500 mb-1">{title}</p>
          <h3 className="text-2xl font-black text-slate-900 mb-1">{value}</h3>
          <p className="text-xs text-slate-400 font-medium">{description}</p>
        </div>
      </CardContent>
    </Card>
  );
}
