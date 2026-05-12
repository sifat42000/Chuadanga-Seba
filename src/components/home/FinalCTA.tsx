import Container from "../common/Container";
import { Link } from "react-router-dom";
import { Briefcase, UserPlus, FileText } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="py-24 bg-white">
      <Container>
        <div className="bg-slate-900 rounded-[3rem] p-8 md:p-20 text-center relative overflow-hidden shadow-2xl shadow-slate-900/40">
          {/* Decorative background blobs */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-teal-500/10 rounded-full blur-[100px] -mr-48 -mt-48" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[100px] -ml-48 -mb-48" />
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-6">
              আজই চুয়াডাঙ্গার লোকাল সার্ভিস নেটওয়ার্কে <span className="text-teal-400">যুক্ত হোন</span>
            </h2>
            
            <p className="text-teal-50/70 text-lg md:text-xl font-medium mb-12 leading-relaxed">
              আপনি কাজ খুঁজছেন, কর্মী খুঁজছেন বা আপনার সার্ভিস এলাকার মানুষকে দিতে চান—সবকিছু শুরু করুন চুয়াডাঙ্গা সেবা থেকে।
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link 
                to="/services"
                className="w-full sm:w-auto px-10 py-5 bg-teal-500 text-slate-900 rounded-2xl font-bold text-lg shadow-xl shadow-teal-500/20 hover:bg-teal-400 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-3"
              >
                <Briefcase className="w-6 h-6" />
                সার্ভিস খুঁজুন
              </Link>
              <Link 
                to="/register?role=worker"
                className="w-full sm:w-auto px-10 py-5 bg-white text-slate-900 rounded-2xl font-bold text-lg shadow-xl hover:bg-slate-50 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-3"
              >
                <UserPlus className="w-6 h-6" />
                প্রোফাইল তৈরি করুন
              </Link>
              <Link 
                to="/post-job"
                className="w-full sm:w-auto px-10 py-5 bg-slate-800 text-white rounded-2xl font-bold text-lg shadow-xl hover:bg-slate-700 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-3 border border-slate-700"
              >
                <FileText className="w-6 h-6" />
                চাকরি পোস্ট করুন
              </Link>
            </div>

            <p className="mt-12 text-slate-400 text-sm font-bold flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
              <span>১০০% চুয়াডাঙ্গা ভিত্তিক</span>
              <span>কোনো চার্জ ছাড়াই সরাসরি যোগাযোগ</span>
              <span>ভেরিফায়েড লোকাল নেটওয়ার্ক</span>
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
