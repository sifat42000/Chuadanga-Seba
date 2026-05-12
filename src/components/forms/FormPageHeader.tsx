import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";
import { Badge } from "@/src/components/ui/badge";

interface FormPageHeaderProps {
  breadcrumb: string;
  title: string;
  description: string;
  badges?: string[];
}

export default function FormPageHeader({ breadcrumb, title, description, badges }: FormPageHeaderProps) {
  return (
    <div className="mb-8">
      <nav className="flex mb-4 text-sm text-muted-foreground overflow-x-auto whitespace-nowrap pb-1">
        <Link to="/" className="flex items-center hover:text-primary transition-colors">
          <Home className="h-3.5 w-3.5 mr-1" />
          হোম
        </Link>
        <ChevronRight className="h-3.5 w-3.5 mx-2" />
        <span className="text-foreground font-medium">{breadcrumb}</span>
      </nav>
      
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground mb-2">{title}</h1>
          <p className="text-muted-foreground text-lg max-w-2xl">{description}</p>
        </div>
        
        {badges && badges.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {badges.map((badge, index) => (
              <Badge key={index} variant="secondary" className="px-3 py-1 bg-primary/10 text-primary border-primary/20">
                {badge}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
