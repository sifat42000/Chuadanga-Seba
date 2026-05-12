import React from "react";
import Container from "@/src/components/common/Container";
import { CheckCircle2, Users, Building2, ShieldCheck, MapPin } from "lucide-react";

export default function AboutPage() {
  const features = [
    {
      icon: <Users className="w-6 h-6 text-teal-600" />,
      title: "সহজ সংযোগ",
      description: "চুয়াডাঙ্গার স্থানীয় সার্ভিস প্রোভাইডার ও নিয়োগদাতাদের সাথে সরাসরি যোগাযোগের মাধ্যম।"
    },
    {
      icon: <Building2 className="w-6 h-6 text-teal-600" />,
      title: "নিয়োগ সুবিধা",
      description: "ব্যবসা বা ব্যক্তিগত কাজের জন্য দ্রুত ও দক্ষ কর্মী খুঁজে পাওয়ার সহজ সমাধান।"
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-teal-600" />,
      title: "নিরাপদ প্ল্যাটফর্ম",
      description: "আমরা প্রোফাইল ভেরিফিকেশন ও রিভিউ সিস্টেমের মাধ্যমে বিশ্বস্ততা নিশ্চিত করি।"
    },
    {
      icon: <MapPin className="w-6 h-6 text-teal-600" />,
      title: "স্থানীয় ফোকাস",
      description: "চুয়াডাঙ্গা জেলার প্রতিটি উপজেলা ও ইউনিয়নের মানুষের জন্য বিশেষভাবে তৈরি।"
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen pt-12 pb-24">
      <Container>
        <div className="max-w-4xl mx-auto space-y-16">
          {/* Hero Section */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
              আমাদের সম্পর্কে
            </h1>
            <p className="text-lg text-slate-600 font-medium max-w-2xl mx-auto leading-relaxed">
              চুয়াডাঙ্গা লোকাল জবস - চুয়াডাঙ্গা জেলার মানুষের জন্য একটি নির্ভরযোগ্য ডিজিটাল প্ল্যাটফর্ম, 
              যেখানে সার্ভিস ও চাকরির সমাধান পাওয়া যায় এক জায়গায়।
            </p>
          </div>

          {/* Mission Image or Visual Placeholder */}
          <div className="relative h-[400px] rounded-[3rem] overflow-hidden shadow-2xl shadow-teal-100/50">
            <img 
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=1974&auto=format&fit=crop" 
              alt="Team work" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
            <div className="absolute bottom-10 left-10 text-white">
              <h2 className="text-3xl font-black mb-2">আমাদের লক্ষ্য</h2>
              <p className="text-lg font-medium text-slate-100 italic">
                "চুয়াডাঙ্গার প্রতিটি ঘরে ডিজিটাল সেবার ছোঁয়া পৌঁছে দেওয়া।"
              </p>
            </div>
          </div>

          {/* Content Sections */}
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h2 className="text-3xl font-black text-slate-900">আমরা যা করি</h2>
              <div className="space-y-4">
                <p className="text-slate-600 leading-relaxed font-medium">
                  আমরা মনে করি, স্থানীয় পর্যায়ে কাজের সুযোগ তৈরি এবং দক্ষ সার্ভিস প্রোভাইডারদের খুঁজে পাওয়া অনেক সময় কষ্টসাধ্য হয়। 
                  চুয়াডাঙ্গা লোকাল জবস এই দূরত্ব ঘুচিয়ে দিতে কাজ করছে।
                </p>
                <div className="space-y-3">
                  {[
                    "সার্ভিস প্রোভাইডারদের জন্য কর্মসংস্থান",
                    "নিয়োগদাতাদের জন্য সঠিক কর্মী খুঁজে দেওয়া",
                    "জরুরি সার্ভিসের জন্য দ্রুত সমাধান",
                    "চুয়াডাঙ্গার স্থানীয় অর্থনীতির উন্নয়ন"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 text-slate-700 font-bold">
                      <CheckCircle2 className="w-5 h-5 text-teal-600" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-6">
              <h2 className="text-2xl font-black text-slate-900">কেন আমাদের বেছে নেবেন?</h2>
              <div className="grid grid-cols-1 gap-6">
                {features.map((feature, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-teal-50 rounded-2xl flex items-center justify-center">
                      {feature.icon}
                    </div>
                    <div>
                      <h3 className="font-black text-slate-900 mb-1">{feature.title}</h3>
                      <p className="text-sm text-slate-500 font-medium leading-snug">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
