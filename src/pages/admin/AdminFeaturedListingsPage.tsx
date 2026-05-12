import React from "react";
import AdminPageHeader from "@/src/components/admin/AdminPageHeader";
import AdminDataTable from "@/src/components/admin/AdminDataTable";
import AdminActionMenu from "@/src/components/admin/AdminActionMenu";
import { adminFeaturedListings } from "@/src/data/adminData";
import { Edit, Trash2, Power, PowerOff, Star } from "lucide-react";
import { Badge } from "@/src/components/ui/badge";

export default function AdminFeaturedListingsPage() {
  const columns = [
    { header: "লিস্টিং নাম", accessorKey: "name" },
    { header: "টাইপ", accessorKey: "type" },
    { header: "প্যাকেজ", accessorKey: "package" },
    { header: "শুরু", accessorKey: "start" },
    { header: "শেষ", accessorKey: "end" },
    { 
      header: "অবস্থা", 
      accessorKey: "status",
      render: (row: any) => (
        <Badge className={`font-black text-[10px] uppercase ${row.status === "চলমান" ? "bg-emerald-500" : "bg-slate-400"}`}>
          {row.status}
        </Badge>
      )
    },
    { 
      header: "অ্যাকশন", 
      accessorKey: "id",
      render: (row: any) => (
        <AdminActionMenu actions={[
          { label: "এডিট", icon: Edit, onClick: () => console.log("Edit", row.id) },
          { label: row.status === "চলমান" ? "বন্ধ করুন" : "চালু করুন", icon: row.status === "চলমান" ? PowerOff : Power, onClick: () => console.log("Toggle", row.id) },
          { label: "ডিলিট", icon: Trash2, onClick: () => console.log("Delete", row.id), variant: "destructive" },
        ]} />
      )
    },
  ];

  return (
    <div className="space-y-8 pb-12">
      <AdminPageHeader 
        title="ফিচার্ড লিস্টিং ব্যবস্থাপনা" 
        description="প্রোফাইল ও চাকরির পোস্ট ফিচার্ড বা হাইলাইট করা নিয়ন্ত্রণ করুন।"
        actionText="নতুন ফিচার্ড লিস্টিং"
        onAction={() => console.log("Add Featured")}
      />

      <AdminDataTable 
        title="ফিচার্ড লিস্টিং"
        columns={columns}
        data={adminFeaturedListings}
      />
    </div>
  );
}
