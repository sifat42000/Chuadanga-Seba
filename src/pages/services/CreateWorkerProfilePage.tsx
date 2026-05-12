import React from "react";
import { PublicLayout } from "@/src/layouts/Layouts";
import Container from "@/src/components/common/Container";
import FormPageHeader from "@/src/components/forms/FormPageHeader";
import FormSafetyNotice from "@/src/components/forms/FormSafetyNotice";
import CreateWorkerProfileForm from "@/src/components/forms/CreateWorkerProfileForm";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Lightbulb, CheckCircle2 } from "lucide-react";

export default function CreateWorkerProfilePage() {
  return (
    <PublicLayout>
      <div className="py-12 bg-slate-50/50 min-h-screen">
        <Container>
          <FormPageHeader 
            breadcrumb="হোম / সার্ভিস প্রোফাইল তৈরি করুন"
            title="সার্ভিস প্রোফাইল তৈরি করুন"
            description="আপনার দক্ষতা, অভিজ্ঞতা ও যোগাযোগের তথ্য দিয়ে একটি প্রফেশনাল সার্ভিস প্রোফাইল তৈরি করুন।"
            badges={["কাজ পাওয়ার সুযোগ", "ভেরিফােইড প্রোফাইল", "লোকাল গ্রাহক"]}
          />
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2">
              <FormSafetyNotice 
                title="প্রোফাইল যাচাই পরামর্শ"
                message="আপনার সঠিক নাম, ফোন নম্বর, এলাকা ও কাজের অভিজ্ঞতা দিন। ভুল তথ্য দিলে প্রোফাইল অনুমোদন নাও হতে পারে।"
              />
              <CreateWorkerProfileForm />
            </div>
            
            <div className="space-y-6">
              <Card className="border-primary/20 shadow-sm sticky top-24">
                <CardHeader className="bg-primary/5 pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Lightbulb className="h-5 w-5 text-primary" />
                    ভালো প্রোফাইল তৈরির টিপস
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-4 space-y-4">
                  <ul className="space-y-3">
                    {[
                      "সঠিক নাম ও ফোন নম্বর দিন",
                      "কাজের অভিজ্ঞতা পরিষ্কার লিখুন",
                      "যেসব এলাকায় কাজ করেন তা নির্বাচন করুন",
                      "আপনার দক্ষতাগুলো যুক্ত করুন"
                    ].map((tip, i) => (
                      <li key={i} className="flex gap-3 text-sm text-muted-foreground">
                        <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-600 to-emerald-800 text-white shadow-md">
                <h3 className="font-bold text-lg mb-2">বেশি কাজ পেতে চান?</h3>
                <p className="text-sm opacity-90 mb-4">একটি সুন্দর প্রোফাইল ছবি এবং বিস্তারিত বিবরণ গ্রাহকদের সাথে যোগাযোগ বাড়াতে সাহায্য করে।</p>
                <div className="flex items-center gap-2 text-sm font-bold bg-white/20 p-2 rounded-lg justify-center">
                  আপনার দক্ষতা দেখান
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </PublicLayout>
  );
}
