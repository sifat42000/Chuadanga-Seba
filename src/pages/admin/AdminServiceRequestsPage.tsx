import React from "react";
import AdminPageHeader from "@/src/components/admin/AdminPageHeader";
import AdminDataTable from "@/src/components/admin/AdminDataTable";
import AdminActionMenu from "@/src/components/admin/AdminActionMenu";
import AdminStatusBadge from "@/src/components/admin/AdminStatusBadge";
import { adminServiceRequests } from "@/src/data/adminData";
import { Eye, CheckCircle, XCircle, Trash2 } from "lucide-react";

export default function AdminServiceRequestsPage() {
  const columns = [
    { header: "শিরোনাম", accessorKey: "title" },
    { header: "ক্যাটাগরি", accessorKey: "category" },
    { header: "গ্রাহক", accessorKey: "customer" },
    { header: "এলাকা", accessorKey: "location" },
    { header: "বাজেট", accessorKey: "budget" },
    { header: "জরুরি অবস্থা", accessorKey: "urgency" },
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
          { label: "অনুমোদন", icon: CheckCircle, onClick: () => console.log("Approve", row.id), variant: "success" },
          { label: "বাতিল", icon: XCircle, onClick: () => console.log("Reject", row.id), variant: "destructive" },
          { label: "ডিলিট", icon: Trash2, onClick: () => console.log("Delete", row.id), variant: "destructive" },
        ]} />
      )
    },
  ];

  return (
    <div className="space-y-8 pb-12">
      <AdminPageHeader 
        title="সার্ভিস অনুরোধ ব্যবস্থাপনা" 
        description="গ্রাহকদের পোস্ট করা সার্ভিস অনুরোধগুলো যাচাই ও পরিচালনা করুন।"
      />

      <AdminDataTable 
        title="অনুরোধ তালিকা"
        columns={columns}
        data={adminServiceRequests}
      />
    </div>
  );
}
