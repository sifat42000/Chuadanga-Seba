import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Lock, LogIn, ChevronRight } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";

export default function LoginPage() {
  const [formData, setFormData] = useState({ email: "", password: "" });

  return (
    <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-slate-200 w-full max-w-md">
      <div className="text-center mb-10 space-y-2">
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">লগইন করুন</h2>
        <p className="text-slate-500 font-medium tracking-tight">আপনার একাউন্টে ফিরে আসুন</p>
      </div>
      
      <form className="space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 ml-1">ইমেইল ঠিকানা</label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input 
              type="email" 
              placeholder="example@mail.com" 
              className="h-14 pl-12 rounded-2xl border-slate-200 focus:ring-teal-500 font-medium"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-center px-1">
            <label className="text-sm font-bold text-slate-700">পাসওয়ার্ড</label>
            <Link to="#" className="text-xs font-bold text-teal-600 hover:underline">পাসওয়ার্ড ভুলে গেছেন?</Link>
          </div>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input 
              type="password" 
              placeholder="••••••••" 
              className="h-14 pl-12 rounded-2xl border-slate-200 focus:ring-teal-500 font-medium"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            />
          </div>
        </div>

        <Button className="w-full h-14 rounded-2xl bg-teal-600 hover:bg-teal-700 text-lg font-black shadow-lg shadow-teal-100 flex items-center justify-center gap-3">
          <LogIn className="w-5 h-5" />
          লগইন
        </Button>
      </form>

      <div className="mt-10 pt-8 border-t border-slate-50 text-center">
        <p className="text-slate-500 font-medium mb-4">আপনার কি কোনো একাউন্ট নেই?</p>
        <Link to="/register">
          <Button variant="outline" className="w-full h-14 rounded-2xl border-slate-200 font-black text-slate-700 flex items-center justify-center gap-2 group">
            নতুন একাউন্ট তৈরি করুন
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
