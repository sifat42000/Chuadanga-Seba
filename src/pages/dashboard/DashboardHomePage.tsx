import React from "react";
import DashboardPageHeader from "@/src/components/dashboard/DashboardPageHeader";
import DashboardStatCard from "@/src/components/dashboard/DashboardStatCard";
import DashboardQuickActions from "@/src/components/dashboard/DashboardQuickActions";
import DashboardDataTable from "@/src/components/dashboard/DashboardDataTable";
import StatusBadge from "@/src/components/common/StatusBadge";
import { userStats } from "@/src/data/dashboardStats";
import { userRecentPosts, userApplications } from "@/src/data/userDashboardData";
import { ShieldAlert, Lightbulb, ArrowRight } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Link } from "react-router-dom";

export default function DashboardHomePage() {
  const quickActions = [
    { label: "সার্ভিস অনুরোধ পোস্ট করুন", link: "/post-service-need", icon: "PlusCircle" },
    { label: "সার্ভিস খুঁজুন", link: "/services", icon: "Search" },
    { label: "কাজ খুঁজুন", link: "/jobs", icon: "Briefcase" },
    { label: "প্রোফাইল আপডেট করুন", link: "/dashboard/profile", icon: "UserCog" },
  ];

  const postColumns = [
    { header: "শিরোনাম", accessorKey: "title" },
    { header: "ক্যাটাগরি", accessorKey: "category" },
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
        <Button variant="ghost" size="sm" className="text-primary h-8 px-2">
          দেখুন
        </Button>
      )
    },
  ];

  const applicationColumns = [
    { header: "পদের নাম", accessorKey: "jobTitle" },
    { header: "প্রতিষ্ঠান", accessorKey: "company" },
    { 
      header: "অবস্থা", 
      accessorKey: "status",
      render: (row: any) => <StatusBadge status={row.status} />
    },
  ];

  return (
    <div className="space-y-8 pb-12">
      <DashboardPageHeader 
        title="আমার ড্যাশবোর্ড" 
        description="আপনার প্রয়োজনীয় তথ্য, পোস্ট ও কার্যক্রম এক জায়গা থেকে পরিচালনা করুন।"
        badges={["সাধারণ ব্যবহারকারী", "চুয়াডাঙ্গা সদর"]}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {userStats.map((stat) => (
          <DashboardStatCard 
            key={stat.id}
            title={stat.title}
            value={stat.value}
            description={stat.description}
            icon={stat.icon}
            trend={stat.trend}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <DashboardDataTable 
            title="সাম্প্রতিক সার্ভিস অনুরোধ"
            columns={postColumns}
            data={userRecentPosts}
            emptyTitle="এখনো কোনো পোস্ট নেই"
            emptyDescription="আপনার প্রয়োজনীয় সার্ভিস অনুরোধ পোস্ট করুন।"
            actionButton={{ text: "সার্ভিস অনুরোধ পোস্ট করুন", link: "/post-service-need" }}
          />

          <DashboardDataTable 
            title="চাকরির আবেদনসমূহ"
            columns={applicationColumns}
            data={userApplications}
            emptyTitle="এখনো কোনো আবেদন নেই"
            emptyDescription="আপনার পছন্দের চাকরিতে আবেদন করুন।"
            actionButton={{ text: "কাজ খুঁজুন", link: "/jobs" }}
          />
        </div>

        <div className="space-y-6">
          <DashboardQuickActions actions={quickActions} />

          <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200">
            <h4 className="font-bold text-amber-900 flex items-center gap-2 mb-3">
              <ShieldAlert className="h-4 w-4 text-amber-600" />
              নিরাপত্তা পরামর্শ
            </h4>
            <p className="text-xs text-amber-800 leading-relaxed">
              সার্ভিস নেওয়ার আগে সার্ভিস প্রোভাইডারের পরিচয়, অভিজ্ঞতা ও খরচ নিজ দায়িত্বে যাচাই করুন। কাজের পর পেমেন্ট করার চেষ্টা করুন।
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-primary/5 border border-primary/10">
            <h4 className="font-bold text-primary flex items-center gap-2 mb-3">
              <Lightbulb className="h-4 w-4 text-primary fill-primary/10" />
              টিপস
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed italic">
              "পরিপূর্ণ প্রোফাইল থাকলে দ্রুত সার্ভিস প্রোভাইডারদের সাড়া পাওয়ার সম্ভাবনা থাকে।"
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
