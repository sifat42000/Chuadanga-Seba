import { Link } from "react-router-dom";
import { 
  Zap, 
  Droplets, 
  BookOpen, 
  LayoutPanelLeft, 
  Wrench, 
  Monitor, 
  ArrowRight,
  Truck,
  Scissors,
  Hammer,
  Palette,
  Home as HomeIcon,
  Smartphone
} from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/src/lib/utils";

const categories = [
  { id: 1, name: "ইলেকট্রিশিয়ান", icon: Zap, color: "bg-amber-50 text-amber-600", border: "hover:border-amber-200 hover:shadow-amber-900/5" },
  { id: 2, name: "প্লাম্বার", icon: Droplets, color: "bg-blue-50 text-blue-600", border: "hover:border-blue-200 hover:shadow-blue-900/5" },
  { id: 3, name: "হোম টিউটর", icon: BookOpen, color: "bg-orange-50 text-orange-600", border: "hover:border-orange-200 hover:shadow-orange-900/5" },
  { id: 4, name: "ড্রাইভার", icon: LayoutPanelLeft, color: "bg-rose-50 text-rose-600", border: "hover:border-rose-200 hover:shadow-rose-900/5" },
  { id: 5, name: "মেকানিক", icon: Wrench, color: "bg-purple-50 text-purple-600", border: "hover:border-purple-200 hover:shadow-purple-900/5" },
  { id: 6, name: "কম্পিউটার সার্ভিস", icon: Monitor, color: "bg-indigo-50 text-indigo-600", border: "hover:border-indigo-200 hover:shadow-indigo-900/5" },
  { id: 7, name: "কাঠমিস্ত্রি", icon: Hammer, color: "bg-orange-50 text-orange-700", border: "hover:border-orange-300 hover:shadow-orange-900/5" },
  { id: 8, name: "রংমিস্ত্রি", icon: Palette, color: "bg-pink-50 text-pink-600", border: "hover:border-pink-200 hover:shadow-pink-900/5" },
  { id: 9, name: "ক্লিনার", icon: HomeIcon, color: "bg-emerald-50 text-emerald-600", border: "hover:border-emerald-200 hover:shadow-emerald-900/5" },
  { id: 10, name: "দর্জি", icon: Scissors, color: "bg-violet-50 text-violet-600", border: "hover:border-violet-200 hover:shadow-violet-900/5" },
  { id: 11, name: "ডেলিভারি কর্মী", icon: Truck, color: "bg-sky-50 text-sky-600", border: "hover:border-sky-200 hover:shadow-sky-900/5" },
  { id: 12, name: "মোবাইল মেরামত", icon: Smartphone, color: "bg-slate-50 text-slate-600", border: "hover:border-slate-200 hover:shadow-slate-900/5" },
];

export default function Categories() {
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-16 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
        <div>
          <span className="text-teal-600 font-bold text-sm uppercase tracking-[0.2em]">টপ সার্ভিসোস</span>
          <h2 className="text-3xl font-bold text-slate-900 mt-2">জনপ্রিয় ক্যাটাগরি</h2>
          <div className="h-1.5 w-16 bg-teal-500 mt-3 rounded-full shadow-sm shadow-teal-500/20"></div>
        </div>
        <Link to="/categories" className="group text-teal-600 font-bold flex items-center gap-1 hover:gap-2 transition-all">
          সবগুলো দেখুন 
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
        {categories.map((cat, index) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05, duration: 0.5 }}
            className={cn(
              "bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center gap-4 group transition-all cursor-pointer hover:shadow-xl hover:-translate-y-1",
              cat.border
            )}
          >
            <div className={cn(
              "w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110",
              cat.color,
              "group-hover:shadow-lg"
            )}>
              <cat.icon className="w-8 h-8 md:w-9 md:h-9" />
            </div>
            <span className="font-bold text-slate-700 text-center text-sm md:text-base leading-tight">
              {cat.name}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
