import React, { useState } from "react";
import DashboardPageHeader from "@/src/components/dashboard/DashboardPageHeader";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Textarea } from "@/src/components/ui/textarea";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/src/components/ui/select";
import { Checkbox } from "@/src/components/ui/checkbox";
import { Badge } from "@/src/components/ui/badge";
import { CheckCircle2, User, Wrench, MapPin, ExternalLink, ShieldCheck } from "lucide-react";
import { categories, locations } from "@/src/data/mockData";
import { motion, AnimatePresence } from "motion/react";

export default function WorkerProfilePage() {
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "রহিম উদ্দিন",
    phone: "০১৭১১-২২২৩৩৩",
    whatsapp: "০১৭১১-২২২৩৩৩",
    category: "ইলেকট্রিশিয়ান",
    skills: "ফ্যান মেরামত, ওয়্যারিং, সোলার প্যানেল সেটআপ, লাইটিং",
    experience: "৫ বছরের বেশি",
    availability: "সপ্তাহের যেকোনো দিন",
    mainLocation: "চুয়াডাঙ্গা সদর",
    priceRange: "৳৩০০ - ৳১০০০",
    shortDescription: "আমি একজন পেশাদার ইলেকট্রিশিয়ান। দীর্ঘ ৫ বছর ধরে চুয়াডাঙ্গা সদর এলাকায় সুনাম ও বিশ্বস্ততার সাথে কাজ করছি।"
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 3000);
  };

  return (
    <div className="space-y-8 pb-12">
      <DashboardPageHeader 
        title="সার্ভিস প্রোফাইল" 
        description="আপনার কাজের ধরন, অভিজ্ঞতা, এলাকা ও যোগাযোগের তথ্য আপডেট করুন।"
      />

      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-slate-200 shadow-sm">
            <CardHeader className="border-b border-slate-50">
              <CardTitle className="text-lg flex items-center gap-2">
                <User className="h-4 w-4 text-primary" />
                ব্যক্তিগত ও পেশাদার তথ্য
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">পূর্ণ নাম</Label>
                  <Input 
                    id="name" 
                    value={formData.fullName} 
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">কাজের ধরণ</Label>
                  <Select value={formData.category} onValueChange={(val) => setFormData({ ...formData, category: val })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map(cat => (
                        <SelectItem key={cat.id} value={cat.name}>{cat.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">ফোন নম্বর</Label>
                  <Input id="phone" value={formData.phone} disabled className="bg-slate-50" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="whatsapp">হোয়াটসঅ্যাপ নম্বর</Label>
                  <Input 
                    id="whatsapp" 
                    value={formData.whatsapp} 
                    onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="experience">অভিজ্ঞতা</Label>
                  <Select value={formData.experience} onValueChange={(val) => setFormData({ ...formData, experience: val })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="১ বছরের কম">১ বছরের কম</SelectItem>
                      <SelectItem value="১ বছরের বেশি">১ বছরের বেশি</SelectItem>
                      <SelectItem value="৩ বছরের বেশি">৩ বছরের বেশি</SelectItem>
                      <SelectItem value="৫ বছরের বেশি">৫ বছরের বেশি</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="availability">উপলব্ধতা</Label>
                  <Select value={formData.availability} onValueChange={(val) => setFormData({ ...formData, availability: val })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="এখনই পাওয়া যাবে">এখনই পাওয়া যাবে</SelectItem>
                      <SelectItem value="আজ পাওয়া যাবে">আজ পাওয়া যাবে</SelectItem>
                      <SelectItem value="সপ্তাহের যেকোনো দিন">সপ্তাহের যেকোনো দিন</SelectItem>
                      <SelectItem value="ভাড়া সাপেক্ষে">ভাড়া সাপেক্ষে</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="skills">দক্ষতা (কমা দিয়ে লিখুন)</Label>
                <Input 
                  id="skills" 
                  value={formData.skills} 
                  onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="desc">সংক্ষিপ্ত পরিচিতি</Label>
                <Textarea 
                  id="desc" 
                  rows={3} 
                  value={formData.shortDescription} 
                  onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                />
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 shadow-sm">
            <CardHeader className="border-b border-slate-50">
              <CardTitle className="text-lg flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                লোকেশন ও এলাকা
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="location">প্রধান এলাকা</Label>
                  <Select value={formData.mainLocation} onValueChange={(val) => setFormData({ ...formData, mainLocation: val })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {locations.filter(l => l.name !== "সব এলাকা").map(loc => (
                        <SelectItem key={loc.id} value={loc.name}>{loc.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="price">মূল্য সীমা</Label>
                  <Input 
                    id="price" 
                    value={formData.priceRange} 
                    onChange={(e) => setFormData({ ...formData, priceRange: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-3">
                <Label>সার্ভিস এলাকা (একাধিক নির্বাচন করুন)</Label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {locations.filter(l => l.name !== "সব এলাকা").map(loc => (
                    <div key={loc.id} className="flex items-center space-x-2 space-x-reverse">
                      <Checkbox id={`area-${loc.id}`} defaultChecked={loc.name === formData.mainLocation} />
                      <Label htmlFor={`area-${loc.id}`} className="text-sm font-normal cursor-pointer leading-none">{loc.name}</Label>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
            <CardFooter className="pt-6 border-t border-slate-50 flex justify-end gap-4">
              <Button variant="outline" type="button">বাতিল</Button>
              <Button type="submit" className="rounded-full px-8">পরিবর্তন সংরক্ষণ করুন</Button>
            </CardFooter>
          </Card>
        </div>

        <div className="lg:col-span-1 space-y-6">
          <Card className="border-slate-200 shadow-sm">
            <CardHeader className="pb-3 border-b border-slate-50">
              <CardTitle className="text-base flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-primary" />
                প্রোফাইল স্ট্যাটাস
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">ভেরিফিকেশন:</span>
                <Badge className="bg-emerald-50 text-emerald-600 border-emerald-100 font-bold">ভেরিফায়েড</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">ফোন নম্বর যাচাই:</span>
                <Badge variant="outline" className="text-emerald-600 border-emerald-200">সফল</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">প্রোফাইল দৃশ্যমানতা:</span>
                <Badge className="bg-primary/10 text-primary border-none">পাবলিক</Badge>
              </div>
              <Separator />
              <Button variant="outline" size="sm" className="w-full gap-2 text-xs">
                পাবলিক প্রোফাইল দেখুন
                <ExternalLink className="h-3 w-3" />
              </Button>
            </CardContent>
          </Card>

          <div className="p-5 rounded-2xl bg-primary/5 border border-primary/10 text-center">
            <h4 className="font-bold text-primary mb-2">বেশি কাজ পেতে চান?</h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              একটি সুন্দর ও মার্জিত প্রোফাইল ছবি আপলোড করলে গ্রাহকদের সাথে যোগাযোগ বাড়ার সম্ভাবনা ৪০% বৃদ্ধি পায়।
            </p>
            <Button size="sm" variant="outline" className="mt-4 rounded-full text-xs">ছবি আপলোড করুন</Button>
          </div>

          <AnimatePresence>
            {isSuccess && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-emerald-600 text-white p-4 rounded-2xl flex items-center gap-3 shadow-lg"
              >
                <CheckCircle2 className="h-5 w-5" />
                <span className="font-bold">সফলভাবে আপডেট হয়েছে</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </form>
    </div>
  );
}

import { Separator } from "@/src/components/ui/separator";
