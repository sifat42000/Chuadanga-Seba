import React from "react";
import AdminPageHeader from "@/src/components/admin/AdminPageHeader";
import AdminStatCard from "@/src/components/admin/AdminStatCard";
import AdminModerationQueue from "@/src/components/admin/AdminModerationQueue";
import AdminQuickActions from "@/src/components/admin/AdminQuickActions";
import AdminActivityList from "@/src/components/admin/AdminActivityList";
import { adminStats } from "@/src/data/adminData";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { ArrowRight, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";

export default function AdminDashboardPage() {
  return (
    <div className="space-y-10 pb-12">
      <AdminPageHeader 
        title="অ্যাডমিন ড্যাশবোর্ড" 
        description="প্ল্যাটফর্মের সার্বিক কার্যক্রম, ব্যবহারকারী, পোস্ট, রিপোর্ট ও আয় এক নজরে দেখুন।"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {adminStats.map((stat) => (
          <AdminStatCard 
            key={stat.id}
            title={stat.title}
            value={stat.value}
            description={stat.description}
            icon={stat.icon as any}
            trend={stat.trend as any}
            variant={stat.title.includes("অপেক্ষমাণ") ? "warning" : "default"}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-gradient-to-br from-teal-600 to-teal-800 p-8 rounded-[2.5rem] text-white shadow-xl shadow-teal-700/20 relative overflow-hidden">
            <TrendingUp className="absolute -right-8 -bottom-8 h-64 w-64 text-white/10 rotate-12" />
            <div className="relative z-10">
              <h3 className="text-2xl font-black mb-2">প্ল্যাটফর্ম গ্রোথ রিপোর্ট</h3>
              <p className="text-teal-100 max-w-sm text-sm font-medium leading-relaxed mb-8">গত ৩০ দিনে চুয়াডাঙ্গা সদর এলাকায় নতুন ব্যবহারকারী নিবন্ধনের হার ২০% বৃদ্ধি পেয়েছে।</p>
              <Button asChild className="bg-white text-teal-800 hover:bg-slate-50 rounded-2xl px-8 h-12 font-black">
                <Link to="/admin/reports">বিস্তারিত রিপোর্ট দেখুন</Link>
              </Button>
            </div>
          </div>

          <AdminModerationQueue />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-slate-200 shadow-sm rounded-[2rem] overflow-hidden">
              <CardHeader className="p-6 border-b border-slate-50">
                <CardTitle className="text-lg font-black text-slate-900">সাম্প্রতিক ইউজার</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-slate-50">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-slate-100 animate-pulse"></div>
                        <div className="space-y-1">
                          <div className="h-4 w-24 bg-slate-100 rounded animate-pulse"></div>
                          <div className="h-3 w-16 bg-slate-50 rounded animate-pulse"></div>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 text-slate-300" />
                    </div>
                  ))}
                </div>
                <div className="p-4">
                  <Button variant="ghost" asChild className="w-full text-xs font-black text-slate-500 rounded-xl">
                    <Link to="/admin/users">সব ইউজার দেখুন</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="border-slate-200 shadow-sm rounded-[2rem] overflow-hidden">
              <CardHeader className="p-6 border-b border-slate-50">
                <CardTitle className="text-lg font-black text-slate-900">সাম্প্রতিক চাকরি</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-slate-50">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-slate-100 animate-pulse"></div>
                        <div className="space-y-1">
                          <div className="h-4 w-32 bg-slate-100 rounded animate-pulse"></div>
                          <div className="h-3 w-20 bg-slate-50 rounded animate-pulse"></div>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 text-slate-300" />
                    </div>
                  ))}
                </div>
                <div className="p-4">
                  <Button variant="ghost" asChild className="w-full text-xs font-black text-slate-500 rounded-xl">
                    <Link to="/admin/jobs">সব চাকরি দেখুন</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="space-y-8">
          <AdminQuickActions />
          <AdminActivityList />
        </div>
      </div>
    </div>
  );
}
