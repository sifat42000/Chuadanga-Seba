import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/src/components/ui/select";

interface JobSortBarProps {
  totalJobs: number;
  sortOption: string;
  setSortOption: (val: string) => void;
  urgentCount: number;
  featuredCount: number;
}

export default function JobSortBar({
  totalJobs,
  sortOption,
  setSortOption,
  urgentCount,
  featuredCount
}: JobSortBarProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4 mb-4 border-b">
      <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
        <span className="font-semibold text-slate-900 leading-none">মোট {totalJobs}টি কাজ পাওযা গেছে</span>
        <div className="hidden sm:block h-3 w-px bg-slate-200" />
        <span className="bg-rose-50 text-rose-600 px-2 py-0.5 rounded-full text-[12px]">জরুরি: {urgentCount}টি</span>
        <span className="bg-amber-50 text-amber-600 px-2 py-0.5 rounded-full text-[12px]">ফিচার্ড: {featuredCount}টি</span>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-sm text-slate-500 whitespace-nowrap">সটিং:</span>
        <Select value={sortOption} onValueChange={setSortOption}>
          <SelectTrigger className="h-9 w-[160px] text-xs border-slate-200">
            <SelectValue placeholder="সটিং" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="relevance">সবচেয়ে প্রাসঙ্গিক</SelectItem>
            <SelectItem value="newest">নতুন পোস্ট আগে</SelectItem>
            <SelectItem value="deadline">শেষ সময় কাছাকাছি</SelectItem>
            <SelectItem value="salary-desc">বেতন বেশি</SelectItem>
            <SelectItem value="urgent">জরুরি নিয়োগ আগে</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
