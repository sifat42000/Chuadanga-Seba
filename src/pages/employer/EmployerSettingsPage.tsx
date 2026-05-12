import React, { useState } from "react";
import DashboardPageHeader from "@/src/components/dashboard/DashboardPageHeader";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { Label } from "@/src/components/ui/label";
import { Switch } from "@/src/components/ui/switch";
import { Separator } from "@/src/components/ui/separator";
import { Bell, Lock, ShieldCheck, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function EmployerSettingsPage() {
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSave = () => {
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 3000);
  };

  return (
    <div className="space-y-8 pb-12">
      <DashboardPageHeader 
        title="সেটিংস" 
        description="আপনার নিয়োগদাতা অ্যাকাউন্ট এবং বিজ্ঞপ্তির সেটিংস পরিচালনা করুন।"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-slate-200 shadow-sm">
            <CardHeader className="border-b border-slate-50">
              <CardTitle className="text-lg flex items-center gap-2">
                <Bell className="h-4 w-4 text-primary" />
                নোটিফিকেশন সেটিংস
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>নতুন আবেদনের নোটিফিকেশন</Label>
                  <p className="text-xs text-muted-foreground">চাকরির পোস্টে নতুন কোনো আবেদন আসলে ইমেইল পান</p>
                </div>
                <Switch defaultChecked />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>সাপ্তাহিক নিয়োগ রিপোর্ট</Label>
                  <p className="text-xs text-muted-foreground">আপনার সব পোস্টের সারাংশ ইমেইলে পান</p>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 shadow-sm">
            <CardHeader className="border-b border-slate-50">
              <CardTitle className="text-lg flex items-center gap-2">
                <Lock className="h-4 w-4 text-primary" />
                পাসওয়ার্ড ও নিরাপত্তা
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
               <p className="text-sm text-muted-foreground mb-6">আপনার অ্যাকাউন্ট সুরক্ষিত রাখতে নিয়মিত পাসওয়ার্ড পরিবর্তন করুন।</p>
               <Button variant="outline" className="rounded-lg">পাসওয়ার্ড পরিবর্তন করুন</Button>
            </CardContent>
            <CardFooter className="pt-6 border-t border-slate-50 flex justify-end">
              <Button onClick={handleSave} className="rounded-full px-8">সেটিংস সংরক্ষণ করুন</Button>
            </CardFooter>
          </Card>
        </div>

        <div className="lg:col-span-1 space-y-6">
          <Card className="border-slate-200 shadow-sm bg-slate-900 text-white border-none">
             <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                   <ShieldCheck className="h-4 w-4 text-primary" />
                   প্রাইভেসি কন্ট্রোল
                </CardTitle>
             </CardHeader>
             <CardContent className="pt-4 space-y-5">
                <div className="flex items-center justify-between">
                   <span className="text-xs text-slate-300">কোম্পানি ইমেইল দৃশ্যমানতা</span>
                   <Switch />
                </div>
                <div className="flex items-center justify-between">
                   <span className="text-xs text-slate-300">ফোন নম্বর দৃশ্যমানতা</span>
                   <Switch defaultChecked />
                </div>
                <p className="text-[10px] text-slate-500 italic mt-6 leading-relaxed">
                   আপনার তথ্যগুলো আমাদের সিস্টেমে নিরাপদে সংরক্ষিত থাকে। দৃশ্যমানতা পরিবর্তনের মাধ্যমে আপনি নিয়ন্ত্রণ করতে পারেন কে আপনার তথ্য দেখতে পাবে।
                </p>
             </CardContent>
          </Card>

          <AnimatePresence>
            {isSuccess && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-emerald-600 text-white p-4 rounded-2xl flex items-center gap-3 shadow-lg"
              >
                <CheckCircle2 className="h-5 w-5" />
                <span className="font-bold">সফলভাবে সংরক্ষিত হয়েছে</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
