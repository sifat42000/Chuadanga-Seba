import Container from "../common/Container";
import SectionHeader from "../common/SectionHeader";
import { AlertCircle, Phone, Zap, Droplets, Wrench, Snowflake, Smartphone, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const emergencyCategories = [
  { name: "জরুরি ইলেকট্রিশিয়ান", icon: Zap, color: "text-amber-600" },
  { name: "জরুরি প্লাম্বার", icon: Droplets, color: "text-blue-600" },
  { name: "ড্রাইভার", icon: ArrowRight, color: "text-rose-600" },
  { name: "এসি/ফ্রিজ টেকনিকশিয়ান", icon: Snowflake, color: "text-sky-600" },
  { name: "মোবাইল/কম্পিউটার সার্ভিস", icon: Smartphone, color: "text-indigo-600" },
  { name: "মেকানিক", icon: Wrench, color: "text-purple-600" },
];

export default function EmergencyServices() {
  return (
    <section className="py-20">
      <Container>
        <div className="bg-rose-50 border border-rose-100 rounded-[3rem] p-8 md:p-16 relative overflow-hidden">
          {/* Decorative background icon */}
          <AlertCircle className="absolute -right-16 -bottom-16 w-64 h-64 text-rose-500/10 -rotate-12" />
          
          <div className="relative z-10 max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-rose-600 text-white rounded-full text-xs font-extrabold mb-8 shadow-lg shadow-rose-600/20 uppercase tracking-widest">
              <Zap className="w-4 h-4 fill-current" />
              জরুরি সার্ভিস
            </div>
            
            <SectionHeader 
              title="হঠাৎ সার্ভিস প্রয়োজন?" 
              subtitle="দ্রুত যোগাযোগের জন্য জরুরি সার্ভিস প্রোভাইডার খুঁজুন। আমরা চুয়াডাঙ্গার দক্ষ কর্মীদের তালিকাভুক্ত করেছি যারা জরুরি সেবা প্রদানে প্রস্তুত।"
              align="center"
              className="mb-12"
            />

            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-12">
              {emergencyCategories.map((cat, index) => (
                <div key={index} className="bg-white/80 backdrop-blur-sm p-4 md:p-6 rounded-2xl border border-rose-200 flex flex-col items-center hover:bg-white transition-all cursor-pointer group shadow-sm">
                  <cat.icon className={`w-8 h-8 md:w-10 md:h-10 mb-4 ${cat.color} group-hover:scale-110 transition-transform`} />
                  <span className="text-sm md:text-base font-bold text-slate-800">{cat.name}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col items-center gap-6">
              <Link 
                to="/services?urgent=true"
                className="inline-flex items-center gap-3 px-10 py-5 bg-rose-600 text-white rounded-2xl font-bold text-lg shadow-2xl shadow-rose-600/30 hover:bg-rose-700 transition-all hover:scale-[1.02]"
              >
                জরুরি প্রোভাইডার দেখুন <Phone className="w-5 h-5 fill-current" />
              </Link>
              
              <div className="flex items-start gap-3 bg-white/50 backdrop-blur-sm border border-rose-200 p-4 rounded-2xl max-w-xl">
                <AlertCircle className="w-6 h-6 text-rose-600 shrink-0 mt-0.5" />
                <p className="text-xs md:text-sm text-slate-600 font-bold leading-relaxed text-left">
                  সতর্কবার্তা: জরুরি সেবা নেওয়ার আগে পরিচয়, কাজের খরচ ও ভেরিফিকেশন ব্যাজ নিজে যাচাই করুন। কোনো আর্থিক লেনদেনের আগে সতর্ক থাকুন।
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
