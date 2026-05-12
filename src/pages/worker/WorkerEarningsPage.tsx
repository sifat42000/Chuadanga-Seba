import React from "react";
import DashboardPageHeader from "@/src/components/dashboard/DashboardPageHeader";
import EarningsSummaryCard from "@/src/components/dashboard/EarningsSummaryCard";
import DashboardDataTable from "@/src/components/dashboard/DashboardDataTable";
import StatusBadge from "@/src/components/common/StatusBadge";
import { workerEarnings } from "@/src/data/workerDashboardData";

export default function WorkerEarningsPage() {
  const earningColumns = [
    { header: "তারিখ", accessorKey: "date" },
    { header: "সার্ভিস", accessorKey: "service" },
    { header: "গ্রাহক", accessorKey: "customer" },
    { header: "পরিমাণ", accessorKey: "amount", render: (row: any) => <span className="font-bold text-primary">{row.amount}</span> },
    { 
      header: "অবস্থা", 
      accessorKey: "status",
      render: (row: any) => <StatusBadge status={row.status} />
    },
  ];

  return (
    <div className="space-y-8 pb-12">
      <DashboardPageHeader 
        title="আয়ের সারাংশ" 
        description="আপনার সার্ভিস থেকে পাওয়া আনুমানিক আয় ও পেমেন্ট প্যাকেজ দেখুন।"
      />

      <EarningsSummaryCard 
        monthly="৳৭,২০০"
        total="৳৩২,৫০০"
        completedTasks={38}
      />

      <DashboardDataTable 
        title="সাম্প্রতিক লেনদেন"
        columns={earningColumns}
        data={workerEarnings}
        emptyTitle="এখনো কোনো লেনদেন নেই"
        emptyDescription="কাজ সম্পন্ন করার পর এখানে আয়ের তথ্য দেখতে পাবেন।"
      />
    </div>
  );
}
