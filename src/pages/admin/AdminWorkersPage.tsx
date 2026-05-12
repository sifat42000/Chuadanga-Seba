import React, { useState } from "react";
import AdminPageHeader from "@/src/components/admin/AdminPageHeader";
import AdminDataTable from "@/src/components/admin/AdminDataTable";
import AdminActionMenu from "@/src/components/admin/AdminActionMenu";
import AdminConfirmDialog from "@/src/components/admin/AdminConfirmDialog";
import AdminStatusBadge from "@/src/components/admin/AdminStatusBadge";
import { adminWorkers } from "@/src/data/adminData";
import { Eye, CheckCircle, XCircle, Star, ShieldBan } from "lucide-react";
import { Badge } from "@/src/components/ui/badge";

export default function AdminWorkersPage() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedWorker, setSelectedWorker] = useState<any>(null);

  const handleVerify = (worker: any) => {
    setSelectedWorker(worker);
    setIsOpen(true);
  };

  const columns = [
    { header: "প্রোভাইডার নাম", accessorKey: "name" },
    { header: "ক্যাটাগরি", accessorKey: "category" },
    { header: "এলাকা", accessorKey: "location" },
    { 
      header: "ভেরিফিকেশন", 
      accessorKey: "verification",
      render: (row: any) => (
        <Badge variant="outline" className={`font-black text-[10px] uppercase px-2 ${row.verification === "ভেরিফায়েড" ? "border-teal-200 text-teal-600 bg-teal-50" : "border-slate-200 text-slate-400"}`}>
          {row.verification}
        </Badge>
      )
    },
    { 
      header: "রেটিং", 
      accessorKey: "rating",
      render: (row: any) => (
        <div className="flex items-center gap-1 font-black text-amber-500">
          <Star className="h-3.5 w-3.5 fill-amber-500" />
          {row.rating}
        </div>
      )
    },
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
          { label: "প্রোফাইল দেখুন", icon: Eye, onClick: () => console.log("Detail", row.id) },
          { label: "অনুমোদন করুন", icon: CheckCircle, onClick: () => handleVerify(row), variant: "success" },
          { label: "বাতিল করুন", icon: XCircle, onClick: () => console.log("Reject", row.id), variant: "destructive" },
          { label: "ফিচার্ড করুন", icon: Star, onClick: () => console.log("Feature", row.id), variant: "warning" },
          { label: "ব্লক করুন", icon: ShieldBan, onClick: () => console.log("Block", row.id), variant: "destructive" },
        ]} />
      )
    },
  ];

  return (
    <div className="space-y-8 pb-12">
      <AdminPageHeader 
        title="সার্ভিস প্রোভাইডার ব্যবস্থাপনা" 
        description="চুয়াডাঙ্গার সার্ভিস প্রোভাইডারদের প্রোফাইল যাচাই, অনুমোদন ও পরিচালনা করুন।"
        badges={["মডারেটর ভিউ"]}
      />

      <AdminDataTable 
        title="প্রোভাইডার তালিকা"
        columns={columns}
        data={adminWorkers}
      />

      <AdminConfirmDialog 
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onConfirm={() => {
          console.log("Verified", selectedWorker?.id);
          setIsOpen(false);
        }}
        title="প্রোফাইল অনুমোদন করুন"
        description={`${selectedWorker?.name} এর প্রোফাইলটি কি পাবলিক করার জন্য অনুমোদন করতে চান?`}
        confirmText="হ্যাঁ, অনুমোদন করুন"
        variant="default"
      />
    </div>
  );
}
