import { Link } from "react-router-dom";
import { Briefcase, Info, Mail, Phone, ShieldCheck, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-teal-600 p-1.5 rounded-lg">
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-teal-700 tracking-tight">চুয়াডাঙ্গা সেবা</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">
              চুয়াডাঙ্গার মানুষের জন্য বিশ্বস্ত লোকাল সার্ভিস এবং চাকরির সংযোগকারী একমাত্র প্ল্যাটফর্ম।
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-slate-900 mb-4 text-sm uppercase tracking-wider">লিঙ্ক</h4>
            <ul className="space-y-2 text-sm text-slate-600 font-medium">
              <li><Link to="/" className="hover:text-teal-600 transition-colors">হোম</Link></li>
              <li><Link to="/services" className="hover:text-teal-600 transition-colors">সার্ভিস খুঁজুন</Link></li>
              <li><Link to="/jobs" className="hover:text-teal-600 transition-colors">কাজ খুঁজুন</Link></li>
              <li><Link to="/workers" className="hover:text-teal-600 transition-colors">কর্মী খুঁজুন</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-4 text-sm uppercase tracking-wider">সহায়তা</h4>
            <ul className="space-y-2 text-sm text-slate-600 font-medium">
              <li><Link to="/about" className="hover:text-teal-600 transition-colors">আমাদের সম্পর্কে</Link></li>
              <li><Link to="/contact" className="hover:text-teal-600 transition-colors">যোগাযোগ</Link></li>
              <li><Link to="/terms" className="hover:text-teal-600 transition-colors">শর্তাবলি</Link></li>
              <li><Link to="/privacy-policy" className="hover:text-teal-600 transition-colors">প্রাইভেসি পলিসি</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-4 text-sm uppercase tracking-wider">নিরাপত্তা</h4>
            <div className="bg-slate-50 p-4 rounded-2xl mb-6">
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                যেকোনো লেনদেনের আগে সার্ভিস প্রোভাইডারের প্রোফাইল এবং রিভিউ যাচাই করুন। অগ্রিম অর্থ প্রদানের ক্ষেত্রে সতর্ক থাকুন।
              </p>
            </div>
            <ul className="space-y-2 text-sm text-slate-600 font-medium">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-teal-600" />
                <span>চুয়াডাঙ্গা সদর, বাংলাদেশ</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-teal-600" />
                <span>info@chuadangaseba.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-100 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm font-medium">
            © ২০২৪ চুয়াডাঙ্গা সেবা | সকল স্বত্ব সংরক্ষিত।
          </p>
          <div className="flex gap-4 items-center">
             <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
               <ShieldCheck className="w-4 h-4 text-teal-500" />
               ১০০% নিরাপদ ও বিশ্বস্ত
             </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
