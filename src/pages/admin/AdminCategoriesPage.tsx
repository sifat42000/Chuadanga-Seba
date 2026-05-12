import React, { useState } from "react";
import AdminPageHeader from "@/src/components/admin/AdminPageHeader";
import AdminDataTable from "@/src/components/admin/AdminDataTable";
import AdminActionMenu from "@/src/components/admin/AdminActionMenu";
import StatusBadge from "@/src/components/common/StatusBadge";
import { adminCategories } from "@/src/data/adminData";
import { Edit, Trash2, Power, PowerOff } from "lucide-react";
import * as Icons from "lucide-react";

export default function AdminCategoriesPage() {
  const columns = [
    { 
      header: "আইকন", 
      accessorKey: "icon",
      render: (row: any) => {
        const Icon = (Icons as any)[row.icon] || Icons.HelpCircle;
        return (
          <div className="h-10 w-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500">
            <Icon className="h-5 w-5" />
          </div>
        );
      }
    },
    { header: "ক্যাটাগরি নাম", accessorKey: "name" },
    { header: "ধরন", accessorKey: "type" },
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
          { label: row.status === "সক্রিয়" ? "নিষ্ক্রিয় করুন" : "সক্রিয় করুন", icon: row.status === "সক্রিয়" ? PowerOff : Power, onClick: () => console.log("Toggle Status", row.id) },
          { label: "ডিলিট", icon: Trash2, onClick: () => console.log("Delete", row.id), variant: "destructive" },
        ]} />
      )
    },
  ];

  return (
    <div className="space-y-8 pb-12">
      <AdminPageHeader 
        title="ক্যাটাগরি ব্যবস্থাপনা" 
        description="সার্ভিস ও চাকরির ক্যাটাগরিগুলো এখান থেকে নিয়ন্ত্রণ করুন।"
        actionText="নতুন ক্যাটাগরি"
        onAction={() => console.log("Add Category")}
      />

      <AdminDataTable 
        title="ক্যাটাগরি তালিকা"
        columns={columns}
        data={adminCategories}
      />
    </div>
  );
}
