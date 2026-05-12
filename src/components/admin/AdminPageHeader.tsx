import React from "react";
import { Button } from "@/src/components/ui/button";
import { Badge } from "@/src/components/ui/badge";
import { LucideIcon, Plus } from "lucide-react";
import * as Icons from "lucide-react";

interface AdminPageHeaderProps {
  title: string;
  description: string;
  actionText?: string;
  actionIcon?: keyof typeof Icons;
  onAction?: () => void;
  badges?: string[];
}

export default function AdminPageHeader({ 
  title, 
  description, 
  actionText, 
  actionIcon = "Plus", 
  onAction,
  badges 
}: AdminPageHeaderProps) {
  const Icon = Icons[actionIcon] as LucideIcon;

  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
      <div>
        <div className="flex flex-wrap items-center gap-3 mb-2">
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">{title}</h1>
          {badges && badges.length > 0 && (
            <div className="flex gap-2">
              {badges.map((badge, index) => (
                <Badge key={index} variant="secondary" className="bg-teal-50 text-teal-700 border-teal-100 font-bold px-3 py-0.5">
                  {badge}
                </Badge>
              ))}
            </div>
          )}
        </div>
        <p className="text-slate-500 font-medium max-w-2xl leading-relaxed">{description}</p>
      </div>

      {actionText && (
        <Button onClick={onAction} className="bg-teal-600 hover:bg-teal-700 text-white rounded-2xl px-6 h-12 font-bold shadow-lg shadow-teal-600/20 group">
          <Icon className="mr-2 h-5 w-5 group-hover:rotate-90 transition-transform duration-300" />
          {actionText}
        </Button>
      )}
    </div>
  );
}
