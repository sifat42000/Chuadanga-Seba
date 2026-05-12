import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Wallet, TrendingUp, Calendar, ArrowRight } from "lucide-react";
import { Button } from "@/src/components/ui/button";

interface EarningsSummaryCardProps {
  monthly: string;
  total: string;
  completedTasks: number;
}

export default function EarningsSummaryCard({ monthly, total, completedTasks }: EarningsSummaryCardProps) {
  return (
    <Card className="border-slate-200 shadow-sm overflow-hidden bg-white">
      <CardHeader className="bg-slate-50 pb-4 border-b border-slate-100">
        <CardTitle className="text-lg flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Wallet className="h-4 w-4 text-primary" />
            আয়ের সারাংশ
          </div>
          <Badge variant="outline" className="bg-emerald-50 text-emerald-600 border-emerald-100">লাইভ</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="space-y-1">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">এই মাসের আয়</p>
            <p className="text-2xl font-black text-primary">{monthly}</p>
            <div className="flex items-center gap-1 text-[10px] text-emerald-600 font-bold">
              <TrendingUp className="h-3 w-3" />
              +১২% বৃদ্ধি
            </div>
          </div>
          <div className="space-y-1">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">মোট আয়</p>
            <p className="text-2xl font-black text-foreground">{total}</p>
            <p className="text-[10px] text-muted-foreground">সব সময়ের সারাংশ</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">সম্পন্ন কাজ</p>
            <p className="text-2xl font-black text-foreground">{completedTasks}</p>
            <p className="text-[10px] text-muted-foreground">সফল ডেলিভারি</p>
          </div>
        </div>

        <div className="mt-8 p-4 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-orange-200 flex items-center justify-center">
              <Calendar className="h-5 w-5 text-orange-700" />
            </div>
            <div>
              <p className="text-sm font-bold text-orange-900 leading-tight">ফিচার্ড প্যাকেজ কিনুন</p>
              <p className="text-xs text-orange-700 mt-0.5">সবচেয়ে উপরে থাকুন, কাজ পান ৫ গুণ বেশি!</p>
            </div>
          </div>
          <Button size="sm" className="bg-orange-600 hover:bg-orange-700 text-white rounded-lg px-6 shrink-0 transition-all active:scale-95 shadow-sm">
            বিস্তারিত
          </Button>
        </div>

        <p className="text-[10px] text-muted-foreground mt-4 italic text-center">
          * এটি একটি আনুমানিক হিসাব। চূড়ান্ত আয়ের তথ্য বাস্তব লেনদেন অনুযায়ী পরিবর্তিত হতে পারে।
        </p>
      </CardContent>
    </Card>
  );
}

import { Badge } from "@/src/components/ui/badge";
