import React from "react";
import Container from "@/src/components/common/Container";
import FormPageHeader from "@/src/components/forms/FormPageHeader";
import FormSafetyNotice from "@/src/components/forms/FormSafetyNotice";
import PostJobForm from "@/src/components/forms/PostJobForm";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Lightbulb, CheckCircle2 } from "lucide-react";

export default function PostJobPage() {
  return (
    <div className="py-12 bg-slate-50/50 min-h-screen">
      <Container>
        <FormPageHeader 
          breadcrumb="হোম / চাকরির বিজ্ঞপ্তি দিন"
          title="চাকরির বিজ্ঞপ্তি দিন"
          description="আপনার দোকান, অফিস, রেস্টুরেন্ট বা প্রতিষ্ঠানের জন্য লোকাল কর্মী খুঁজতে চাকরির পোস্ট তৈরি করুন।"
          badges={["লোকাল আবেদনকারী", "দ্রুত নিয়োগ", "ব্যবসার জন্য সহায়ক"]}
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2">
            <FormSafetyNotice 
              title="নিয়োগ সংক্রান্ত পরামর্শ"
              message="চাকরির পোস্টে সঠিক বেতন, কাজের ধরন ও শর্তাবলি উল্লেখ করুন। ভুল বা বিভ্রান্তিকর তথ্য ব্যবহার করবেন না।"
            />
            <PostJobForm />
          </div>
          
          <div className="space-y-6">
            <Card className="border-primary/20 shadow-sm sticky top-24">
              <CardHeader className="bg-primary/5 pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-primary" />
                  ভালো চাকরির পোস্টের টিপস
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4 space-y-4">
                <ul className="space-y-3">
                  {[
                    "পদের নাম পরিষ্কার লিখুন",
                    "বেতন ও কর্মঘণ্টা উল্লেখ করুন",
                    "যোগ্যতা ও দায়িত্ব আলাদা করে লিখুন",
                    "সঠিক ফোন নম্বর দিন"
                  ].map((tip, i) => (
                    <li key={i} className="flex gap-3 text-sm text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-600 to-indigo-800 text-white shadow-md">
              <h3 className="font-bold text-lg mb-2">প্রতিষ্ঠান ভেরিফাই করুন</h3>
              <p className="text-sm opacity-90 mb-4">আপনার প্রতিষ্ঠানের বিশ্বস্ততা বাড়াতে ভেরিফিকেশন সম্পন্ন করুন।</p>
              <button className="bg-white/20 hover:bg-white/30 transition-colors px-4 py-2 rounded-lg text-sm font-medium">ভেরিফিকেশন শুরু করুন</button>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
