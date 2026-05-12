import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Progress } from "@/src/components/ui/progress";
import { Star, TrendingUp, Users, Eye } from "lucide-react";

interface WorkerPerformanceCardProps {
  rating: number;
  totalReviews: number;
  profileViews: number;
  completionRate: number;
}

export default function WorkerPerformanceCard({ rating, totalReviews, profileViews, completionRate }: WorkerPerformanceCardProps) {
  return (
    <Card className="border-slate-200 shadow-sm">
      <CardHeader className="pb-3 border-b border-slate-50">
        <CardTitle className="text-lg flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-primary" />
          পারফরম্যান্স সারাংশ
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-2xl bg-amber-50 flex items-center justify-center border border-amber-100">
              <Star className="h-7 w-7 text-amber-500 fill-amber-500" />
            </div>
            <div>
              <p className="text-2xl font-black text-foreground">{rating}</p>
              <p className="text-xs text-muted-foreground">{totalReviews}টি রিভিউ</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm font-bold text-emerald-600">{completionRate}%</p>
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest">রেস্পন্স রেট</p>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-xs font-medium">
            <span>প্রোফাইল সম্পূর্ণতা</span>
            <span>৮৫%</span>
          </div>
          <Progress value={85} className="h-1.5 bg-slate-100" />
        </div>

        <div className="grid grid-cols-2 gap-4 pt-2">
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <Eye className="h-3.5 w-3.5" />
              <span className="text-[10px] font-bold uppercase">ভিউস</span>
            </div>
            <p className="text-lg font-bold">{profileViews}</p>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <Users className="h-3.5 w-3.5" />
              <span className="text-[10px] font-bold uppercase">কাস্টমার</span>
            </div>
            <p className="text-lg font-bold">{totalReviews + 5}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
