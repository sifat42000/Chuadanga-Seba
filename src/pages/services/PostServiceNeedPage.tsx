import React from "react";
import Container from "@/src/components/common/Container";
import FormPageHeader from "@/src/components/forms/FormPageHeader";
import FormSafetyNotice from "@/src/components/forms/FormSafetyNotice";
import PostServiceNeedForm from "@/src/components/forms/PostServiceNeedForm";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Lightbulb, CheckCircle2 } from "lucide-react";

export default function PostServiceNeedPage() {
  return (
    <div className="py-12 bg-slate-50/50 min-h-screen">
      <Container>
        <FormPageHeader 
          breadcrumb="হোম / সার্ভিস অনুরোধ পোস্ট করুন"
          title="সার্ভিস অনুরোধ পোস্ট করুন"
          description="আপনার কী ধরনের সার্ভিস দরকার তা লিখুন। আগ্রহী সার্ভিস প্রোভাইডাররা আপনার সাথে যোগাযোগ করতে পারবে।"
          badges={["লোকাল সার্ভিস", "দ্রুত যোগাযোগ", "চুয়াডাঙ্গা কেন্দ্রিক"]}
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2">
            <FormSafetyNotice 
              title="নিরাপত্তা পরামর্শ"
              message="সার্ভিস নেওয়ার আগে সার্ভিস প্রোভাইডারের পরিচয়, অভিজ্ঞতা ও খরচ নিজ দায়িত্বে যাচাই করুন।"
            />
            <PostServiceNeedForm />
          </div>
          
          <div className="space-y-6">
            <Card className="border-primary/20 shadow-sm sticky top-24">
              <CardHeader className="bg-primary/5 pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-primary" />
                  ভালো অনুরোধ লেখার টিপস
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4 space-y-4">
                <ul className="space-y-3">
                  {[
                    "সমস্যা পরিষ্কারভাবে লিখুন",
                    "সঠিক এলাকা নির্বাচন করুন",
                    "সম্ভাব্য সময় উল্লেখ করুন",
                    "বাজেট থাকলে উল্লেখ করুন"
                  ].map((tip, i) => (
                    <li key={i} className="flex gap-3 text-sm text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <div className="p-6 rounded-2xl bg-gradient-to-br from-primary to-primary-foreground text-white shadow-md">
              <h3 className="font-bold text-lg mb-2">সহায়তা প্রয়োজন?</h3>
              <p className="text-sm opacity-90 mb-4">আমাদের কাস্টমার কেয়ারে যোগাযোগ করুন যেকোনো প্রয়োজনে।</p>
              <p className="text-xl font-bold">০১৭০০-০০০০০০</p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
