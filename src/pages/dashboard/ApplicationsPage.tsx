import React from "react";
import DashboardPageHeader from "@/src/components/dashboard/DashboardPageHeader";
import DashboardDataTable from "@/src/components/dashboard/DashboardDataTable";
import StatusBadge from "@/src/components/common/StatusBadge";
import { userApplications } from "@/src/data/userDashboardData";
import { Button } from "@/src/components/ui/button";
import ApplicationCard from "@/src/components/dashboard/ApplicationCard";

export default function ApplicationsPage() {
  const applicationColumns = [
    { header: "পদের নাম", accessorKey: "jobTitle" },
    { header: "প্রতিষ্ঠান", accessorKey: "company" },
    { header: "এলাকা", accessorKey: "location" },
    { header: "আবেদনের তারিখ", accessorKey: "date" },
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
        title="আমার আবেদনসমূহ" 
        description="আপনি যেসব চাকরিতে আবেদন করেছেন সেগুলোর অবস্থা দেখুন।"
      />

      <div className="hidden md:block">
        <DashboardDataTable 
          title="আবেদন তালিকা"
          columns={applicationColumns}
          data={userApplications}
          emptyTitle="এখনো কোনো আবেদন নেই"
          emptyDescription="আপনার পছন্দের চাকরিতে আবেদন করুন।"
          actionButton={{ text: "কাজ খুঁজুন", link: "/jobs" }}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 md:hidden">
        {userApplications.map((app) => (
          <ApplicationCard key={app.id} application={app} />
        ))}
      </div>
    </div>
  );
}
