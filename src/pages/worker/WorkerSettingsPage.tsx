import React, { useState } from "react";
import DashboardPageHeader from "@/src/components/dashboard/DashboardPageHeader";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { Label } from "@/src/components/ui/label";
import { Switch } from "@/src/components/ui/switch";
import { Separator } from "@/src/components/ui/separator";
import { Eye, Bell, Phone, CheckCircle2, Lock } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function WorkerSettingsPage() {
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSave = () => {
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 3000);
  };

  return (
    <div className="space-y-8 pb-12">
      <DashboardPageHeader 
        title="সেটিংস" 
        description="আপনার সার্ভিস প্রোফাইলের দৃশ্যমানতা এবং নোটিফিকেশন সেটিংস পরিচালনা করুন।"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-slate-200 shadow-sm">
            <CardHeader className="border-b border-slate-50">
              <CardTitle className="text-lg flex items-center gap-2">
                <Eye className="h-4 w-4 text-primary" />
                প্রোফাইল দৃশ্যমানতা
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>প্রোফাইল পাবলিক রাখুন</Label>
                  <p className="text-xs text-muted-foreground">পাবলিক রাখা হলে গ্রাহকরা আপনাকে সার্ভিস তালিকায় দেখতে পাবেন</p>
                </div>
                <Switch defaultChecked />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>কাজের জন্য উপলব্ধ</Label>
                  <p className="text-xs text-muted-foreground">বন্ধ করলে গ্রাহকরা আপনাকে কল করতে পারবেন না</p>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 shadow-sm">
            <CardHeader className="border-b border-slate-50">
              <CardTitle className="text-lg flex items-center gap-2">
                <Bell className="h-4 w-4 text-primary" />
                নোটিফিকেশন ও যোগাযোগ
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>নতুন অনুরোধের নোটিফিকেশন</Label>
                  <p className="text-xs text-muted-foreground">নতুন কোনো সার্ভিস অনুরোধ আসলে ফোনে নোটিফিকেশন পান</p>
                </div>
                <Switch defaultChecked />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>হোয়াটসঅ্যাপ যোগাযোগ চালু রাখুন</Label>
                  <p className="text-xs text-muted-foreground">গ্রাহকরা আপনার সাথে হোয়াটসঅ্যাপে মেসেজ দিতে পারবেন</p>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
            <CardFooter className="pt-6 flex justify-end">
              <Button onClick={handleSave} className="rounded-full px-8">সেটিংস সংরক্ষণ করুন</Button>
            </CardFooter>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-slate-200 shadow-sm bg-indigo-50/50">
            <CardHeader className="pb-3 border-b border-indigo-100">
              <CardTitle className="text-base flex items-center gap-2 text-indigo-900">
                <Lock className="h-4 w-4" />
                নিরাপত্তা
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="text-xs text-indigo-700 leading-relaxed mb-4">
                আপনার পাসওয়ার্ড বা অ্যাকাউন্ট সম্পর্কিত কোনো সমস্যা হলে সাপোর্ট সেন্টারে যোগাযোগ করুন।
              </p>
              <Button variant="outline" className="w-full text-xs font-bold bg-white text-indigo-700 border-indigo-200 rounded-lg">পাসওয়ার্ড পরিবর্তন করুন</Button>
            </CardContent>
          </Card>

          <AnimatePresence>
            {isSuccess && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-emerald-600 text-white p-4 rounded-2xl flex items-center gap-3 shadow-lg"
              >
                <CheckCircle2 className="h-5 w-5" />
                <span className="font-bold">সেটিংস পরিবর্তন হয়েছে</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
