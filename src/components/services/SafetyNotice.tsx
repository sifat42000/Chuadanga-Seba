import { AlertCircle } from "lucide-react";
import { cn } from "@/src/lib/utils";

export default function SafetyNotice({ className }: { className?: string }) {
  return (
    <div className={cn("bg-amber-50 border border-amber-200 p-4 rounded-2xl flex gap-3", className)}>
      <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
      <div>
        <p className="text-sm font-bold text-amber-900 mb-0.5">সতর্কতা ও নিরপত্তা</p>
        <p className="text-xs text-amber-800 font-medium leading-relaxed">
          কাজ দেওয়ার আগে সার্ভিস প্রোভাইডারের পরিচয়, অভিজ্ঞতা ও খরচ নিজ দায়িত্বে যাচাই করুন। কোনো বড় আর্থিক লেনদেনের ক্ষেত্রে ব্যক্তিগতভাবে দেখা করে সিদ্ধান্ত নিন।
        </p>
      </div>
    </div>
  );
}
