import React, { useState } from "react";
import DashboardPageHeader from "@/src/components/dashboard/DashboardPageHeader";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { Label } from "@/src/components/ui/label";
import { Switch } from "@/src/components/ui/switch";
import { Input } from "@/src/components/ui/input";
import { Separator } from "@/src/components/ui/separator";
import { Lock, Bell, Eye, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function SettingsPage() {
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSave = () => {
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 3000);
  };

  return (
    <div className="space-y-8 pb-12">
      <DashboardPageHeader 
        title="সেটিংস" 
        description="আপনার অ্যাকাউন্ট এবং নোটিফিকেশন সেটিংস পরিচালনা করুন।"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Bell className="h-4 w-4 text-primary" />
                নোটিফিকেশন সেটিংস
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>ইমেইল নোটিফিকেশন</Label>
                  <p className="text-xs text-muted-foreground">নতুন আপডেট এবং বার্তার জন্য ইমেইল পান</p>
                </div>
                <Switch defaultChecked />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>এসএমএস নোটিফিকেশন</Label>
                  <p className="text-xs text-muted-foreground">গুরুত্বপূর্ণ অনুরোধের জন্য ফোনে মেসেজ পান</p>
                </div>
                <Switch defaultChecked />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>নতুন অফার ও প্রমোশন</Label>
                  <p className="text-xs text-muted-foreground">বিশেষ ডিসকাউন্ট এবং অফারের আপডেট পান</p>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Lock className="h-4 w-4 text-primary" />
                পাসওয়ার্ড পরিবর্তন
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="old">বর্তমান পাসওয়ার্ড</Label>
                <Input id="old" type="password" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="new">নতুন পাসওয়ার্ড</Label>
                  <Input id="new" type="password" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirm">পাসওয়ার্ড নিশ্চিত করুন</Label>
                  <Input id="confirm" type="password" />
                </div>
              </div>
            </CardContent>
            <CardFooter className="border-t border-slate-100 pt-6 flex justify-end">
              <Button onClick={handleSave} className="rounded-full">পাসওয়ার্ড পরিবর্তন করুন</Button>
            </CardFooter>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Eye className="h-4 w-4 text-primary" />
                প্রাইভেসি সেটিংস
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-sm">ফোন নম্বর গোপন রাখুন</Label>
                <Switch />
              </div>
              <div className="flex items-center justify-between">
                <Label className="text-sm">পাবলিক প্রোফাইল ভিউ</Label>
                <Switch defaultChecked />
              </div>
              <p className="text-[10px] text-muted-foreground mt-4">
                এই সেটিংসগুলো পরিবর্তন করলে আপনার অ্যাকাউন্টের নিরাপত্তা এবং দৃশ্যমানতা পরিবর্তিত হবে।
              </p>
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
                <span className="font-bold">সেটিংস সংরক্ষণ করা হয়েছে</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
