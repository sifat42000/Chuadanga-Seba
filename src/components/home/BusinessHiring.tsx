import Container from "../common/Container";
import { Link } from "react-router-dom";
import { CheckCircle2, Briefcase, Users, Zap, TrendingUp } from "lucide-react";

export default function BusinessHiring() {
  const benefits = [
    "সহজে চাকরির বিজ্ঞপ্তি পোস্ট করুন",
    "চুয়াডাঙ্গার লোকাল আবেদনকারী পান",
    "সরাসরি ইন্টারভিউয়ের ব্যবস্থা",
    "সেরা কর্মী বাছাইয়ের সুযোগ"
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-teal-50 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2" />
      
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-100 text-amber-700 rounded-lg text-xs font-bold mb-6">
              <Zap className="w-3.5 h-3.5" />
              নিয়োগদাতাদের জন্য
            </div>
            
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 leading-tight mb-6">
              আপনার ব্যবসার জন্য <br />
              <span className="text-teal-600">সেরা কর্মী খুঁজছেন?</span>
            </h2>
            
            <p className="text-lg text-slate-600 mb-8 font-medium leading-relaxed">
              আপনার দোকান, শোরুম, অফিস বা প্রতিষ্ঠানের জন্য বিশ্বস্ত ও দক্ষ কর্মী খুঁজে পাওয়া এখন আরও সহজ। স্থানীয় আবেদনকারীদের প্রোফাইল দেখুন ও দ্রুত নিয়োগ দিন।
            </p>

            <ul className="space-y-4 mb-10">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-center gap-3 text-slate-700 font-bold">
                  <div className="w-6 h-6 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  {benefit}
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/post-job"
                className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold shadow-xl hover:bg-slate-800 transition-all flex items-center justify-center gap-3"
              >
                <Briefcase className="w-5 h-5" />
                চাকরি পোস্ট করুন
              </Link>
              <Link 
                to="/register?role=employer"
                className="px-8 py-4 border-2 border-slate-200 text-slate-700 rounded-2xl font-bold hover:bg-slate-50 transition-all text-center"
              >
                নিয়োগদাতা হিসেবে যুক্ত হোন
              </Link>
            </div>
          </div>

          <div className="relative">
            {/* Visual cards representing hiring board */}
            <div className="relative bg-slate-100 rounded-[3rem] p-12 aspect-square flex items-center justify-center lg:rotate-3">
              <div className="absolute top-8 left-8 bg-white p-6 rounded-3xl shadow-2xl shadow-slate-900/10 border border-slate-50 w-full max-w-[280px] -rotate-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-2xl font-bold text-lg bg-teal-600 text-white flex items-center justify-center">
                    ১০
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">নতুন আবেদন</h4>
                    <p className="text-xs text-slate-500 font-bold">গত ২৪ ঘণ্টায়</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full w-[70%] bg-teal-500 rounded-full" />
                  </div>
                  <p className="text-[10px] text-right text-slate-400 font-bold">ভেরিফায়েড প্রার্থী: ৭ জন</p>
                </div>
              </div>

              <div className="absolute bottom-12 right-0 bg-slate-900 p-8 rounded-[2.5rem] shadow-2xl text-white w-full max-w-[320px] rotate-3">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
                    <Users className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-xl font-bold leading-tight">কর্মী ব্যবস্থাপনা প্যানেল</h4>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/10 p-3 rounded-xl">
                    <TrendingUp className="w-5 h-5 mb-2" />
                    <p className="text-xs font-bold text-white/60">বৃদ্ধি</p>
                    <p className="text-lg font-bold">+৪৫%</p>
                  </div>
                  <div className="bg-white/10 p-3 rounded-xl">
                    <CheckCircle2 className="w-5 h-5 mb-2" />
                    <p className="text-xs font-bold text-white/60">নিয়োগ</p>
                    <p className="text-lg font-bold">৮ জন</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
