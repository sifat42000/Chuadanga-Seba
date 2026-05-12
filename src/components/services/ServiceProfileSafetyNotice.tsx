import { ShieldAlert, Info, AlertTriangle, PhoneCall, UserCheck } from "lucide-react";

export default function ServiceProfileSafetyNotice() {
  const safetyTips = [
    { icon: UserCheck, text: "সার্ভিস শুরুর আগে প্রোভাইডারের পরিচয় যাচাই করুন।" },
    { icon: PhoneCall, text: "কাজের খরচ ও সময় আগে থেকেই নিশ্চিত হয়ে নিন।" },
    { icon: AlertTriangle, text: "কোনো অগ্রিম টাকা লেনদেন করার আগে সতর্ক থাকুন।" },
    { icon: Info, text: "সঠিক ঠিকানা ও কাজের ধরন বিস্তারিত বুঝিয়ে বলুন।" },
  ];

  return (
    <div className="bg-slate-900 rounded-[2.5rem] p-8 md:p-10 border border-slate-800 shadow-xl mb-8 overflow-hidden relative">
      {/* Decorative background circle */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl -mr-32 -mt-32" />
      
      <div className="relative z-10">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 bg-teal-500/20 rounded-2xl flex items-center justify-center">
            <ShieldAlert className="w-7 h-7 text-teal-400" />
          </div>
          <h2 className="text-2xl font-extrabold text-white">নিরাপত্তা ও সতর্কতা</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {safetyTips.map((tip, idx) => (
            <div key={idx} className="flex gap-4 items-start p-4 bg-white/5 rounded-2xl border border-white/10">
              <div className="w-8 h-8 rounded-full bg-teal-500/10 flex items-center justify-center shrink-0">
                <tip.icon className="w-4 h-4 text-teal-400" />
              </div>
              <p className="text-slate-300 font-medium text-sm leading-relaxed">
                {tip.text}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 p-6 bg-amber-400/10 border border-amber-400/20 rounded-2xl">
          <p className="text-amber-200 text-sm font-bold leading-relaxed text-center">
            সতর্কবাণী: কাজ দেওয়ার আগে সার্ভিস প্রোভাইডারের পরিচয়, অভিজ্ঞতা ও খরচ নিজ দায়িত্বে যাচাই করার জন্য বিশেষভাবে অনুরোধ করা হলো। চুয়াডাঙ্গা লোকাল হায়ার শুধু মাধ্যম হিসেবে কাজ করে।
          </p>
        </div>
      </div>
    </div>
  );
}
