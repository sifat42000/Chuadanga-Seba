import { useState } from "react";
import { Search, MapPin, ChevronDown, ShieldCheck, Phone, Zap, Users } from "lucide-react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { locations } from "@/src/data/mockData";

export default function HeroSection() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLocation, setSelectedLocation] = useState(locations[0].name);
  const navigate = useNavigate();

  const handleSearch = () => {
    navigate(`/services?q=${searchTerm}&location=${selectedLocation}`);
  };

  return (
    <section className="relative px-4 sm:px-6 lg:px-8 py-16 md:py-28 bg-gradient-to-br from-white via-teal-50/30 to-blue-50/20 overflow-hidden border-b border-slate-100">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-teal-200/20 rounded-full blur-[120px] -mr-64 -mt-64" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-200/20 rounded-full blur-[100px] -ml-48 -mb-48" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-teal-600 text-white rounded-full text-xs font-bold mb-6 shadow-lg shadow-teal-600/20">
            <ShieldCheck className="w-3.5 h-3.5" />
            চুয়াডাঙ্গার এক নম্বর লোকাল মার্কেটপ্লেস
          </div>
          
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-[1.1] mb-6 tracking-tight">
            চুয়াডাঙ্গায় কাজ, কর্মী ও <br />
            <span className="text-teal-600">সেবা খুঁজুন সহজেই</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed font-medium">
            আপনার এলাকার বিশ্বস্ত সার্ভিস প্রোভাইডার, চাকরির সুযোগ এবং দক্ষ কর্মী খুঁজে নিন এক জায়গায়। সরাসরি যোগাযোগ করুন কোনো মাধ্যম ছাড়াই।
          </p>

          <div className="bg-white p-2 md:p-3 rounded-3xl shadow-2xl shadow-teal-900/10 border border-slate-100 flex flex-col md:flex-row gap-2 max-w-2xl">
            <div className="flex-1 flex items-center gap-3 px-4 py-3 md:py-0 border-b md:border-b-0 md:border-r border-slate-100">
              <Search className="w-5 h-5 text-slate-400" />
              <input 
                type="text" 
                placeholder="কী সার্ভিস বা কাজ খুঁজছেন?" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full outline-none text-slate-700 bg-transparent placeholder:text-slate-400 font-medium py-1"
              />
            </div>
            <div className="flex-1 flex items-center gap-3 px-4 py-3 md:py-0">
              <MapPin className="w-5 h-5 text-slate-400" />
              <div className="flex-1 relative">
                <select 
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full outline-none bg-transparent text-slate-700 font-bold appearance-none cursor-pointer pr-8 py-1"
                >
                  {locations.map(loc => (
                    <option key={loc.id} value={loc.name}>{loc.name}</option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
            <button 
              onClick={handleSearch}
              className="px-8 py-4 bg-teal-600 text-white rounded-2xl font-bold shadow-lg shadow-teal-600/20 hover:bg-teal-700 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              অনুসন্ধান
            </button>
          </div>

          <div className="mt-8 flex flex-wrap gap-6 items-center">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-500">
              <Zap className="w-5 h-5 text-amber-500" />
              ২৪/৭ জরুরি সেবা
            </div>
            <div className="flex items-center gap-2 text-sm font-bold text-slate-500">
              <Phone className="w-5 h-5 text-teal-500" />
              দ্রুত যোগাযোগ
            </div>
            <div className="flex items-center gap-2 text-sm font-bold text-slate-500">
              <Users className="w-5 h-5 text-blue-500" />
              ৫০০+ ভেরিফায়েড কর্মী
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hidden lg:grid grid-cols-2 gap-6 relative"
        >
          {/* Decorative elements behind cards */}
          <div className="absolute inset-0 bg-teal-600/5 rounded-[3rem] -rotate-3" />
          
          <div className="space-y-6 pt-12">
            <div className="bg-white p-6 rounded-3xl shadow-xl shadow-teal-900/5 border border-slate-100 hover:scale-105 transition-transform cursor-pointer">
              <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mb-4">
                <Zap className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-slate-900 mb-1">ইলেকট্রিশিয়ান</h4>
              <p className="text-xs text-slate-500 font-bold uppercase">৪৫ জন প্রোফাইল</p>
            </div>
            
            <div className="bg-white p-6 rounded-3xl shadow-xl shadow-teal-900/5 border border-slate-100 hover:scale-105 transition-transform cursor-pointer">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-4">
                <Users className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-slate-900 mb-1">হোম টিউটর</h4>
              <p className="text-xs text-slate-500 font-bold uppercase">৮৫ জন প্রোফাইল</p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-teal-600 p-8 rounded-3xl shadow-2xl shadow-teal-600/30 text-white hover:scale-105 transition-transform cursor-pointer">
              <h3 className="text-2xl font-bold mb-2">চাকরি খুঁজছেন?</h3>
              <p className="text-teal-50 text-sm mb-6 leading-relaxed">১০০+ নতুন চাকরির বিজ্ঞপ্তি চুয়াডাঙ্গার বিভিন্ন প্রতিষ্ঠানে।</p>
              <button className="bg-white text-teal-700 px-4 py-2 rounded-xl text-sm font-bold">লিস্ট দেখুন</button>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-xl shadow-teal-900/5 border border-slate-100 hover:scale-105 transition-transform cursor-pointer">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-slate-100 border-2 border-white shadow-sm" />
                <div>
                  <h4 className="text-sm font-bold text-slate-900">রহিম উদ্দিন</h4>
                  <div className="flex items-center gap-1 text-[10px] bg-teal-50 text-teal-700 px-1.5 py-0.5 rounded-full font-bold">
                    <ShieldCheck className="w-2.5 h-2.5" />
                    ভেরিফায়েড
                  </div>
                </div>
              </div>
              <p className="text-xs text-slate-500 font-medium">"সময়মতো ও নিখুঁত ইলেকট্রিক কাজের গ্যারান্টি দিচ্ছি।"</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
