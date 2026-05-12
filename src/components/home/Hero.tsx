import { Link } from "react-router-dom";
import { Search, MapPin, ChevronDown } from "lucide-react";
import { motion } from "motion/react";

export default function Hero() {
  return (
    <section className="relative px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-gradient-to-br from-white via-teal-50/20 to-slate-50 border-b border-slate-100 overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-teal-200/20 rounded-full blur-3xl -mr-48 -mt-48 transition-all duration-1000 ease-in-out" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-200/10 rounded-full blur-3xl -ml-32 -mb-32" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight md:leading-[1.1] mb-6 tracking-tight">
            চুয়াডাঙ্গার সেরা লোকাল সার্ভিস ও <br />
            <span className="text-teal-600 bg-clip-text">চাকরির প্ল্যাটফর্ম</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mb-10 leading-relaxed font-medium">
            ইলেকট্রিশিয়ান থেকে শুরু করে রাজমিস্ত্রি — আপনার প্রয়োজনীয় সব দক্ষ কর্মী এখন আপনার হাতের নাগালে। বিশ্বস্ত মানুষের সাথে সরাসরি যোগাযোগ করুন।
          </p>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="bg-white p-2 md:p-3 rounded-2xl shadow-2xl shadow-teal-900/5 border border-slate-200 flex flex-col md:flex-row items-stretch md:items-center gap-2 max-w-3xl"
          >
            <div className="flex-1 flex items-center gap-3 px-4 py-3 md:py-0 border-b md:border-b-0 md:border-r border-slate-100">
              <Search className="w-5 h-5 text-slate-400 shrink-0" />
              <input 
                type="text" 
                placeholder="কি খুঁজছেন? (উদা: প্লাম্বার, ড্রাইভার)" 
                className="w-full outline-none text-slate-700 bg-transparent placeholder:text-slate-400 font-medium py-1"
              />
            </div>
            <div className="flex-1 flex items-center gap-3 px-4 py-3 md:py-0">
              <MapPin className="w-5 h-5 text-slate-400 shrink-0" />
              <div className="flex-1 relative">
                <select className="w-full h-full outline-none bg-transparent text-slate-700 font-bold appearance-none cursor-pointer pr-8 py-1">
                  <option>পুরো চুয়াডাঙ্গা</option>
                  <option>সদর উপজেলা</option>
                  <option>আলমডাঙ্গা</option>
                  <option>দামুড়হুদা</option>
                  <option>জীবননগর</option>
                  <option>দর্শনা</option>
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
            <button className="px-8 py-4 bg-teal-600 text-white rounded-xl font-bold shadow-lg shadow-teal-600/20 hover:bg-teal-700 transition-all hover:scale-[1.02] active:scale-[0.98]">
              অনুসন্ধান
            </button>
          </motion.div>
          
          <div className="mt-8 flex flex-wrap gap-4 items-center">
            <span className="text-sm font-bold text-slate-400 uppercase tracking-wider">জনপ্রিয়:</span>
            {["ইলেকট্রিশিয়ান", "টিচার", "ড্রাইভার", "প্লাম্বার"].map((tag) => (
              <button key={tag} className="px-3 py-1 bg-white border border-slate-200 rounded-full text-xs font-bold text-slate-600 hover:border-teal-500 hover:text-teal-600 transition-all">
                {tag}
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
