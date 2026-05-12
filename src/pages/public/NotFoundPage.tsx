import React from "react";
import { Link } from "react-router-dom";
import { Home, AlertCircle } from "lucide-react";
import { Button } from "@/src/components/ui/button";

export default function NotFoundPage() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center p-8 text-center space-y-8 bg-slate-50">
      <div className="relative">
        <h1 className="text-[12rem] font-black text-slate-200 leading-none select-none">৪০৪</h1>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-24 h-24 bg-teal-50 rounded-full flex items-center justify-center animate-pulse">
            <AlertCircle className="w-12 h-12 text-teal-600" />
          </div>
        </div>
      </div>
      
      <div className="space-y-4 max-w-md mx-auto">
        <h2 className="text-3xl font-black text-slate-900">থামুন! পৃষ্ঠাটি খুঁজে পাওয়া যায়নি</h2>
        <p className="text-slate-500 font-medium leading-relaxed">
          দুঃখিত, আপনি যে পৃষ্ঠাটি খুঁজছেন তা সরানো হয়েছে অথবা এর ঠিকানা পরিবর্তন করা হয়েছে। 
          অনুগ্রহ করে ইউআরএল-টি পুনরায় পরীক্ষা করুন।
        </p>
      </div>

      <Link to="/">
        <Button className="h-14 px-10 rounded-2xl bg-teal-600 hover:bg-teal-700 text-lg font-black shadow-xl shadow-teal-100 flex items-center gap-3">
          <Home className="w-5 h-5" />
          হোমে ফিরে যান
        </Button>
      </Link>
    </div>
  );
}
