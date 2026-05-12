import React from "react";
import { Link } from "react-router-dom";
import { Plus, ArrowRight } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Badge } from "@/src/components/ui/badge";

interface DashboardPageHeaderProps {
  title: string;
  description?: string;
  actionText?: string;
  actionLink?: string;
  badges?: string[];
}

export default function DashboardPageHeader({ title, description, actionText, actionLink, badges }: DashboardPageHeaderProps) {
  return (
    <div className="mb-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex flex-wrap gap-2 mb-2">
            {badges?.map((badge, i) => (
              <Badge key={i} variant="outline" className="text-[10px] uppercase tracking-wider font-semibold py-0.5 px-2">
                {badge}
              </Badge>
            ))}
          </div>
          <h1 className="text-2xl font-bold text-foreground tracking-tight md:text-3xl">{title}</h1>
          {description && <p className="text-muted-foreground mt-1 max-w-2xl">{description}</p>}
        </div>
        
        {actionText && actionLink && (
          <Button asChild className="rounded-full px-6">
            <Link to={actionLink}>
              <Plus className="mr-2 h-4 w-4" />
              {actionText}
            </Link>
          </Button>
        )}
      </div>
    </div>
  );
}
