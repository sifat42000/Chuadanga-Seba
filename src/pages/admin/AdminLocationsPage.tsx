import React from "react";
import AdminPageHeader from "@/src/components/admin/AdminPageHeader";
import AdminDataTable from "@/src/components/admin/AdminDataTable";
import AdminActionMenu from "@/src/components/admin/AdminActionMenu";
import StatusBadge from "@/src/components/common/StatusBadge";
import { adminLocations } from "@/src/data/adminData";
import { Edit, Trash2, MapPin } from "lucide-react";

export default function AdminLocationsPage() {
  const columns = [
    { header: "এলাকার নাম", accessorKey: "name" },
    { header: "ধরন", accessorKey: "type" },
    { header: "উপজেলা/প্যারেন্ট", accessorKey: "parent" },
    { header: "মোট পোস্ট", accessorKey: "totalPosts" },
    { 
      header: "অবস্থা", 
      accessorKey: "status",
      render: (row: any) => <StatusBadge status={row.status === "সক্রিয়" ? "active" : "inactive"} />
    },
    { 
      header: "অ্যাকশন", 
      accessorKey: "id",
      render: (row: any) => (
        <AdminActionMenu actions={[
          { label: "এডিট", icon: Edit, onClick: () => console.log("Edit", row.id) },
          { label: "ডিলিট", icon: Trash2, onClick: () => console.log("Delete", row.id), variant: "destructive" },
        ]} />
      )
    },
  ];

  return (
    <div className="space-y-8 pb-12">
      <AdminPageHeader 
        title="এলাকা ব্যবস্থাপনা" 
        description="চুয়াডাঙ্গা জেলার সকল উপজেলা ও লোকাল এরিয়াগুলো পরিচালনা করুন।"
        actionText="নতুন এলাকা যোগ"
        onAction={() => console.log("Add Location")}
      />

      <AdminDataTable 
        title="এলাকা তালিকা"
        columns={columns}
        data={adminLocations}
      />
    </div>
  );
}
