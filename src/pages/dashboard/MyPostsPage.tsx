import React from "react";
import DashboardPageHeader from "@/src/components/dashboard/DashboardPageHeader";
import DashboardDataTable from "@/src/components/dashboard/DashboardDataTable";
import StatusBadge from "@/src/components/common/StatusBadge";
import { userRecentPosts } from "@/src/data/userDashboardData";
import { Button } from "@/src/components/ui/button";

export default function MyPostsPage() {
  const postColumns = [
    { header: "শিরোনাম", accessorKey: "title" },
    { header: "ক্যাটাগরি", accessorKey: "category" },
    { header: "এলাকা", accessorKey: "location" },
    { 
      header: "অবস্থা", 
      accessorKey: "status",
      render: (row: any) => <StatusBadge status={row.status} />
    },
    { header: "তারিখ", accessorKey: "date" },
    { 
      header: "অ্যাকশন", 
      accessorKey: "id",
      render: () => (
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" className="text-primary h-8 px-2">এডিট</Button>
          <Button variant="ghost" size="sm" className="text-destructive h-8 px-2">বন্ধ করুন</Button>
        </div>
      )
    },
  ];

  return (
    <div className="space-y-8 pb-12">
      <DashboardPageHeader 
        title="আমার পোস্ট" 
        description="আপনার পোস্ট করা সার্ভিস অনুরোধগুলো দেখুন ও পরিচালনা করুন।"
        actionText="সার্ভিস অনুরোধ পোস্ট করুন"
        actionLink="/post-service-need"
      />

      <DashboardDataTable 
        title="আপনার পোস্টসমূহ"
        columns={postColumns}
        data={userRecentPosts}
        emptyTitle="এখনো কোনো পোস্ট নেই"
        emptyDescription="আপনার প্রয়োজনীয় সার্ভিস অনুরোধ পোস্ট করুন।"
        actionButton={{ text: "সার্ভিস অনুরোধ পোস্ট করুন", link: "/post-service-need" }}
      />
    </div>
  );
}
