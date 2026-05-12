import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import MobileSidebar from "../components/layout/MobileSidebar";
import { Bell, Search, ShieldCheck, Menu } from "lucide-react";
import { adminLinks } from "../constants/navigation";

export default function AdminLayout() {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <div className="hidden lg:block h-screen sticky top-0">
        <Sidebar links={adminLinks} />
      </div>

      <MobileSidebar 
        isOpen={isMobileSidebarOpen} 
        onClose={() => setIsMobileSidebarOpen(false)} 
        links={adminLinks} 
        title="অ্যাডমিন প্যানেল"
      />

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 md:h-20 bg-white border-b border-slate-200 px-4 md:px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-4 flex-1">
            <button 
              onClick={() => setIsMobileSidebarOpen(true)}
              className="lg:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-xl mr-2"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="max-w-md w-full hidden md:block">
              <div className="relative">
                <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="খুঁজুন..." 
                  className="w-full bg-slate-100 border-none rounded-xl py-2 pl-10 pr-4 outline-none focus:ring-2 focus:ring-teal-500/20 transition-all font-medium"
                />
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-3 md:gap-6">
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-teal-50 text-teal-700 rounded-full text-xs font-bold border border-teal-100">
               <ShieldCheck className="w-4 h-4" />
               অ্যাডমিন মুড
            </div>
            <button className="p-2 text-slate-400 hover:text-teal-600 transition-colors">
              <Bell className="w-6 h-6" />
            </button>
            <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-white font-bold cursor-pointer">
              AD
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
