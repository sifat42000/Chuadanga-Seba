import React from "react";
import { Badge } from "@/src/components/ui/badge";

interface AdminStatusBadgeProps {
  status: string;
}

export default function AdminStatusBadge({ status }: AdminStatusBadgeProps) {
  const getBadgeStyles = () => {
    switch (status) {
      case "সক্রিয়":
      case "অনুমোদিত":
      case "প্রকাশিত":
      case "সফল":
      case "ভেরিফায়েড":
        return "bg-emerald-50 text-emerald-700 border-emerald-100";
      case "অপেক্ষমাণ":
      case "রিভিউ চলছে":
      case "নতুন":
        return "bg-amber-50 text-amber-700 border-amber-100";
      case "ব্লকড":
      case "বাতিল":
      case "ব্যর্থ":
        return "bg-rose-50 text-rose-700 border-rose-100";
      case "চলমান":
        return "bg-blue-50 text-blue-700 border-blue-100";
      default:
        return "bg-slate-50 text-slate-700 border-slate-100";
    }
  };

  return (
    <Badge variant="outline" className={`px-3 py-1 rounded-full font-black text-[10px] uppercase border tracking-tight ${getBadgeStyles()}`}>
      {status}
    </Badge>
  );
}
