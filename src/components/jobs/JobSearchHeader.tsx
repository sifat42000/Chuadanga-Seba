import { Search, MapPin, Briefcase } from "lucide-react";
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

interface JobSearchHeaderProps {
  searchQuery: string;
  setSearchQuery: (val: string) => void;
  selectedCategory: string;
  setSelectedCategory: (val: string) => void;
  selectedLocation: string;
  setSelectedLocation: (val: string) => void;
  handleSearch: () => void;
  handleReset: () => void;
}

export default function JobSearchHeader({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  selectedLocation,
  setSelectedLocation,
  handleSearch,
  handleReset
}: JobSearchHeaderProps) {
  return (
    <div className="bg-white border rounded-xl p-6 shadow-sm mb-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input
            placeholder="চাকরির নাম বা প্রতিষ্ঠান লিখুন"
            className="pl-10 h-11 border-slate-200"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="relative">
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="h-11 border-slate-200 pl-10 relative">
              <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <SelectValue placeholder="কাজের ক্যাটাগরি" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">সব ক্যাটাগরি</SelectItem>
              {categories.map((cat) => (
                <SelectItem key={cat.id} value={cat.name}>
                  {cat.name}
                </SelectItem>
              ))}
              <SelectItem value="সেলসম্যান">সেলসম্যান</SelectItem>
              <SelectItem value="অফিস সহকারী">অফিস সহকারী</SelectItem>
              <SelectItem value="ডেলিভারি কর্মী">ডেলিভারি কর্মী</SelectItem>
              <SelectItem value="রেস্টুরেন্ট কর্মী">রেস্টুরেন্ট কর্মী</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="relative">
          <Select value={selectedLocation} onValueChange={setSelectedLocation}>
            <SelectTrigger className="h-11 border-slate-200 pl-10 relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <SelectValue placeholder="এলাকা নির্বাচন করুন" />
            </SelectTrigger>
            <SelectContent>
              {locations.map((loc) => (
                <SelectItem key={loc.id} value={loc.name}>
                  {loc.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex gap-2">
          <Button 
            className="flex-1 h-11 bg-teal-600 hover:bg-teal-700"
            onClick={handleSearch}
          >
            খুঁজুন
          </Button>
          <Button 
            variant="outline" 
            className="h-11 border-slate-200 text-slate-600"
            onClick={handleReset}
          >
            রিসেট
          </Button>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <span className="text-sm font-medium text-slate-500">দ্রুত খুঁজুন:</span>
        {["সেলসম্যান", "ডেলিভারি কর্মী", "রেস্টুরেন্ট কর্মী", "কম্পিউটার অপারেটর", "পার্ট-টাইম কাজ"].map((chip) => (
          <button
            key={chip}
            onClick={() => setSelectedCategory(chip === "পার্ট-টাইম কাজ" ? "all" : chip)} // Simplified for dummy
            className="px-3 py-1 bg-slate-50 hover:bg-teal-50 hover:text-teal-600 text-slate-600 rounded-full text-xs font-medium border border-slate-200 transition-colors"
          >
            {chip}
          </button>
        ))}
      </div>
    </div>
  );
}
