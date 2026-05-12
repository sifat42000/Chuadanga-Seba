import React from "react";
import AdminPageHeader from "@/src/components/admin/AdminPageHeader";
import AdminDataTable from "@/src/components/admin/AdminDataTable";
import AdminActionMenu from "@/src/components/admin/AdminActionMenu";
import AdminStatCard from "@/src/components/admin/AdminStatCard";
import { adminPayments } from "@/src/data/adminData";
import { Eye, CheckCircle, XCircle, FileText } from "lucide-react";
import { Badge } from "@/src/components/ui/badge";

export default function AdminPaymentsPage() {
  const columns = [
    { header: "গ্রাহক", accessorKey: "customer" },
    { header: "প্যাকেজ", accessorKey: "package" },
    { header: "পরিমাণ", accessorKey: "amount" },
    { header: "মাধ্যম", accessorKey: "method" },
    { header: "তারিখ", accessorKey: "date" },
    { 
      header: "অবস্থা", 
      accessorKey: "status",
      render: (row: any) => (
        <Badge className={`font-black text-[10px] uppercase ${row.status === "সফল" ? "bg-emerald-500" : "bg-amber-500"}`}>
          {row.status}
        </Badge>
      )
    },
    { 
      header: "অ্যাকশন", 
      accessorKey: "id",
      render: (row: any) => (
        <AdminActionMenu actions={[
          { label: "ডিটেইলস", icon: Eye, onClick: () => console.log("Detail", row.id) },
          { label: "অনুমোদন করুন", icon: CheckCircle, onClick: () => console.log("Approve", row.id), variant: "success" },
          { label: "বাতিল করুন", icon: XCircle, onClick: () => console.log("Reject", row.id), variant: "destructive" },
          { label: "ইনভয়েস", icon: FileText, onClick: () => console.log("Invoice", row.id) },
        ]} />
      )
    },
  ];

  return (
    <div className="space-y-8 pb-12">
      <AdminPageHeader 
        title="পেমেন্ট ব্যবস্থাপনা" 
        description="প্ল্যাটফর্মের সকল আয় ও লেনদেন ট্র্যাকিং করুন।"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <AdminStatCard title="আজকের আয়" value="৳৫,০০০" description="গতকালের তুলনায় +৫%" icon="Banknote" trend="up" variant="primary" />
        <AdminStatCard title="এই মাসের আয়" value="৳৮৫,০০০" description="টার্গেট ৳১,০০,০০০" icon="TrendingUp" trend="up" variant="success" />
        <AdminStatCard title="অপেক্ষমাণ পেমেন্ট" value="৳৮,৪০০" description="১০টি ট্রানজেকশন" icon="Clock" variant="warning" />
      </div>

      <AdminDataTable 
        title=" লেনদেন তালিকা"
        columns={columns}
        data={adminPayments}
      />
    </div>
  );
}
