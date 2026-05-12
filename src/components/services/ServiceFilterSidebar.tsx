import { Checkbox } from "@/src/components/ui/checkbox";
import { Button } from "@/src/components/ui/button";
import { ScrollArea } from "@/src/components/ui/scroll-area";
import { Separator } from "@/src/components/ui/separator";
import { categories, locations } from "@/src/data/mockData";

interface ServiceFilterSidebarProps {
  onFilterChange: (filters: any) => void;
  activeFilters: any;
  onReset: () => void;
}

export default function ServiceFilterSidebar({ onFilterChange, activeFilters, onReset }: ServiceFilterSidebarProps) {
  const filterGroups = [
    {
      id: "category",
      label: "ক্যাটাগরি",
      type: "list",
      options: ["সব ক্যাটাগরি", ...categories.map(c => c.name)]
    },
    {
      id: "location",
      label: "এলাকা",
      type: "list",
      options: ["সব এলাকা", ...locations.map(l => l.name)]
    },
    {
      id: "availability",
      label: "উপলব্ধতা",
      type: "radio",
      options: [
        { label: "সব", value: "all" },
        { label: "এখনই পাওয়া যাবে", value: "available" },
        { label: "আজ পাওয়া যাবে", value: "today" },
        { label: "এই সপ্তাহে পাওয়া যাবে", value: "week" }
      ]
    },
    {
      id: "rating",
      label: "রেটিং",
      type: "radio",
      options: [
        { label: "সব", value: "0" },
        { label: "৪.৫ বা তার বেশি", value: "4.5" },
        { label: "৪.০ বা তার বেশি", value: "4.0" },
        { label: "৩.৫ বা তার বেশি", value: "3.5" }
      ]
    },
    {
      id: "experience",
      label: "অভিজ্ঞতা",
      type: "radio",
      options: [
        { label: "সব", value: "0" },
        { label: "৩ বছরের বেশি", value: "3" },
        { label: "৫ বছরের বেশি", value: "5" },
        { label: "১০ বছরের বেশি", value: "10" }
      ]
    },
    {
      id: "price",
      label: "মূল্য সীমা",
      type: "radio",
      options: [
        { label: "সব", value: "all" },
        { label: "৳২০০ - ৳৫০০", value: "200-500" },
        { label: "৳৫০০ - ৳১০০০", value: "500-1000" },
        { label: "৳১০০০ - ৳৫০০০", value: "1000-5000" }
      ]
    },
    {
      id: "serviceType",
      label: "সার্ভিস ধরন",
      type: "radio",
      options: [
        { label: "সব", value: "all" },
        { label: "বাসায় গিয়ে সার্ভিস", value: "home" },
        { label: "নিজ দোকানে সার্ভিস", value: "shop" }
      ]
    }
  ];

  const handleCheckboxChange = (id: string, value: boolean) => {
    onFilterChange({ ...activeFilters, [id]: value });
  };

  const handleRadioChange = (groupId: string, value: string) => {
    onFilterChange({ ...activeFilters, [groupId]: value });
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 sticky top-24 max-h-[calc(100vh-8rem)] overflow-hidden flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-slate-900">ফিল্টার</h3>
        <button 
          onClick={onReset}
          className="text-sm font-bold text-teal-600 hover:text-teal-700 transition-colors"
        >
          সব মুছুন
        </button>
      </div>

      <ScrollArea className="flex-1 -mx-2 px-2">
        <div className="space-y-8 pb-4">
          {/* Trust Filters */}
          <div className="space-y-3">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">বিশ্বাসযোগ্যতা</p>
            <div className="flex items-center space-x-2 space-x-reverse">
              <Checkbox 
                id="verifiedOnly" 
                checked={activeFilters.verifiedOnly}
                onCheckedChange={(checked) => handleCheckboxChange("verifiedOnly", !!checked)}
              />
              <label 
                htmlFor="verifiedOnly" 
                className="text-sm font-bold text-slate-700 cursor-pointer leading-none"
              >
                শুধু ভেরিফায়েড প্রোফাইল
              </label>
            </div>
            <div className="flex items-center space-x-2 space-x-reverse">
              <Checkbox 
                id="phoneVerifiedOnly" 
                checked={activeFilters.phoneVerifiedOnly}
                onCheckedChange={(checked) => handleCheckboxChange("phoneVerifiedOnly", !!checked)}
              />
              <label 
                htmlFor="phoneVerifiedOnly" 
                className="text-sm font-bold text-slate-700 cursor-pointer leading-none"
              >
                ফোন যাচাই করা
              </label>
            </div>
          </div>

          <Separator className="bg-slate-100" />

          {filterGroups.map((group) => (
            <div key={group.id} className="space-y-4">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{group.label}</p>
              <div className="space-y-2.5">
                {group.type === "list" ? (
                  <select 
                    className="w-full bg-slate-50 border-slate-200 rounded-xl px-3 py-2 text-sm font-medium focus:ring-teal-500 focus:border-teal-500"
                    value={activeFilters[group.id] || "all"}
                    onChange={(e) => handleRadioChange(group.id, e.target.value)}
                  >
                    {group.options.map((opt: any) => (
                      <option key={opt} value={opt === "সব ক্যাটাগরি" || opt === "সব এলাকা" ? "all" : opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                ) : (
                  <div className="grid gap-2">
                    {group.options.map((opt: any) => (
                      <button
                        key={opt.value}
                        onClick={() => handleRadioChange(group.id, opt.value)}
                        className={`text-left px-3 py-2 rounded-xl text-sm font-bold transition-all ${
                          activeFilters[group.id] === opt.value
                            ? "bg-teal-50 text-teal-700 border-teal-200 border"
                            : "text-slate-600 hover:bg-slate-50 border border-transparent"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>

      <div className="pt-6 mt-4 border-t border-slate-100">
        <Button 
          variant="outline"
          className="w-full h-12 rounded-xl font-bold border-teal-100 text-teal-700 hover:bg-teal-50"
          onClick={() => onFilterChange(activeFilters)}
        >
          ফিল্টার প্রয়োগ করুন
        </Button>
      </div>
    </div>
  );
}
