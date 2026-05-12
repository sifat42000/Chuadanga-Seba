import { Link } from "react-router-dom";
import { MessageSquarePlus, ArrowRight } from "lucide-react";

export default function ServiceRequestCTA() {
  return (
    <div className="bg-teal-600 rounded-3xl p-8 text-white shadow-xl shadow-teal-600/20 relative overflow-hidden">
      <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
      
      <div className="relative z-10">
        <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
          <MessageSquarePlus className="w-6 h-6 text-white" />
        </div>
        
        <h3 className="text-xl font-bold mb-3 leading-tight">
          প্রয়োজনীয় সার্ভিস পাচ্ছেন না?
        </h3>
        
        <p className="text-teal-50 text-sm font-medium mb-8 leading-relaxed opacity-90">
          আপনার কী দরকার লিখে পোস্ট করুন। আগ্রহী সার্ভিস প্রোভাইডাররা আপনার সাথে যোগাযোগ করবে।
        </p>
        
        <Link 
          to="/post-service-need"
          className="inline-flex items-center gap-2 px-6 py-3 bg-white text-teal-700 rounded-xl font-bold text-sm shadow-lg hover:bg-teal-50 transition-all group"
        >
          সার্ভিস অনুরোধ পোস্ট করুন
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
