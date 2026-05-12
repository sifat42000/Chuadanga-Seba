import React from "react";
import Container from "@/src/components/common/Container";
import { Shield, Lock, Eye, FileText } from "lucide-react";

export default function PrivacyPolicyPage() {
  const sections = [
    {
      icon: <Eye className="w-6 h-6 text-teal-600" />,
      title: "আমরা কোন তথ্য সংগ্রহ করি?",
      content: "চুয়াডাঙ্গা লোকাল জবস-এ নিবন্ধন করার সময় আমরা আপনার নাম, ফোন নম্বর, ইমেইল এবং পেশাগত দক্ষতার তথ্য সংগ্রহ করি। এছাড়া প্রোফাইল ভেরিফিকেশনের জন্য প্রয়োজনীয় তথ্যাদি সংগ্রহ করা হতে পারে।"
    },
    {
      icon: <Lock className="w-6 h-6 text-teal-600" />,
      title: "আপনার তথ্য কিভাবে ব্যবহৃত হয়?",
      content: "আপনার তথ্য মূলত আপনার প্রোফাইল তৈরি করতে, নিয়োগদাতার কাছে পৌঁছাতে এবং আপনার পছন্দ অনুযায়ী সার্ভিস ও চাকরির বিজ্ঞপ্তির খবর জানাতে ব্যবহৃত হয়। আমরা তৃতীয় কোনো পক্ষের কাছে আপনার ব্যক্তিগত তথ্য বিক্রি করি না।"
    },
    {
      icon: <Shield className="w-6 h-6 text-teal-600" />,
      title: "নিরাপত্তা ও গোপনীয়তা",
      content: "আমরা আপনার তথ্যের সর্বোচ্চ নিরাপত্তা নিশ্চিত করি। পাসওয়ার্ড ও লেনদেনের তথ্য এনক্রিপ্ট রাখা হয়। ব্যবহারকারী হিসেবে আপনার দায়িত্ব হলো আপনার লগইন তথ্য গোপন রাখা।"
    },
    {
      icon: <FileText className="w-6 h-6 text-teal-600" />,
      title: "কুকিজ নীতিমালা",
      content: "আমাদের সাইটের অভিজ্ঞতা উন্নত করতে আমরা সাময়িকভাবে কুকিজ ব্যবহার করি। এটি আপনাকে বারবার লগইন করা থেকে বিরত রাখতে এবং সাইটের গতি বাড়াতে সাহায্য করে।"
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen pt-12 pb-24">
      <Container>
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
              প্রাইভেসি পলিসি
            </h1>
            <p className="text-lg text-slate-600 font-medium max-w-2xl mx-auto">
              আপনার ব্যক্তিগত তথ্যের নিরাপত্তা আমাদের কাছে অত্যন্ত গুরুত্বপূর্ণ। 
              আমরা কিভাবে তথ্য সংগ্রহ ও ব্যবহার করি তা নিচে বিস্তারিত দেওয়া হলো।
            </p>
          </div>

          <div className="bg-white rounded-[3rem] border border-slate-200 overflow-hidden shadow-sm">
            <div className="p-8 md:p-12 space-y-12">
              {sections.map((section, i) => (
                <div key={i} className="flex gap-6 items-start">
                  <div className="flex-shrink-0 w-14 h-14 bg-teal-50 rounded-2xl flex items-center justify-center">
                    {section.icon}
                  </div>
                  <div className="space-y-4">
                    <h2 className="text-2xl font-black text-slate-900">{section.title}</h2>
                    <p className="text-slate-600 font-medium leading-relaxed">
                      {section.content}
                    </p>
                  </div>
                </div>
              ))}

              <div className="pt-12 border-t border-slate-100 italic text-slate-500 font-medium text-center">
                * এই প্রাইভেসি পলিসি যেকোনো সময় পরিবর্তন করার অধিকার কর্তৃপক্ষ সংরক্ষণ করে। নিয়মিত বিরতিতে এটি পড়ার অনুরোধ করা হলো।
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
