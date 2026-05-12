import { cn } from "@/src/lib/utils";
import { CheckCircle2, Star, AlertCircle, Clock, ShieldCheck } from "lucide-react";

type StatusType = "verified" | "featured" | "pending" | "approved" | "rejected" | "urgent" | "active" | "closed" | "available" | "new" | "completed" | "accepted";

interface StatusBadgeProps {
  status: StatusType | string;
  className?: string;
}

const statusConfig: Record<string, { label: string, color: string, icon: any }> = {
  verified: { label: "ভেরিফায়েড", color: "bg-teal-50 text-teal-700 border-teal-100", icon: ShieldCheck },
  featured: { label: "ফিচার্ড", color: "bg-blue-50 text-blue-700 border-blue-100", icon: Star },
  pending: { label: "অপেক্ষমাণ", color: "bg-amber-50 text-amber-700 border-amber-100", icon: Clock },
  approved: { label: "অনুমোদিত", color: "bg-emerald-50 text-emerald-700 border-emerald-100", icon: CheckCircle2 },
  rejected: { label: "বাতিল", color: "bg-rose-50 text-rose-700 border-rose-100", icon: AlertCircle },
  urgent: { label: "জরুরি", color: "bg-rose-100 text-rose-800 border-rose-200 animate-pulse", icon: AlertCircle },
  active: { label: "সক্রিয়", color: "bg-green-50 text-green-700 border-green-100", icon: CheckCircle2 },
  closed: { label: "বন্ধ", color: "bg-slate-100 text-slate-700 border-slate-200", icon: Clock },
  available: { label: "এখনই পাওয়া যাবে", color: "bg-teal-600 text-white border-teal-600", icon: CheckCircle2 },
  new: { label: "নতুন", color: "bg-blue-50 text-blue-700 border-blue-100", icon: Clock },
  completed: { label: "সম্পন্ন", color: "bg-emerald-50 text-emerald-700 border-emerald-100", icon: CheckCircle2 },
  accepted: { label: "গৃহীত", color: "bg-indigo-50 text-indigo-700 border-indigo-100", icon: CheckCircle2 },
  "প্রকাশিত": { label: "প্রকাশিত", color: "bg-green-50 text-green-700 border-green-100", icon: CheckCircle2 },
  "অপেক্ষমাণ": { label: "অপেক্ষমাণ", color: "bg-amber-50 text-amber-700 border-amber-100", icon: Clock },
  "বাতিল": { label: "বাতিল", color: "bg-rose-50 text-rose-700 border-rose-100", icon: AlertCircle },
  "বন্ধ": { label: "বন্ধ", color: "bg-slate-100 text-slate-700 border-slate-200", icon: Clock },
  "নতুন": { label: "নতুন", color: "bg-blue-50 text-blue-700 border-blue-100", icon: Clock },
  "রিভিউ চলছে": { label: "রিভিউ চলছে", color: "bg-amber-50 text-amber-600 border-amber-100", icon: Clock },
  "গৃহীত": { label: "গৃহীত", color: "bg-indigo-50 text-indigo-700 border-indigo-100", icon: CheckCircle2 },
  "সম্পন্ন": { label: "সম্পন্ন", color: "bg-emerald-50 text-emerald-700 border-emerald-100", icon: CheckCircle2 },
};

export default function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status] || statusConfig.pending;
  const Icon = config.icon;

  return (
    <span className={cn(
      "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border",
      config.color,
      className
    )}>
      <Icon className="w-3.5 h-3.5" />
      {config.label}
    </span>
  );
}
