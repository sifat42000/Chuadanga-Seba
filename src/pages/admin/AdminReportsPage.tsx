import React from "react";
import AdminPageHeader from "@/src/components/admin/AdminPageHeader";
import AdminDataTable from "@/src/components/admin/AdminDataTable";
import AdminActionMenu from "@/src/components/admin/AdminActionMenu";
import { adminReports } from "@/src/data/adminData";
import { Eye, CheckCircle, XCircle, ShieldAlert } from "lucide-react";
import { Badge } from "@/src/components/ui/badge";

export default function AdminReportsPage() {
  const columns = [
    { header: "রিপোর্ট টাইপ", accessorKey: "type" },
    { header: "অভিযুক্ত", accessorKey: "target" },
    { header: "অভিযোগকারী", accessorKey: "reporter" },
    { header: "কারণ", accessorKey: "reason" },
    { header: "তারিখ", accessorKey: "date" },
    { 
      header: "অবস্থা", 
      accessorKey: "status",
      render: (row: any) => (
        <Badge variant={row.status === "নতুন" ? "destructive" : "secondary"} className="font-black text-[10px] uppercase">
          {row.status}
        </Badge>
      )
    },
    { 
      header: "অ্যাকশন", 
      accessorKey: "id",
      render: (row: any) => (
        <AdminActionMenu actions={[
          { label: "বিস্তারিত", icon: Eye, onClick: () => console.log("Detail", row.id) },
          { label: "সমাধান হয়েছে", icon: CheckCircle, onClick: () => console.log("Resolved", row.id), variant: "success" },
          { label: "ভুয়া রিপোর্ট", icon: XCircle, onClick: () => console.log("False Report", row.id), variant: "destructive" },
          { label: "অ্যাকশন নিন (ব্লক/ব্যান)", icon: ShieldAlert, onClick: () => console.log("Action", row.id), variant: "destructive" },
        ]} />
      )
    },
  ];

  return (
    <div className="space-y-8 pb-12">
      <AdminPageHeader 
        title="রিপোর্ট ব্যবস্থাপনা" 
        description="ভুয়া প্রোফাইল ও স্প্যাম সংক্রান্ত রিপোর্টগুলো দ্রুত সমাধান করুন।"
        badges={["{adminReports.length} ঝুলে আছে"]}
      />

      <AdminDataTable 
        title="রিপোর্ট তালিকা"
        columns={columns}
        data={adminReports}
      />
    </div>
  );
}
