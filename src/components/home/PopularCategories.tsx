import { categories } from "@/src/data/mockData";
import SectionHeader from "../common/SectionHeader";
import Container from "../common/Container";
import { Link } from "react-router-dom";
import { 
  Zap, 
  Droplets, 
  BookOpen, 
  LayoutPanelLeft, 
  Wrench, 
  Snowflake, 
  Smartphone, 
  Monitor,
  Hammer,
  Cone,
  Palette,
  Home,
  ChevronRight
} from "lucide-react";
import { cn } from "@/src/lib/utils";

const iconMap: Record<string, any> = {
  Zap,
  Droplets,
  BookOpen,
  LayoutPanelLeft,
  Wrench,
  Snowflake,
  Smartphone,
  Monitor,
  Hammer,
  Cone,
  Palette,
  Home
};

export default function PopularCategories() {
  const displayCategories = categories.slice(0, 8); // Show top 8 on home

  return (
    <section className="py-20 bg-white">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <SectionHeader 
            title="জনপ্রিয় সার্ভিস ক্যাটাগরি" 
            subtitle="আপনার প্রয়োজন অনুযায়ী দ্রুত সার্ভিস খুঁজে নিন।"
            className="mb-0"
          />
          <Link 
            to="/services" 
            className="text-teal-600 font-bold flex items-center gap-2 hover:gap-3 transition-all shrink-0"
          >
            সব ক্যাটাগরি দেখুন <ChevronRight className="w-5 h-5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {displayCategories.map((category) => {
            const Icon = iconMap[category.icon] || Home;
            return (
              <Link 
                key={category.id}
                to={`/services?category=${category.slug}`}
                className="group p-6 rounded-3xl border border-slate-100 bg-white hover:border-teal-200 hover:shadow-xl hover:shadow-teal-900/5 transition-all text-center"
              >
                <div className={cn(
                  "w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center mx-auto mb-5 transition-transform group-hover:scale-110 group-hover:rotate-3",
                  category.color
                )}>
                  <Icon className="w-7 h-7 md:w-8 md:h-8" />
                </div>
                <h3 className="font-bold text-slate-900 text-lg mb-1 group-hover:text-teal-700 transition-colors">
                  {category.name}
                </h3>
                <p className="text-xs md:text-sm text-slate-400 font-bold uppercase tracking-wider">
                  {category.count} জন সদস্য
                </p>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
