import { 
  ClipboardList, 
  Target, 
  GraduationCap, 
  Clock, 
  Users, 
  Calendar, 
  Gift, 
  Wrench,
  CheckCircle2
} from "lucide-react";
import { Badge } from "@/src/components/ui/badge";

interface JobDetailsInfoProps {
  job: any;
}

export default function JobDetailsInfo({ job }: JobDetailsInfoProps) {
  const overviewItems = [
    { icon: <Clock className="w-5 h-5 text-teal-600" />, label: "কাজের ধরন", value: job.jobType },
    { icon: <GraduationCap className="w-5 h-5 text-teal-600" />, label: "শিক্ষাগত যোগ্যতা", value: job.education },
    { icon: <Target className="w-5 h-5 text-teal-600" />, label: "অভিজ্ঞতা", value: job.experience },
    { icon: <Users className="w-5 h-5 text-teal-600" />, label: "পদের সংখ্যা", value: `${job.vacancy || 1} জন` },
    { icon: <Calendar className="w-5 h-5 text-teal-600" />, label: "শেষ তারিখ", value: job.deadline },
    { icon: <Gift className="w-5 h-5 text-teal-600" />, label: "বেতন", value: job.salaryRange },
  ];

  return (
    <div className="space-y-8">
      {/* Job Overview */}
      <section className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm">
        <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-3">
          <ClipboardList className="w-6 h-6 text-teal-600" />
          চাকরির সংক্ষিপ্ত তথ্য
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {overviewItems.map((item, index) => (
            <div key={index} className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="p-2 bg-white rounded-xl shadow-sm">
                {item.icon}
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-0.5">{item.label}</p>
                <p className="text-sm font-extrabold text-slate-900">{item.value}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Description */}
      <section className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm">
        <h3 className="text-xl font-bold text-slate-900 mb-6 border-l-4 border-teal-500 pl-4">কাজের বিবরণ</h3>
        <div className="prose prose-slate max-w-none">
          <p className="text-slate-600 leading-relaxed whitespace-pre-line">
            {job.fullDescription || job.shortDescription}
          </p>
        </div>
      </section>

      {/* Responsibilities & Requirements */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900 mb-6 border-l-4 border-teal-500 pl-4">দায়িত্বসমূহ</h3>
          <ul className="space-y-3">
            {(job.responsibilities || [
              "কাস্টমারদের সাথে সুসম্পর্ক বজায় রাখা।",
              "দোকানের পন্যের যত্ন নেওয়া।",
              "সঠিক সময়ে কাজে আসা ও দায়িত্ব পালন করা।"
            ]).map((item: string, i: number) => (
              <li key={i} className="flex items-start gap-3 text-slate-600 font-medium">
                <CheckCircle2 className="w-5 h-5 text-teal-500 shrink-0 mt-0.5" />
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900 mb-6 border-l-4 border-rose-500 pl-4">যোগ্যতা ও শর্তাবলি</h3>
          <ul className="space-y-3">
            {(job.requirements || [
              "নূন্যতম এসএসসি পাস হতে হবে।",
              "চুয়াডাঙ্গা সদরের বাসিন্দা হতে হবে।",
              "ব্যবহার হতে হবে অমায়িক ও মার্জিত।"
            ]).map((item: string, i: number) => (
              <li key={i} className="flex items-start gap-3 text-slate-600 font-medium">
                <CheckCircle2 className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                {item}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Benefits */}
      {job.benefits && (
        <section className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900 mb-6 border-l-4 border-amber-500 pl-4">সুবিধাসমূহ</h3>
          <div className="flex flex-wrap gap-3">
            {job.benefits.map((benefit: string, i: number) => (
              <div key={i} className="px-4 py-3 bg-amber-50 text-amber-700 border border-amber-100 rounded-2xl text-sm font-bold flex items-center gap-2">
                <Gift className="w-4 h-4" />
                {benefit}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {job.skills && (
        <section className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900 mb-6 border-l-4 border-indigo-500 pl-4">প্রয়োজনীয় দক্ষতা</h3>
          <div className="flex flex-wrap gap-2">
            {job.skills.map((skill: string, i: number) => (
              <Badge key={i} variant="secondary" className="bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border-none px-4 py-1.5 rounded-full text-sm font-bold">
                {skill}
              </Badge>
            ))}
          </div>
        </section>
      )}

      {/* How to Apply */}
      <section className="bg-teal-600 rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-lg shadow-teal-600/20">
        <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
        <h3 className="text-xl font-bold mb-4 relative z-10 flex items-center gap-3">
          <ClipboardList className="w-6 h-6" />
          কীভাবে আবেদন করবেন?
        </h3>
        <p className="text-teal-50 font-medium mb-6 relative z-10 leading-relaxed">
          আবেদন করার জন্য উপরের 'এখনই আবেদন করুন' বাটনে ক্লিক করে আপনার তথ্য সাবমিট করুন। এছাড়া নিচে দেওয়া প্রতিষ্ঠানের মোবাইল নম্বর বা হোয়াটসঅ্যাপে সরাসরি যোগাযোগ করতে পারেন।
        </p>
        <div className="flex flex-col sm:flex-row gap-4 relative z-10">
          <div className="bg-white/20 backdrop-blur-md p-4 rounded-2xl flex items-center gap-4 transition-all hover:bg-white/30 border border-white/10">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
              <Clock className="w-5 h-5 text-teal-600" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-teal-100 uppercase uppercase tracking-wider">আবেদনের সময়</p>
              <p className="text-sm font-extrabold">{job.deadline}</p>
            </div>
          </div>
          <div className="bg-white/20 backdrop-blur-md p-4 rounded-2xl flex items-center gap-4 transition-all hover:bg-white/30 border border-white/10">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
              <Users className="w-5 h-5 text-teal-600" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-teal-100 uppercase uppercase tracking-wider">পদের সংখ্যা</p>
              <p className="text-sm font-extrabold">{job.vacancy || 1} জন</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
