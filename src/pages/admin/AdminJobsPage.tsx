import React, { useState } from "react";
import AdminPageHeader from "@/src/components/admin/AdminPageHeader";
import AdminDataTable from "@/src/components/admin/AdminDataTable";
import AdminActionMenu from "@/src/components/admin/AdminActionMenu";
import AdminStatusBadge from "@/src/components/admin/AdminStatusBadge";
import { adminJobs } from "@/src/data/adminData";
import { Eye, CheckCircle, XCircle, Star, Trash2 } from "lucide-react";

export default function AdminJobsPage() {
  const columns = [
    { header: "পদের নাম", accessorKey: "title" },
    { header: "প্রতিষ্ঠান", accessorKey: "companyName" },
    { header: "ক্যাটাগরি", accessorKey: "category" },
    { header: "বেতন", accessorKey: "salary" },
    { header: "শেষ তারিখ", accessorKey: "deadline" },
    { 
      header: "অবস্থা", 
      accessorKey: "status",
      render: (row: any) => <AdminStatusBadge status={row.status} />
    },
    { 
      header: "অ্যাকশন", 
      accessorKey: "id",
      render: (row: any) => (
        <AdminActionMenu actions={[
          { label: "বিস্তারিত", icon: Eye, onClick: () => console.log("Detail", row.id) },
          { label: "অনুমোদন করুন", icon: CheckCircle, onClick: () => console.log("Approve", row.id), variant: "success" },
          { label: "বাতিল করুন", icon: XCircle, onClick: () => console.log("Reject", row.id), variant: "destructive" },
          { label: "ফিচার্ড করুন", icon: Star, onClick: () => console.log("Feature", row.id), variant: "warning" },
          { label: "ডিলিট", icon: Trash2, onClick: () => console.log("Delete", row.id), variant: "destructive" },
        ]} />
      )
    },
  ];

  return (
    <div className="space-y-8 pb-12">
      <AdminPageHeader 
        title="চাকরির পোস্ট ব্যবস্থাপনা" 
        description="প্ল্যাটফর্মের সকল চাকরির বিজ্ঞপ্তি যাচাই, অনুমোদন ও পরিচালনা করুন।"
        actionText="নতুন নিয়োগ"
        onAction={() => console.log("Admin Post Job")}
      />

      <AdminDataTable 
        title="চাকরি তালিকা"
        columns={columns}
        data={adminJobs}
      />
    </div>
  );
}
