import React from "react";
import DashboardPageHeader from "@/src/components/dashboard/DashboardPageHeader";
import DashboardStatCard from "@/src/components/dashboard/DashboardStatCard";
import DashboardQuickActions from "@/src/components/dashboard/DashboardQuickActions";
import DashboardDataTable from "@/src/components/dashboard/DashboardDataTable";
import StatusBadge from "@/src/components/common/StatusBadge";
import { employerStats } from "@/src/data/dashboardStats";
import { employerJobsList, employerApplicationsList } from "@/src/data/employerDashboardData";
import { Building2, IndianRupee, Lightbulb, Users, ArrowRight } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Link } from "react-router-dom";

export default function EmployerDashboardPage() {
  const quickActions = [
    { label: "চাকরি পোস্ট করুন", link: "/post-job", icon: "Briefcase" },
    { label: "আবেদন দেখুন", link: "/employer-dashboard/applications", icon: "Users" },
    { label: "কোম্পানি প্রোফাইল আপডেট", link: "/employer-dashboard/company-profile", icon: "Building2" },
    { label: "সেটিংস", link: "/employer-dashboard/settings", icon: "Settings" },
  ];

  const jobColumns = [
    { header: "পদের নাম", accessorKey: "title" },
    { header: "আবেদন", accessorKey: "applications", render: (row: any) => <span className="font-bold">{row.applications}টি</span> },
    { header: "শেষ তারিখ", accessorKey: "deadline" },
    { 
      header: "অবস্থা", 
      accessorKey: "status",
      render: (row: any) => <StatusBadge status={row.status} />
    },
    { 
      header: "অ্যাকশন", 
      accessorKey: "id",
      render: () => (
        <Button variant="ghost" size="sm" className="text-primary h-8 px-2">আবেদন দেখুন</Button>
      )
    },
  ];

  return (
    <div className="space-y-8 pb-12">
      <DashboardPageHeader 
        title="নিয়োগদাতা ড্যাশবোর্ড" 
        description="আপনার চাকরির পোস্ট, আবেদনকারী ও কোম্পানি প্রোফাইল পরিচালনা করুন।"
        badges={["ভেরিফায়েড নিয়োগদাতা", "চুয়াডাঙ্গা সদর"]}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {employerStats.map((stat) => (
          <DashboardStatCard 
            key={stat.id}
            title={stat.title}
            value={stat.value}
            description={stat.description}
            icon={stat.icon}
            trend={stat.trend}
            variant={stat.title.includes("আবেদন") ? "primary" : "default"}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-slate-900 rounded-2xl p-8 text-white relative overflow-hidden shadow-xl">
             <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <h3 className="text-2xl font-bold mb-2">প্রতিষ্ঠান ভেরিফাই করুন</h3>
                  <p className="text-slate-400 max-w-sm text-sm">ভেরিফায়েড প্রতিষ্ঠানের চাকরির পোস্টে ৫ গুণ বেশি আবেদনকারী দ্রুত সারা দেয়। আজই আপনার ট্রেড লাইসেন্স দিয়ে ভেরিফিকেশন শুরু করুন।</p>
                </div>
                <Button className="bg-white text-slate-900 hover:bg-slate-100 rounded-full px-8 shrink-0">ভেরিফাই করুন</Button>
             </div>
             <Building2 className="absolute -right-8 -bottom-8 h-48 w-48 text-white/5 rotate-12" />
          </div>

          <DashboardDataTable 
            title="সাম্প্রতিক চাকরির পোস্ট"
            columns={jobColumns}
            data={employerJobsList}
            emptyTitle="এখনো কোনো পোস্ট নেই"
            emptyDescription="আপনার প্রতিষ্ঠানের জন্য নতুন কর্মী খুঁজতে চাকরির বিজ্ঞপ্তি দিন।"
            actionButton={{ text: "চাকরি পোস্ট করুন", link: "/post-job" }}
          />

          <div className="p-6 rounded-2xl bg-primary/5 border border-primary/20">
             <div className="flex items-center justify-between mb-4">
                <h4 className="font-bold text-lg text-primary">নতুন আবেদনকারী</h4>
                <Link to="/employer-dashboard/applications" className="text-xs font-bold flex items-center hover:underline">সব আবেদন দেখুন <ArrowRight className="ml-1 h-3 w-3" /></Link>
             </div>
             <div className="space-y-3">
                {employerApplicationsList.map(app => (
                  <div key={app.id} className="bg-white p-4 rounded-xl border border-slate-100 flex items-center justify-between gap-4">
                     <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-500">{app.applicantName.charAt(0)}</div>
                        <div>
                          <p className="text-sm font-bold">{app.applicantName}</p>
                          <p className="text-[10px] text-muted-foreground uppercase">{app.jobTitle}</p>
                        </div>
                     </div>
                     <StatusBadge status={app.status} />
                  </div>
                ))}
             </div>
          </div>
        </div>

        <div className="space-y-6">
          <DashboardQuickActions actions={quickActions} />

          <div className="p-6 rounded-2xl bg-amber-50 border border-amber-200">
            <h4 className="font-black text-amber-900 mb-3 flex items-center gap-2">
              <Lightbulb className="h-4 w-4 text-amber-600 fill-amber-600/10" />
              নিয়োগ টিপস
            </h4>
            <ul className="space-y-3">
              {[
                "পদের দায়িত্ব পরিষ্কারভাবে লিখুন।",
                "সঠিক বেতন উল্লেখ করলে আগ্রহী আবেদনকারী বেশি পাওয়া যায়।",
                "আবেদন পাওয়ার পর দ্রুত যোগাযোগ করুন।"
              ].map((tip, i) => (
                <li key={i} className="text-xs text-amber-800 leading-relaxed flex gap-2">
                  <span className="text-amber-400">•</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 p-6 rounded-2xl text-white shadow-lg">
             <h4 className="font-bold mb-4">বেশি রেসপন্স চান?</h4>
             <p className="text-xs text-indigo-100 mb-6 leading-relaxed">ফিচার্ড সাবস্ক্রিপশন ব্যবহার করে আপনার পোস্টকে সবার উপরে দেখান।</p>
             <Button variant="secondary" className="w-full rounded-full text-indigo-700 bg-white hover:bg-slate-50">প্যাকেজ দেখুন</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
