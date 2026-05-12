import React from "react";
import DashboardPageHeader from "@/src/components/dashboard/DashboardPageHeader";
import DashboardStatCard from "@/src/components/dashboard/DashboardStatCard";
import DashboardQuickActions from "@/src/components/dashboard/DashboardQuickActions";
import DashboardDataTable from "@/src/components/dashboard/DashboardDataTable";
import WorkerPerformanceCard from "@/src/components/dashboard/WorkerPerformanceCard";
import StatusBadge from "@/src/components/common/StatusBadge";
import { workerStats } from "@/src/data/dashboardStats";
import { workerRequests, workerReviewsList } from "@/src/data/workerDashboardData";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import { Link } from "react-router-dom";
import ReviewCard from "@/src/components/dashboard/ReviewCard";
import { CheckCircle2, AlertTriangle } from "lucide-react";

export default function WorkerDashboardPage() {
  const quickActions = [
    { label: "সার্ভিস প্রোফাইল দেখুন", link: "/services", icon: "Eye" },
    { label: "প্রোফাইল আপডেট করুন", link: "/worker-dashboard/profile", icon: "UserCog" },
    { label: "অনুরোধ দেখুন", link: "/worker-dashboard/service-requests", icon: "Bell" },
    { label: "রিভিউ দেখুন", link: "/worker-dashboard/reviews", icon: "Star" },
  ];

  const requestColumns = [
    { header: "গ্রাহক", accessorKey: "customerName" },
    { header: "সার্ভিস", accessorKey: "service" },
    { header: "এলাকা", accessorKey: "location" },
    { 
      header: "অবস্থা", 
      accessorKey: "status",
      render: (row: any) => <StatusBadge status={row.status} />
    },
    { 
      header: "অ্যাকশন", 
      accessorKey: "id",
      render: () => (
        <Button variant="ghost" size="sm" className="text-primary h-8 px-2">বিস্তারিত</Button>
      )
    },
  ];

  return (
    <div className="space-y-8 pb-12">
      <DashboardPageHeader 
        title="সার্ভিস প্রোভাইডার ড্যাশবোর্ড" 
        description="আপনার সার্ভিস প্রোফাইল, অনুরোধ, রিভিউ ও কাজের কার্যক্রম পরিচালনা করুন।"
        badges={["ভেরিফায়েড প্রোভাইডার", "ইলেকট্রিশিয়ান"]}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {workerStats.map((stat) => (
          <DashboardStatCard 
            key={stat.id}
            title={stat.title}
            value={stat.value}
            description={stat.description}
            icon={stat.icon}
            trend={stat.trend}
            variant={stat.title === "গড় রেটিং" ? "warning" : "default"}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="p-6 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-800 text-white shadow-lg relative overflow-hidden">
            <CheckCircle2 className="absolute -right-4 -bottom-4 h-32 w-32 opacity-10" />
            <div className="relative z-10">
              <h3 className="text-xl font-bold mb-2">আপনার প্রোফাইল এখন দৃশ্যমান!</h3>
              <p className="text-sm opacity-90 mb-6 max-w-md">গ্রাহকরা আপনার প্রোফাইল দেখতে পাচ্ছেন এবং আপনাকে কাজের জন্য ডাকতে পারেন। নিয়মিত প্রোফাইল আপডেট রাখুন।</p>
              <div className="flex gap-4">
                <Button variant="secondary" size="sm" asChild className="rounded-full">
                  <Link to="/worker-dashboard/profile">প্রোফাইল এডিট করুন</Link>
                </Button>
                <Button variant="ghost" size="sm" className="text-white hover:bg-white/10 rounded-full">পাবলিক ভিউ দেখুন</Button>
              </div>
            </div>
          </div>

          <DashboardDataTable 
            title="সাম্প্রতিক সার্ভিস অনুরোধ"
            columns={requestColumns}
            data={workerRequests}
            emptyTitle="নতুন কোনো অনুরোধ নেই"
            emptyDescription="গ্রাহকদের অনুরোধের জন্য অপেক্ষা করুন।"
            actionButton={{ text: "সব অনুরোধ দেখুন", link: "/worker-dashboard/service-requests" }}
          />

          <div className="space-y-4">
            <h4 className="font-bold text-lg px-2">সাম্প্রতিক রিভিউ</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {workerReviewsList.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <WorkerPerformanceCard 
            rating={4.9}
            totalReviews={25}
            profileViews={1240}
            completionRate={98}
          />
          
          <DashboardQuickActions actions={quickActions} />

          <div className="p-5 rounded-2xl bg-rose-50 border border-rose-100">
            <h4 className="font-bold text-rose-900 flex items-center gap-2 mb-3">
              <AlertTriangle className="h-4 w-4 text-rose-600" />
              সতর্কতা
            </h4>
            <p className="text-xs text-rose-800 leading-relaxed italic">
              "গ্রাহকের সাথে যোগাযোগের সময় ভদ্রতা ও পেশাদার আচরণ বজায় রাখুন। সরাসরি পেমেন্ট নেওয়ার সময় সাবধানতা অবলম্বন করুন।"
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
