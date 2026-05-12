import React from "react";
import DashboardPageHeader from "@/src/components/dashboard/DashboardPageHeader";
import ReviewCard from "@/src/components/dashboard/ReviewCard";
import { userReviews } from "@/src/data/userDashboardData";

export default function ReviewsPage() {
  return (
    <div className="space-y-8 pb-12">
      <DashboardPageHeader 
        title="আমার রিভিউ" 
        description="আপনার দেওয়া রেটিং ও রিভিউগুলো দেখুন।"
      />

      {userReviews.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {userReviews.map((review) => (
            <ReviewCard key={review.id} review={review} type="given" />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 border-dashed p-12 text-center">
          <p className="text-muted-foreground">আপনি এখনো কোনো রিভিউ দেননি।</p>
        </div>
      )}
    </div>
  );
}
