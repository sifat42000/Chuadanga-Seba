import React from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { LucideIcon, Zap } from "lucide-react";
import * as Icons from "lucide-react";

interface QuickAction {
  label: string;
  link: string;
  icon: string;
}

interface DashboardQuickActionsProps {
  actions: QuickAction[];
}

export default function DashboardQuickActions({ actions }: DashboardQuickActionsProps) {
  return (
    <Card className="border-slate-200 shadow-sm h-full">
      <CardHeader className="pb-3 border-b border-slate-50">
        <CardTitle className="text-lg flex items-center gap-2">
          <Zap className="h-4 w-4 text-primary fill-primary" />
          দ্রুত অ্যাকশন
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4 p-4">
        <div className="grid grid-cols-2 gap-3">
          {actions.map((action, i) => {
            // @ts-ignore
            const IconComponent = (Icons[action.icon] as LucideIcon) || Icons.ArrowRight;
            return (
              <Button 
                key={i} 
                variant="outline" 
                asChild 
                className="h-auto py-4 px-3 flex flex-col items-center gap-2 rounded-xl text-center hover:bg-primary/5 hover:border-primary/20 hover:text-primary transition-all duration-300"
              >
                <Link to={action.link}>
                  <div className="h-10 w-10 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-primary/10">
                    <IconComponent className="h-5 w-5 text-slate-600 group-hover:text-primary" />
                  </div>
                  <span className="text-xs font-bold leading-tight line-clamp-1">{action.label}</span>
                </Link>
              </Button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
