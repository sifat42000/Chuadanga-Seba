import React from "react";
import DashboardPageHeader from "@/src/components/dashboard/DashboardPageHeader";
import ReviewCard from "@/src/components/dashboard/ReviewCard";
import { workerReviewsList } from "@/src/data/workerDashboardData";
import { Star } from "lucide-react";
import { Card, CardContent } from "@/src/components/ui/card";

export default function WorkerReviewsPage() {
  return (
    <div className="space-y-8 pb-12">
      <DashboardPageHeader 
        title="আমার রিভিউ" 
        description="গ্রাহকদের দেওয়া রেটিং ও রিভিউ দেখুন এবং আপনার সার্ভিসের মান উন্নত করুন।"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-1 border-slate-200 shadow-sm h-fit">
          <CardContent className="p-8 text-center space-y-4">
            <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-widest">গড় রেটিং</h3>
            <div className="flex flex-col items-center">
              <span className="text-6xl font-black text-foreground leading-none">৪.৯</span>
              <div className="flex items-center gap-1 mt-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-amber-400 fill-amber-400" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground mt-4">মোট ২৫টি রিভিউ থেকে প্রাপ্ত</p>
            </div>

            <div className="pt-6 space-y-3 w-full">
              {[5, 4, 3, 2, 1].map((star) => (
                <div key={star} className="flex items-center gap-3 text-xs">
                  <span className="w-4 font-bold">{star}</span>
                  <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${star >= 4 ? "bg-emerald-500" : star >= 3 ? "bg-amber-400" : "bg-rose-400"}`} 
                      style={{ width: star === 5 ? "85%" : star === 4 ? "10%" : "5%" }}
                    />
                  </div>
                  <span className="w-8 text-muted-foreground">{star === 5 ? "৮৫%" : star === 4 ? "১০%" : "৫%"}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="md:col-span-2 space-y-4">
          <h4 className="font-bold text-lg px-2">গ্রাহকদের মন্তব্যসমূহ</h4>
          <div className="grid grid-cols-1 gap-4">
            {workerReviewsList.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
