import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Lock, User, UserPlus, ChevronRight } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/src/components/ui/tabs";

export default function RegisterPage() {
  const [role, setRole] = useState("user");

  return (
    <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-slate-200 w-full max-w-md">
      <div className="text-center mb-10 space-y-2">
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">নিবন্ধন করুন</h2>
        <p className="text-slate-500 font-medium tracking-tight">আমাদের প্ল্যাটফর্মে যোগ দিন</p>
      </div>

      <div className="mb-8 p-1.5 bg-slate-100 rounded-2xl">
        <div className="grid grid-cols-2 gap-1 text-xs font-black">
          <button 
            onClick={() => setRole("user")}
            className={`py-3 rounded-xl transition-all ${role === "user" ? "bg-white text-teal-600 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
          >
            সাধারণ ব্যবহারকারী
          </button>
          <button 
            onClick={() => setRole("worker")}
            className={`py-3 rounded-xl transition-all ${role === "worker" ? "bg-white text-teal-600 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
          >
            সার্ভিস প্রোভাইডার
          </button>
        </div>
      </div>
      
      <form className="space-y-5">
        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 ml-1">পুরো নাম</label>
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input 
              type="text" 
              placeholder="যেমন: রহিম শেখ" 
              className="h-14 pl-12 rounded-2xl border-slate-200 focus:ring-teal-500 font-medium"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 ml-1">ইমেইল ঠিকানা</label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input 
              type="email" 
              placeholder="example@mail.com" 
              className="h-14 pl-12 rounded-2xl border-slate-200 focus:ring-teal-500 font-medium"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 ml-1">পাসওয়ার্ড</label>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input 
              type="password" 
              placeholder="কমপক্ষে ৮ অক্ষর" 
              className="h-14 pl-12 rounded-2xl border-slate-200 focus:ring-teal-500 font-medium"
            />
          </div>
        </div>

        <div className="flex items-start gap-3 px-1 py-2">
          <input type="checkbox" className="mt-1 w-4 h-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500" />
          <p className="text-xs text-slate-500 font-medium leading-relaxed">
            আমি আমাদের <Link to="/terms" className="text-teal-600 font-bold hover:underline">শর্তাবলি</Link> এবং <Link to="/privacy-policy" className="text-teal-600 font-bold hover:underline">প্রাইভেসি পলিসি</Link> মেনে নিতে সম্মত।
          </p>
        </div>

        <Button className="w-full h-14 rounded-2xl bg-teal-600 hover:bg-teal-700 text-lg font-black shadow-lg shadow-teal-100 flex items-center justify-center gap-3">
          <UserPlus className="w-5 h-5" />
          নিবন্ধন করুন
        </Button>
      </form>

      <div className="mt-8 pt-6 border-t border-slate-50 text-center">
        <p className="text-slate-500 font-medium inline-block mr-2">ইতিমধ্যেই একাউন্ট আছে?</p>
        <Link to="/login" className="text-teal-600 font-black hover:underline inline-block">
          লগইন করুন
        </Link>
      </div>
    </div>
  );
}
