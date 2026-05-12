import { Link, NavLink } from "react-router-dom";
import { 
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
  LogOut,
  Building2,
  Wallet,
  Flag
} from "lucide-react";
import { cn } from "@/src/lib/utils";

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

interface SidebarProps {
  links: { title: string, href: string, icon: string }[];
}

export default function Sidebar({ links }: SidebarProps) {
  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col h-full sticky top-0">
      <div className="p-6 border-b border-slate-100">
        <Link to="/" className="flex items-center gap-2">
          <div className="bg-teal-600 p-1.5 rounded-lg">
            <Briefcase className="w-5 h-5 text-white" />
          </div>
          <span className="text-lg font-bold text-teal-700">চুয়াডাঙ্গা সেবা</span>
        </Link>
      </div>
      
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {links.map((link) => {
          const Icon = iconMap[link.icon] || LayoutDashboard;
          return (
            <NavLink
              key={link.href}
              to={link.href}
              end={link.href.split('/').length <= 2}
              className={({ isActive }) => cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all",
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

      <div className="p-4 border-t border-slate-100">
        <button className="flex items-center gap-3 px-4 py-3 w-full rounded-xl font-bold text-rose-500 hover:bg-rose-50 transition-all text-left">
          <LogOut className="w-5 h-5" />
          <span>লগআউট</span>
        </button>
      </div>
    </aside>
  );
}
