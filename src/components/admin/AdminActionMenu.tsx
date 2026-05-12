import React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/src/components/ui/dropdown-menu";
import { Button } from "@/src/components/ui/button";
import { 
  MoreVertical, 
  Eye, 
  CheckCircle, 
  XCircle, 
  Edit, 
  Trash2, 
  ShieldAlert, 
  Star 
} from "lucide-react";

interface Action {
  label: string;
  icon: any;
  onClick: () => void;
  variant?: "default" | "destructive" | "success" | "warning";
}

interface AdminActionMenuProps {
  actions: Action[];
}

export default function AdminActionMenu({ actions }: AdminActionMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-8 w-8 p-0 rounded-lg hover:bg-slate-100 transition-colors">
          <span className="sr-only">অ্যাকশন মেনু</span>
          <MoreVertical className="h-4 w-4 text-slate-500" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56 p-2 rounded-2xl border-slate-100 shadow-xl shadow-slate-200/50">
        <DropdownMenuLabel className="px-3 py-2 text-xs font-black text-slate-400 uppercase tracking-widest">অ্যাকশনসমূহ</DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-slate-50" />
        {actions.map((action, index) => {
          const Icon = action.icon;
          return (
            <DropdownMenuItem 
              key={index} 
              onClick={action.onClick}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer font-bold text-sm transition-colors
                ${action.variant === "destructive" ? "text-rose-600 focus:text-rose-600 focus:bg-rose-50" : 
                  action.variant === "success" ? "text-emerald-600 focus:text-emerald-600 focus:bg-emerald-50" :
                  action.variant === "warning" ? "text-amber-600 focus:text-amber-600 focus:bg-amber-50" :
                  "text-slate-700 focus:bg-slate-50"}`}
            >
              <Icon className="h-4 w-4" />
              {action.label}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
