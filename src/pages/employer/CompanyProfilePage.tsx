import React from "react";
import DashboardPageHeader from "@/src/components/dashboard/DashboardPageHeader";
import CompanyProfileForm from "@/src/components/dashboard/CompanyProfileForm";
import { Building2, CheckCircle2, ShieldCheck, Globe } from "lucide-react";
import { Badge } from "@/src/components/ui/badge";
import { Card, CardContent } from "@/src/components/ui/card";

export default function CompanyProfilePage() {
  const companyData = {
    companyName: "রহমান ফ্যাশন হাউস",
    businessType: "পোশাকের দোকান",
    phone: "০১৭১১-২২৩৩৪৪",
    email: "contact@rahmanfashion.com",
    location: "চুয়াডাঙ্গা সদর",
    address: "নম্বর গেট সংলগ্ন, চুয়াডাঙ্গা শহর",
    description: "আমরা চুয়াডাঙ্গার অন্যতম সেরা পোশাকের খুচরা ও পাইকারি বিক্রেতা। আমাদের এখানে লেডিস, জেন্টস ও বেবি আইটেমের বিশাল সমাহার রয়েছে।",
    employees: "৬-২০ জন",
    website: "www.rahmanfashion.com"
  };

  return (
    <div className="space-y-8 pb-12">
      <DashboardPageHeader 
        title="কোম্পানি প্রোফাইল" 
        description="আপনার প্রতিষ্ঠান বা ব্যবসার তথ্য আপডেট করুন যাতে আবেদনকারীরা আপনার সম্পর্কে জানতে পারে।"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2">
          <CompanyProfileForm initialData={companyData} />
        </div>

        <div className="lg:col-span-1 space-y-6">
          <Card className="border-slate-200 shadow-sm">
            <CardContent className="p-6">
              <div className="flex flex-col items-center text-center">
                <div className="h-20 w-20 rounded-2xl bg-primary/5 flex items-center justify-center border border-primary/10 mb-4">
                  <Building2 className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold">{companyData.companyName}</h3>
                <Badge className="mt-2 bg-emerald-50 text-emerald-600 border-none px-4 py-0.5 font-bold">ভেরিফায়েড বিজনেস</Badge>
                
                <div className="w-full pt-8 space-y-4">
                  <div className="flex items-center gap-3 text-sm text-left">
                    <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
                    <div>
                      <p className="font-bold">ভেরিফিকেশন অবস্থা</p>
                      <p className="text-xs text-muted-foreground">ট্রেড লাইসেন্স ও এনআইডি ভেরিফায়েড</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-left">
                    <Globe className="h-4 w-4 text-primary shrink-0" />
                    <div>
                      <p className="font-bold">অনলাইন উপস্থিতি</p>
                      <p className="text-xs text-muted-foreground">{companyData.website}</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6">
             <h4 className="font-bold text-primary mb-3">কেন প্রোফাইল গুরুত্বপূর্ণ?</h4>
             <ul className="space-y-3 text-xs text-muted-foreground leading-relaxed italic">
                <li className="flex gap-2">
                  <CheckCircle2 className="h-3 w-3 text-primary shrink-0" />
                  <span>আবেদনকারীদের মনে বিশ্বাস জাগায়।</span>
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="h-3 w-3 text-primary shrink-0" />
                  <span>আপনার প্রতিষ্ঠানের অবস্থান পরিষ্কার করে।</span>
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="h-3 w-3 text-primary shrink-0" />
                  <span>সবার উপরে প্রোফাইল দেখানোর সুযোগ থাকে।</span>
                </li>
             </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
