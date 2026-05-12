import React from "react";
import AdminPageHeader from "@/src/components/admin/AdminPageHeader";
import AdminDataTable from "@/src/components/admin/AdminDataTable";
import AdminActionMenu from "@/src/components/admin/AdminActionMenu";
import StatusBadge from "@/src/components/common/StatusBadge";
import { adminReviews } from "@/src/data/adminData";
import { Eye, CheckCircle, XCircle, Trash2, Star } from "lucide-react";

export default function AdminReviewsPage() {
  const columns = [
    { header: "রিভিউদাতা", accessorKey: "reviewer" },
    { header: "টার্গেট প্রোফাইল", accessorKey: "target" },
    { 
      header: "রেটিং", 
      accessorKey: "rating",
      render: (row: any) => (
        <div className="flex items-center gap-0.5 text-amber-500 font-bold">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className={`h-3 w-3 ${i < row.rating ? "fill-amber-500" : "text-slate-200"}`} />
          ))}
          <span className="ml-1 text-xs">{row.rating}</span>
        </div>
      )
    },
    { 
      header: "রিভিউ টেক্সট", 
      accessorKey: "text",
      render: (row: any) => <p className="max-w-xs truncate text-xs text-slate-500">{row.text}</p>
    },
    { header: "তারিখ", accessorKey: "date" },
    { 
      header: "অবস্থা", 
      accessorKey: "status",
      render: (row: any) => <StatusBadge status={row.status === "প্রকাশিত" ? "active" : "pending"} />
    },
    { 
      header: "অ্যাকশন", 
      accessorKey: "id",
      render: (row: any) => (
        <AdminActionMenu actions={[
          { label: "বিস্তারিত", icon: Eye, onClick: () => console.log("Detail", row.id) },
          { label: "প্রকাশ করুন", icon: CheckCircle, onClick: () => console.log("Publish", row.id), variant: "success" },
          { label: "লুকান", icon: XCircle, onClick: () => console.log("Hide", row.id), variant: "warning" },
          { label: "ডিলিট", icon: Trash2, onClick: () => console.log("Delete", row.id), variant: "destructive" },
        ]} />
      )
    },
  ];

  return (
    <div className="space-y-8 pb-12">
      <AdminPageHeader 
        title="রিভিউ ব্যবস্থাপনা" 
        description="ব্যবহারকারীদের দেওয়া রেটিং ও রিভিউগুলো মডারেশন করুন।"
      />

      <AdminDataTable 
        title="রিভিউ তালিকা"
        columns={columns}
        data={adminReviews}
      />
    </div>
  );
}
