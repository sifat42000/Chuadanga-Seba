import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/src/components/ui/select";
import { ListFilter } from "lucide-react";

interface ServiceSortBarProps {
  onSortChange: (value: string) => void;
  resultCount: number;
  verifiedCount: number;
  availableCount: number;
}

export default function ServiceSortBar({ 
  onSortChange, 
  resultCount, 
  verifiedCount, 
  availableCount 
}: ServiceSortBarProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        <p className="text-sm font-bold text-slate-500">
          মোট <span className="text-slate-900">{resultCount}</span> জন সার্ভিস প্রোভাইডার পাওয়া গেছে
        </p>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 px-2.5 py-1 bg-teal-50 rounded-lg text-[10px] font-extrabold text-teal-700 uppercase tracking-tight">
            ভেরিফায়েড: {verifiedCount}
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 bg-blue-50 rounded-lg text-[10px] font-extrabold text-blue-700 uppercase tracking-tight">
            এখনই আছে: {availableCount}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <label className="text-sm font-bold text-slate-500 whitespace-nowrap hidden sm:block">সর্ট করুন:</label>
        <Select onValueChange={onSortChange} defaultValue="all">
          <SelectTrigger className="w-[180px] h-11 bg-white border-slate-200 rounded-xl font-bold text-slate-700">
            <div className="flex items-center gap-2">
              <ListFilter className="w-4 h-4 text-slate-400" />
              <SelectValue placeholder="সবচেয়ে প্রাসঙ্গিক" />
            </div>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">সবচেয়ে প্রাসঙ্গিক</SelectItem>
            <SelectItem value="rating">সেরা রেটিং</SelectItem>
            <SelectItem value="experience">অভিজ্ঞতা বেশি</SelectItem>
            <SelectItem value="price_low">কম খরচ</SelectItem>
            <SelectItem value="newest">নতুন প্রোফাইল</SelectItem>
            <SelectItem value="verified">ভেরিফায়েড আগে</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
