import React from "react";
import { Link, NavLink } from "react-router-dom";
import { 
  X, 
  Briefcase,
  LogOut,
  LayoutDashboard, 
  User, 
  FileText, 
  Calendar, 
  Star, 
  Settings,
  Users,
  Wrench,
  ClipboardList,
  Tags,
  MapPin,
  AlertTriangle,
  Building2,
  Wallet,
  Flag
} from "lucide-react";
import { cn } from "@/src/lib/utils";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/src/components/ui/sheet";

const iconMap: Record<string, any> = {
  LayoutDashboard,
  User,
  FileText,
  Briefcase,
  Calendar,
  Star,
  Settings,
  Users,
  Wrench,
  ClipboardList,
  Tags,
  MapPin,
  AlertTriangle,
  Building2,
  Wallet,
  Flag
};

interface MobileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  links: { title: string, href: string, icon: string }[];
  title: string;
}

export default function MobileSidebar({ isOpen, onClose, links, title }: MobileSidebarProps) {
  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="left" className="p-0 w-80 bg-white border-r-0">
        <div className="flex flex-col h-full">
          <SheetHeader className="p-6 border-b border-slate-100 flex flex-row items-center justify-between">
            <Link to="/" className="flex items-center gap-2" onClick={onClose}>
              <div className="bg-teal-600 p-1.5 rounded-lg">
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold text-teal-700">চুয়াডাঙ্গা সেবা</span>
            </Link>
          </SheetHeader>
          
          <div className="p-4 flex items-center justify-between bg-slate-50 border-b border-slate-100">
             <span className="text-xs font-black text-slate-400 uppercase tracking-widest">{title}</span>
          </div>

          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {links.map((link) => {
              const Icon = iconMap[link.icon] || LayoutDashboard;
              return (
                <NavLink
                  key={link.href}
                  to={link.href}
                  end={link.href.split('/').length <= 2}
                  onClick={onClose}
                  className={({ isActive }) => cn(
                    "flex items-center gap-3 px-4 py-4 rounded-2xl font-bold transition-all",
                    isActive 
                      ? "bg-teal-50 text-teal-700 shadow-sm border border-teal-100" 
                      : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                  )}
                >
                  <Icon className="w-5 h-5" />
                  <span>{link.title}</span>
                </NavLink>
              );
            })}
          </nav>

          <div className="p-4 mt-auto border-t border-slate-100">
            <button className="flex items-center gap-3 px-4 py-4 w-full rounded-2xl font-bold text-rose-500 hover:bg-rose-50 transition-all text-left">
              <LogOut className="w-5 h-5" />
              <span>লগআউট</span>
            </button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
