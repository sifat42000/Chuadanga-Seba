import React from "react";
import DashboardPageHeader from "@/src/components/dashboard/DashboardPageHeader";
import DashboardDataTable from "@/src/components/dashboard/DashboardDataTable";
import StatusBadge from "@/src/components/common/StatusBadge";
import { employerApplicationsList } from "@/src/data/employerDashboardData";
import { Button } from "@/src/components/ui/button";
import { Search, Filter, Phone, MessageSquare } from "lucide-react";
import { Input } from "@/src/components/ui/input";

export default function EmployerApplicationsPage() {
  const applicationColumns = [
    { header: "আবেদনকারী", accessorKey: "applicantName" },
    { header: "পদের নাম", accessorKey: "jobTitle" },
    { header: "অভিজ্ঞতা", accessorKey: "experience" },
    { header: "শিক্ষা", accessorKey: "education" },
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
          <Button variant="outline" size="icon" className="h-8 w-8 rounded-lg text-primary"><Phone className="h-3.5 w-3.5" /></Button>
          <Button variant="outline" size="sm" className="h-8 rounded-lg px-2 text-xs">বিস্তারিত</Button>
          <Button variant="outline" size="sm" className="h-8 rounded-lg px-2 text-xs text-emerald-600 border-emerald-100">শর্টলিস্ট</Button>
        </div>
      )
    },
  ];

  return (
    <div className="space-y-8 pb-12">
      <DashboardPageHeader 
        title="প্রাপ্ত আবেদনসমূহ" 
        description="আপনার চাকরির পোস্টে প্রাপ্ত আবেদনকারীদের তথ্য দেখুন এবং যোগাযোগ করুন।"
      />

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="আবেদনকারী বা পদের নাম দিয়ে খুঁজুন..." className="pl-10 rounded-xl" />
        </div>
        <Button variant="outline" className="rounded-xl gap-2">
          <Filter className="h-4 w-4" />
          ফিল্টার
        </Button>
      </div>

      <DashboardDataTable 
        title="আবেদন তালিকা"
        columns={applicationColumns}
        data={employerApplicationsList}
        emptyTitle="এখনো কোনো আবেদন নেই"
        emptyDescription="বিজ্ঞপ্তির প্রচার বাড়িয়ে দিন বেশি আবেদন পেতে।"
      />
    </div>
  );
}
