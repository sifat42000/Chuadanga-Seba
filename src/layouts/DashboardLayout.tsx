import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import MobileSidebar from "../components/layout/MobileSidebar";
import { Bell, User, Menu } from "lucide-react";
import { dashboardLinks, workerLinks, employerLinks } from "../constants/navigation";

interface DashboardLayoutProps {
  role?: "user" | "worker" | "employer";
}

export default function DashboardLayout({ role = "user" }: DashboardLayoutProps) {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const getLinks = () => {
    switch (role) {
      case "worker":
        return workerLinks;
      case "employer":
        return employerLinks;
      default:
        return dashboardLinks;
    }
  };

  const getRoleName = () => {
    switch (role) {
      case "worker":
        return "সার্ভিস প্রোভাইডার";
      case "employer":
        return "নিয়োগদাতা";
      default:
        return "জেনারেল ইউজার";
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <div className="hidden lg:block h-screen sticky top-0">
        <Sidebar links={getLinks()} />
      </div>
      
      <MobileSidebar 
        isOpen={isMobileSidebarOpen} 
        onClose={() => setIsMobileSidebarOpen(false)} 
        links={getLinks()} 
        title={getRoleName()}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 md:h-20 bg-white border-b border-slate-200 px-4 md:px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsMobileSidebarOpen(true)}
              className="lg:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-xl"
            >
              <Menu className="w-6 h-6" />
            </button>
            <h2 className="text-lg font-bold text-slate-800 hidden sm:block">ড্যাশবোর্ড</h2>
          </div>
          
          <div className="flex items-center gap-3 md:gap-6">
            <button className="p-2 text-slate-400 hover:text-teal-600 transition-colors">
              <Bell className="w-6 h-6" />
            </button>
            <div className="flex items-center gap-3 pl-6 border-l border-slate-100">
              <div className="text-right hidden md:block">
                <p className="text-sm font-bold text-slate-900">মুসা আমান</p>
                <p className="text-xs font-medium text-slate-500">{getRoleName()}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 font-bold border border-teal-200 cursor-pointer">
                <User className="w-6 h-6" />
              </div>
            </div>
          </div>
        </header>
        
        <main className="flex-1 p-4 md:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
