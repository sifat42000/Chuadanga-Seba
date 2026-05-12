import React, { useState } from "react";
import AdminPageHeader from "@/src/components/admin/AdminPageHeader";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/src/components/ui/card";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Button } from "@/src/components/ui/button";
import { Switch } from "@/src/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/src/components/ui/tabs";
import { Textarea } from "@/src/components/ui/textarea";
import { Save, RefreshCw, Shield, Globe, CreditCard, Bell } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/src/components/ui/alert";

export default function AdminSettingsPage() {
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSave = () => {
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 3000);
  };

  return (
    <div className="space-y-8 pb-12">
      <AdminPageHeader 
        title="অ্যাডমিন সেটিংস" 
        description="প্ল্যাটফর্মের সাধারণ সেটিংস, প্যাকেজ, নিরাপত্তা ও কনটেন্ট নিয়ন্ত্রণ করুন।"
      />

      {isSuccess && (
        <Alert className="bg-emerald-50 border-emerald-100 text-emerald-800 rounded-3xl p-6 shadow-lg shadow-emerald-500/10">
          <Shield className="h-5 w-5 text-emerald-600" />
          <AlertTitle className="font-black text-lg">সফল হয়েছে!</AlertTitle>
          <AlertDescription className="font-medium">
            সেটিংস সফলভাবে সংরক্ষণ করা হয়েছে।
          </AlertDescription>
        </Alert>
      )}

      <Tabs defaultValue="general" className="space-y-8">
        <TabsList className="bg-white p-1 rounded-3xl border border-slate-200 shadow-sm overflow-x-auto inline-flex w-auto">
          <TabsTrigger value="general" className="rounded-2xl px-6 font-bold data-[state=active]:bg-teal-600 data-[state=active]:text-white">সাধারণ</TabsTrigger>
          <TabsTrigger value="rules" className="rounded-2xl px-6 font-bold data-[state=active]:bg-teal-600 data-[state=active]:text-white">নিয়মাবলী</TabsTrigger>
          <TabsTrigger value="packages" className="rounded-2xl px-6 font-bold data-[state=active]:bg-teal-600 data-[state=active]:text-white">প্যাকেজ ফি</TabsTrigger>
          <TabsTrigger value="safety" className="rounded-2xl px-6 font-bold data-[state=active]:bg-teal-600 data-[state=active]:text-white">নিরাপত্তা বার্তা</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-6">
          <Card className="border-slate-200 rounded-[2.5rem] shadow-sm overflow-hidden">
            <CardHeader className="p-8 border-b border-slate-50">
              <div className="flex items-center gap-3 mb-2">
                <Globe className="h-5 w-5 text-teal-600" />
                <CardTitle className="text-xl font-black">তথ্য সেটিংস</CardTitle>
              </div>
              <CardDescription className="text-slate-500 font-medium tracking-tight">ওয়েবসাইটের মূল তথ্য পরিবর্তন করুন।</CardDescription>
            </CardHeader>
            <CardContent className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <Label className="text-sm font-bold text-slate-700">ওয়েবসাইটের নাম</Label>
                <Input defaultValue="চুয়াডাঙ্গা লোকাল জবস" className="h-12 rounded-xl border-slate-200 focus:ring-2 focus:ring-teal-500 font-medium" />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-bold text-slate-700">ট্যাগলাইন</Label>
                <Input defaultValue="আপনার শহরের সার্ভিস ও চাকরির নির্ভরযোগ্য মাধ্যম" className="h-12 rounded-xl border-slate-200 focus:ring-2 focus:ring-teal-500 font-medium" />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-bold text-slate-700">যোগাযোগ নম্বর</Label>
                <Input defaultValue="+৮৮০ ১৭XXXXXXXX" className="h-12 rounded-xl border-slate-200 focus:ring-2 focus:ring-teal-500 font-medium" />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-bold text-slate-700">সাপোর্ট ইমেইল</Label>
                <Input defaultValue="support@chuadanga-jobs.com" className="h-12 rounded-xl border-slate-200 focus:ring-2 focus:ring-teal-500 font-medium" />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="rules" className="space-y-6">
          <Card className="border-slate-200 rounded-[2.5rem] shadow-sm overflow-hidden">
            <CardHeader className="p-8 border-b border-slate-50">
               <div className="flex items-center gap-3 mb-2">
                <Shield className="h-5 w-5 text-teal-600" />
                <CardTitle className="text-xl font-black">প্ল্যাটফর্ম রুলস</CardTitle>
              </div>
              <CardDescription className="text-slate-500 font-medium tracking-tight">মডারেশন ও অটোমেশন সেটিংস নিয়ন্ত্রণ করুন।</CardDescription>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                <div>
                  <h4 className="font-bold text-slate-900">প্রোফাইল অনুমোদন বাধ্যতামূলক</h4>
                  <p className="text-xs text-slate-500">নতুন প্রোভাইডারদের অ্যাডমিন থেকে অনুমতি নিতে হবে।</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                <div>
                  <h4 className="font-bold text-slate-900">চাকরির পোস্ট অনুমোদন বাধ্যতামূলক</h4>
                  <p className="text-xs text-slate-500">সকল চাকরির বিজ্ঞপ্তি প্রকাশের আগে যাচাই করা হবে।</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                <div>
                  <h4 className="font-bold text-slate-900">রিভিউ মডারেশন চালু</h4>
                  <p className="text-xs text-slate-500">রিভিউ সরাসরি প্রকাশের বদলে মডারেটর থেকে চেক হবে।</p>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="packages" className="space-y-6">
          <Card className="border-slate-200 rounded-[2.5rem] shadow-sm overflow-hidden">
            <CardHeader className="p-8 border-b border-slate-50">
              <div className="flex items-center gap-3 mb-2">
                <CreditCard className="h-5 w-5 text-teal-600" />
                <CardTitle className="text-xl font-black">ফি ও প্যাকেজ চার্জ</CardTitle>
              </div>
              <CardDescription className="text-slate-500 font-medium tracking-tight">প্যাকেজ চার্জ পরিবর্তন করুন।</CardDescription>
            </CardHeader>
            <CardContent className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <Label className="text-sm font-bold text-slate-700">ভেরিফায়েড প্রোফাইল ফি (৳)</Label>
                <Input defaultValue="৫০০" type="number" className="h-12 rounded-xl border-slate-200 focus:ring-2 focus:ring-teal-500 font-medium" />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-bold text-slate-700">ফিচার্ড সার্ভিস ফি (৳)</Label>
                <Input defaultValue="১০০০" type="number" className="h-12 rounded-xl border-slate-200 focus:ring-2 focus:ring-teal-500 font-medium" />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-bold text-slate-700">ফিচার্ড চাকরি ফি (৳)</Label>
                <Input defaultValue="১৫০০" type="number" className="h-12 rounded-xl border-slate-200 focus:ring-2 focus:ring-teal-500 font-medium" />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="safety" className="space-y-6">
           <Card className="border-slate-200 rounded-[2.5rem] shadow-sm overflow-hidden">
            <CardHeader className="p-8 border-b border-slate-50">
               <div className="flex items-center gap-3 mb-2">
                <Bell className="h-5 w-5 text-teal-600" />
                <CardTitle className="text-xl font-black">নিরাপত্তা ও সতর্কতা বার্তা</CardTitle>
              </div>
              <CardDescription className="text-slate-500 font-medium tracking-tight">ইউজারদের জন্য গুরুত্বপূর্ণ নোটিশ সেট করুন।</CardDescription>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="space-y-2">
                <Label className="text-sm font-bold text-slate-700">সার্ভিস সতর্কতা বার্তা</Label>
                <Textarea defaultValue="বুকিং করার আগে প্রোভাইডারের ভেরিফিকেশন চেক করুন এবং কোনো অগ্রিম পেমেন্ট করবেন না।" className="min-h-[100px] rounded-2xl border-slate-200 focus:ring-2 focus:ring-teal-500 font-medium py-4 px-4" />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-bold text-slate-700">চাকরি সতর্কতা বার্তা</Label>
                <Textarea defaultValue="কোনো প্রতিষ্ঠানে কাজ পাওয়ার বিনিময়ে টাকা চাইলে তাৎক্ষণিক রিপোর্ট করুন।" className="min-h-[100px] rounded-2xl border-slate-200 focus:ring-2 focus:ring-teal-500 font-medium py-4 px-4" />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="flex justify-end gap-4 mt-12 bg-white p-6 rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/40">
        <Button variant="ghost" className="h-12 rounded-2xl font-bold px-8 hover:bg-slate-50">পরিবর্তন বাতিল করুন</Button>
        <Button onClick={handleSave} className="h-12 rounded-2xl font-black px-12 bg-teal-600 hover:bg-teal-700 shadow-lg shadow-teal-600/20 gap-2">
          <Save className="h-5 w-5" />
          সেটিংস সংরক্ষণ করুন
        </Button>
      </div>
    </div>
  );
}
