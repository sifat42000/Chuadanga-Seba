import Container from "../common/Container";
import SectionHeader from "../common/SectionHeader";
import { ShieldCheck, PhoneCall, Star, MapPin, AlertTriangle, UserCheck } from "lucide-react";

const trustPoints = [
  {
    title: "ফোন নম্বর যাচাই",
    description: "প্রতিটি প্রোভাইডারের মোবাইল নম্বর ও পরিচয় যাচাই করা হয়।",
    icon: PhoneCall,
    color: "bg-blue-50 text-blue-600"
  },
  {
    title: "অ্যাডমিন অনুমোদন",
    description: "দক্ষতা ও তথ্যের সঠিকতা যাচাইয়ের পর প্রোফাইল এপ্রুভ করা হয়।",
    icon: ShieldCheck,
    color: "bg-teal-50 text-teal-600"
  },
  {
    title: "রেটিং ও রিভিউ",
    description: "অন্যান্য গ্রাহকদের বাস্তব অভিজ্ঞতা দেখে সিদ্ধান্ত নিন।",
    icon: Star,
    color: "bg-amber-50 text-amber-600"
  },
  {
    title: "লোকেশন ভিত্তিক",
    description: "আপনার এলাকার সবচেয়ে কাছের প্রোভাইডারদের খুঁজে পান।",
    icon: MapPin,
    color: "bg-indigo-50 text-indigo-600"
  },
  {
    title: "রিপোর্ট সুবিধা",
    description: "যেকোনো সন্দেহজনক পোস্ট বা দুর্ব্যবহার সরাসরি রিপোর্ট করুন।",
    icon: AlertTriangle,
    color: "bg-rose-50 text-rose-600"
  },
  {
    title: "ভেরিফায়েড ব্যাজ",
    description: "অফিসিয়াল ডকুমেন্টস যাচাইকৃত কর্মীদের বিশেষ ব্যাজ।",
    icon: UserCheck,
    color: "bg-emerald-50 text-emerald-600"
  }
];

export default function TrustSection() {
  return (
    <section className="py-24 bg-slate-50">
      <Container>
        <SectionHeader 
          title="বিশ্বস্ত ও যাচাইকৃত প্রোফাইল" 
          subtitle="ভেরিফায়েড প্রোফাইল, রেটিং ও রিভিউ দেখে নিরাপদে সিদ্ধান্ত নিন। আমরা আপনার নিরপত্তা ও সঠিক সেবাকে প্রধান্য দিই।"
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {trustPoints.map((point, index) => (
            <div key={index} className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-teal-900/5 transition-all group">
              <div className={`w-14 h-14 rounded-2xl ${point.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <point.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{point.title}</h3>
              <p className="text-slate-500 text-sm font-medium leading-relaxed">
                {point.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-white p-8 rounded-3xl border border-teal-100 shadow-lg shadow-teal-900/5 max-w-3xl mx-auto flex flex-col md:flex-row items-center gap-6">
          <div className="w-16 h-16 bg-teal-600 text-white rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-teal-600/30">
            <ShieldCheck className="w-10 h-10" />
          </div>
          <div>
            <h4 className="text-lg font-bold text-slate-900 mb-1">নিরাপত্তা বার্তা</h4>
            <p className="text-slate-600 text-sm font-medium leading-relaxed">
              সতর্কতা: কাজ দেওয়ার আগে সবসময় নিজ দায়িত্বে প্রোভাইডারের পরিচয়, কাজের অভিজ্ঞতা ও মূল্য যাচাই করুন। ব্যক্তিগতভাবে দেখা করে কাজ বুঝিয়ে দিন এবং অগ্রিম লেনদেনের ক্ষেত্রে সাবধানতা অবলম্বন করুন।
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
