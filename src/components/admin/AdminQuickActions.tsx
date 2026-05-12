import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { 
  PlusCircle, 
  UserPlus, 
  FilePlus, 
  MapPin, 
  Settings, 
  Zap,
  LayoutGrid
} from "lucide-react";
import { Link } from "react-router-dom";

export default function AdminQuickActions() {
  const actions = [
    { label: "ক্যাটাগরি যোগ", icon: LayoutGrid, link: "/admin/categories", color: "text-blue-600 bg-blue-50" },
    { label: "এলাকা যোগ", icon: MapPin, link: "/admin/locations", color: "text-rose-600 bg-rose-50" },
    { label: "রিপোর্ট চেক", icon: Zap, link: "/admin/reports", color: "text-amber-600 bg-amber-50" },
    { label: "পেমেন্ট চেক", icon: Settings, link: "/admin/payments", color: "text-slate-600 bg-slate-50" },
  ];

  return (
    <Card className="border-slate-200 shadow-sm rounded-[2rem] overflow-hidden">
      <CardHeader className="p-6 border-b border-slate-50">
        <CardTitle className="text-lg font-black text-slate-900">কুইক অ্যাকশন</CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <div className="grid grid-cols-2 gap-4">
          {actions.map((action, index) => {
            const Icon = action.icon;
            return (
              <Button 
                key={index} 
                variant="outline" 
                asChild
                className="h-auto flex-col items-center justify-center p-6 rounded-3xl border-slate-100 hover:border-slate-200 hover:bg-slate-50 gap-3 group transition-all duration-300"
              >
                <Link to={action.link}>
                  <div className={`p-3 rounded-2xl transition-transform group-hover:scale-110 duration-300 ${action.color}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="text-xs font-black text-slate-700">{action.label}</span>
                </Link>
              </Button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
