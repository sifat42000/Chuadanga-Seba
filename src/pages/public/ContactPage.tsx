import React from "react";
import Container from "@/src/components/common/Container";
import { Mail, Phone, MapPin, Send, MessageSquare, Clock } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Textarea } from "@/src/components/ui/textarea";

export default function ContactPage() {
  return (
    <div className="bg-slate-50 min-h-screen pt-12 pb-24">
      <Container>
        <div className="max-w-5xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
              যোগাযোগ করুন
            </h1>
            <p className="text-lg text-slate-600 font-medium max-w-2xl mx-auto">
              আপনার যেকোনো জিজ্ঞাসা, পরামর্শ বা সাহায্যের জন্য আমাদের সাথে যোগাযোগ করুন। 
              আমরা দ্রুত উত্তর দেওয়ার চেষ্টা করি।
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-8">
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-teal-50 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-teal-600" />
                    </div>
                    <div>
                      <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">ফোন</p>
                      <p className="font-bold text-slate-900">+৮৮০ ১৭১২-৩৪৫৬৭৮</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-teal-50 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-teal-600" />
                    </div>
                    <div>
                      <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">ইমেইল</p>
                      <p className="font-bold text-slate-900 text-sm">support@chuadangajobs.com</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-teal-50 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-teal-600" />
                    </div>
                    <div>
                      <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">ঠিকানা</p>
                      <p className="font-bold text-slate-900">চুয়াডাঙ্গা সদর, চুয়াডাঙ্গা-৭২০০</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-teal-50 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-teal-600" />
                    </div>
                    <div>
                      <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">সাপোর্ট সময়</p>
                      <p className="font-bold text-slate-900">শনিবার - বৃহস্পতিবার (সকাল ৯টা - রাত ৮টা)</p>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-100">
                  <h4 className="font-black text-slate-900 mb-4 flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-teal-600" />
                    সরাসরি মেসেজ দিন
                  </h4>
                  <div className="flex gap-3">
                    <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center cursor-pointer hover:bg-blue-600 hover:text-white transition-colors">
                      F
                    </div>
                    <div className="w-10 h-10 bg-teal-50 text-teal-600 rounded-xl flex items-center justify-center cursor-pointer hover:bg-teal-600 hover:text-white transition-colors">
                      W
                    </div>
                    <div className="w-10 h-10 bg-rose-50 text-rose-600 rounded-xl flex items-center justify-center cursor-pointer hover:bg-rose-600 hover:text-white transition-colors">
                      I
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white p-8 md:p-12 rounded-[2.5rem] border border-slate-200 shadow-sm">
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 ml-1">আপনার নাম</label>
                      <Input placeholder="যেমন: রহিম শেখ" className="h-12 rounded-xl focus:ring-teal-500 font-medium" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 ml-1">ফোন নম্বর</label>
                      <Input placeholder="০১৭XXXXXXXX" className="h-12 rounded-xl focus:ring-teal-500 font-medium" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">বিষয়</label>
                    <Input placeholder="কি প্রয়োজনে যোগাযোগ করছেন?" className="h-12 rounded-xl focus:ring-teal-500 font-medium" />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">মেসেজ</label>
                    <Textarea 
                      placeholder="আপনার বিস্তারিত মেসেজ এখানে লিখুন..." 
                      className="min-h-[160px] rounded-[1.5rem] focus:ring-teal-500 font-medium resize-none p-4"
                    />
                  </div>

                  <Button className="w-full h-14 rounded-2xl bg-teal-600 hover:bg-teal-700 text-lg font-black shadow-lg shadow-teal-100 flex items-center gap-3">
                    <Send className="w-5 h-5" />
                    মেসেজ পাঠান
                  </Button>
                  
                  <p className="text-xs text-center text-slate-400 font-medium">
                    * মেসেজ পাঠানোর ২৪-৪৮ ঘণ্টার মধ্যে আমরা উত্তর দেওয়ার চেষ্টা করি।
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
