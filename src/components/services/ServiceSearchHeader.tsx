import React from "react";
import { Search, MapPin, Grid } from "lucide-react";
import { Input } from "@/src/components/ui/input";
import { Button } from "@/src/components/ui/button";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/src/components/ui/select";
import { categories, locations } from "@/src/data/mockData";
import Container from "../common/Container";

interface ServiceSearchHeaderProps {
  onSearch: (filters: { query: string; category: string; location: string }) => void;
  onQuickCategory: (category: string) => void;
}

export default function ServiceSearchHeader({ onSearch, onQuickCategory }: ServiceSearchHeaderProps) {
  const quickCategories = [
    "ইলেকট্রিশিয়ান",
    "প্লাম্বার",
    "হোম টিউটর",
    "ড্রাইভার",
    "এসি/ফ্রিজ মেরামত",
    "মোবাইল সার্ভিসিং"
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    onSearch({
      query: formData.get("query") as string,
      category: formData.get("category") as string,
      location: formData.get("location") as string,
    });
  };

  return (
    <div className="bg-white border-b border-slate-200 py-8">
      <Container>
        <form onSubmit={handleSearchSubmit} className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-teal-600 transition-colors" />
            <Input 
              name="query"
              placeholder="সার্ভিস, কাজ বা নাম লিখুন"
              className="pl-12 h-14 bg-slate-50 border-slate-200 rounded-2xl focus-visible:ring-teal-500 font-medium"
            />
          </div>
          
          <div className="w-full lg:w-64">
            <Select name="category">
              <SelectTrigger className="h-14 bg-slate-50 border-slate-200 rounded-2xl font-medium focus:ring-teal-500">
                <div className="flex items-center gap-2">
                  <Grid className="w-4 h-4 text-slate-400" />
                  <SelectValue placeholder="ক্যাটাগরি" />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">সব ক্যাটাগরি</SelectItem>
                {categories.map((cat) => (
                  <SelectItem key={cat.id} value={cat.name}>{cat.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="w-full lg:w-64">
            <Select name="location">
              <SelectTrigger className="h-14 bg-slate-50 border-slate-200 rounded-2xl font-medium focus:ring-teal-500">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-slate-400" />
                  <SelectValue placeholder="এলাকা" />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">সব এলাকা</SelectItem>
                {locations.map((loc) => (
                  <SelectItem key={loc.id} value={loc.name}>{loc.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Button 
            type="submit"
            className="h-14 px-8 bg-teal-600 hover:bg-teal-700 text-white rounded-2xl font-bold text-lg transition-all shadow-lg shadow-teal-600/20 active:scale-95"
          >
            খুঁজুন
          </Button>
        </form>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <span className="text-sm font-bold text-slate-500">দ্রুত খুঁজুন:</span>
          {quickCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => onQuickCategory(cat)}
              className="px-4 py-1.5 bg-slate-100 hover:bg-teal-50 hover:text-teal-700 text-slate-600 rounded-full text-sm font-bold transition-colors border border-transparent hover:border-teal-200"
            >
              {cat}
            </button>
          ))}
        </div>
      </Container>
    </div>
  );
}
