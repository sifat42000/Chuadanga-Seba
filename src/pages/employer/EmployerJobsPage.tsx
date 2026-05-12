import React from "react";
import DashboardPageHeader from "@/src/components/dashboard/DashboardPageHeader";
import EmployerJobCard from "@/src/components/dashboard/EmployerJobCard";
import DashboardDataTable from "@/src/components/dashboard/DashboardDataTable";
import StatusBadge from "@/src/components/common/StatusBadge";
import { employerJobsList } from "@/src/data/employerDashboardData";
import { Button } from "@/src/components/ui/button";

export default function EmployerJobsPage() {
  const jobColumns = [
    { header: "পদের নাম", accessorKey: "title" },
    { header: "ক্যাটাগরি", accessorKey: "category" },
    { header: "এলাকা", accessorKey: "location" },
    { header: "আবেদন", accessorKey: "applications", render: (row: any) => <span className="font-bold">{row.applications} জন</span> },
    { header: "শেষ তারিখ", accessorKey: "deadline" },
    { 
      header: "অবস্থা", 
      accessorKey: "status",
      render: (row: any) => <StatusBadge status={row.status} />
    },
    { 
      header: "অ্যাকশন", 
      accessorKey: "id",
      render: () => (
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" className="text-primary h-8 px-2">এডিট</Button>
          <Button variant="ghost" size="sm" className="text-primary h-8 px-2 font-bold">আবেদন</Button>
        </div>
      )
    },
  ];

  return (
    <div className="space-y-8 pb-12">
      <DashboardPageHeader 
        title="আমার চাকরির পোস্ট" 
        description="আপনার প্রতিষ্ঠানের চাকরির বিজ্ঞপ্তিগুলো দেখুন ও পরিচালনা করুন।"
        actionText="চাকরি পোস্ট করুন"
        actionLink="/post-job"
      />

      <div className="hidden md:block">
        <DashboardDataTable 
          title="পোস্ট করা চাকরি তালিকা"
          columns={jobColumns}
          data={employerJobsList}
          emptyTitle="এখনো কোনো চাকরির পোস্ট নেই"
          emptyDescription="আপনার প্রতিষ্ঠানের জন্য নতুন চাকরির বিজ্ঞপ্তি পোস্ট করুন।"
          actionButton={{ text: "চাকরি পোস্ট করুন", link: "/post-job" }}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 md:hidden">
        {employerJobsList.map((job) => (
          <EmployerJobCard key={job.id} job={job} />
        ))}
      </div>
    </div>
  );
}
