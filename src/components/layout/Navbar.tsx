import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Briefcase, Menu, X, User, ChevronDown } from "lucide-react";
import { cn } from "@/src/lib/utils";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const navLinks = [
    { title: "হোম", href: "/" },
    { title: "সার্ভিস খুঁজুুন", href: "/services" },
    { title: "কাজ খুঁজুন", href: "/jobs" },
    { title: "সার্ভিস পোস্ট", href: "/post-service-need" },
    { title: "চাকরি পোস্ট", href: "/post-job" },
    { title: "ড্যাশবোর্ড", href: "/admin" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return location.pathname === "/";
    if (href === "/admin") return location.pathname.startsWith("/admin");
    return location.pathname.startsWith(href);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group transition-transform hover:scale-105 active:scale-95 shrink-0">
            <div className="bg-teal-600 p-2 rounded-xl shadow-lg shadow-teal-600/20 group-hover:shadow-teal-600/40 transition-all">
              <Briefcase className="w-5 h-5 md:w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-teal-800 tracking-tighter leading-none hidden sm:block">
              চুয়াডাঙ্গা <span className="text-teal-600">সেবা</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8 font-bold text-[14px] xl:text-[15px] text-slate-600">
            {navLinks.map((link) => (
              <Link 
                key={link.title} 
                to={link.href} 
                className={cn(
                  "transition-colors relative group py-2",
                  isActive(link.href) ? "text-teal-600" : "hover:text-teal-600"
                )}
              >
                {link.title}
                <span className={cn(
                  "absolute -bottom-1 left-0 h-0.5 bg-teal-500 transition-all",
                  isActive(link.href) ? "w-full" : "w-0 group-hover:w-full"
                )} />
              </Link>
            ))}
            
            <div className="flex items-center gap-3 ml-2 pl-6 border-l border-slate-200">
              <button 
                onClick={() => navigate("/login")}
                className="px-4 py-2 text-slate-700 hover:text-teal-600 font-bold transition-colors"
              >
                লগইন
              </button>
              <button 
                onClick={() => navigate("/register")}
                className="px-5 py-2.5 bg-teal-600 text-white rounded-xl font-bold shadow-lg shadow-teal-600/20 hover:bg-teal-700 transition-all hover:scale-105 active:scale-95 whitespace-nowrap"
              >
                নিবন্ধন করুন
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-4">
            <button 
              onClick={() => navigate("/login")}
              className="px-4 py-2 text-slate-700 font-bold text-sm bg-slate-100 rounded-lg"
            >
              লগইন
            </button>
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Menu */}
      <div className={cn(
        "lg:hidden absolute w-full bg-white border-b border-slate-200 shadow-xl transition-all duration-300 overflow-hidden",
        isOpen ? "max-h-[600px] opacity-100 py-6 px-4" : "max-h-0 opacity-0 py-0 px-4"
      )}>
        <div className="flex flex-col gap-2">
          {navLinks.map((link) => (
            <Link 
              key={link.title} 
              to={link.href} 
              onClick={() => setIsOpen(false)}
              className={cn(
                "p-3.5 font-bold rounded-xl transition-all flex items-center justify-between group",
                isActive(link.href) ? "bg-teal-50 text-teal-600" : "text-slate-700 hover:bg-slate-50 hover:text-teal-600"
              )}
            >
              {link.title}
              <ChevronDown className="w-4 h-4 -rotate-90 text-slate-300 group-hover:text-teal-400" />
            </Link>
          ))}
          <div className="pt-4 flex flex-col gap-3 mt-2 border-t border-slate-100">
            <button 
               onClick={() => { navigate("/register"); setIsOpen(false); }}
               className="w-full p-4 bg-teal-600 text-white font-bold rounded-xl shadow-lg shadow-teal-600/20"
            >
               নিবন্ধন করুন
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
