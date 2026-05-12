import React, { useState } from "react";
import AdminPageHeader from "@/src/components/admin/AdminPageHeader";
import AdminDataTable from "@/src/components/admin/AdminDataTable";
import AdminActionMenu from "@/src/components/admin/AdminActionMenu";
import AdminConfirmDialog from "@/src/components/admin/AdminConfirmDialog";
import AdminStatusBadge from "@/src/components/admin/AdminStatusBadge";
import { adminUsers } from "@/src/data/adminData";
import { Eye, ShieldBan, UserCheck, Edit, Trash2 } from "lucide-react";

export default function AdminUsersPage() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);

  const handleDelete = (user: any) => {
    setSelectedUser(user);
    setIsOpen(true);
  };

  const columns = [
    { header: "নাম", accessorKey: "name" },
    { header: "ফোন", accessorKey: "phone" },
    { header: "ইমেইল", accessorKey: "email" },
    { header: "ধরন", accessorKey: "role" },
    { header: "এলাকা", accessorKey: "location" },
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
          { label: row.status === "সক্রিয়" ? "ব্লক করুন" : "আনব্লক করুন", icon: ShieldBan, onClick: () => console.log("Block", row.id), variant: "destructive" },
          { label: "এডিট", icon: Edit, onClick: () => console.log("Edit", row.id) },
          { label: "ডিলিট", icon: Trash2, onClick: () => handleDelete(row), variant: "destructive" },
        ]} />
      )
    },
  ];

  return (
    <div className="space-y-8 pb-12">
      <AdminPageHeader 
        title="ব্যবহারকারী ব্যবস্থাপনা" 
        description="প্ল্যাটফর্মের সকল ব্যবহারকারী দেখুন, খুঁজুন এবং পরিচালনা করুন।"
        actionText="নতুন ইউজার যোগ"
        onAction={() => console.log("Add User")}
      />

      <AdminDataTable 
        title="ইউজার তালিকা"
        columns={columns}
        data={adminUsers}
      />

      <AdminConfirmDialog 
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onConfirm={() => {
          console.log("Deleted", selectedUser?.id);
          setIsOpen(false);
        }}
        title={`${selectedUser?.name} কে ডিলিট করতে চান?`}
        description="এই ইউজারকে ডিলিট করলে তার সকল তথ্য ও পোস্ট প্ল্যাটফর্ম থেকে চিরতরে মুছে যাবে।"
      />
    </div>
  );
}
