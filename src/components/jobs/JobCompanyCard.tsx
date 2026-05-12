import { Link } from "react-router-dom";
import { 
  Building2, 
  MapPin, 
  PhoneCall, 
  Calendar, 
  ShieldCheck, 
  ChevronRight,
  ExternalLink,
  Info
} from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Badge } from "@/src/components/ui/badge";

interface JobCompanyCardProps {
  job: any;
}

export default function JobCompanyCard({ job }: JobCompanyCardProps) {
  return (
    <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm sticky top-24">
      <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-3">
        <Building2 className="w-6 h-6 text-teal-600" />
        প্রতিষ্ঠানের তথ্য
      </h3>

      <div className="space-y-6">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center shrink-0">
            <Building2 className="w-8 h-8 text-slate-400" />
          </div>
          <div>
            <div className="flex items-center gap-1.5 mb-1">
              <h4 className="text-lg font-extrabold text-slate-900">{job.companyName}</h4>
              {job.isVerifiedEmployer && (
                <ShieldCheck className="w-4 h-4 text-blue-500" />
              )}
            </div>
            <p className="text-sm font-bold text-slate-500">{job.companyType}</p>
          </div>
        </div>

        <div className="space-y-4 pt-4">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5 text-slate-400" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">এলাকা</p>
              <p className="text-sm font-bold text-slate-900">{job.location}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center shrink-0">
              <PhoneCall className="w-5 h-5 text-slate-400" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">ফোন নম্বর</p>
              <p className="text-sm font-bold text-slate-900">{job.phone || "গোপন রাখা হয়েছে"}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center shrink-0">
              <Calendar className="w-5 h-5 text-slate-400" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">যুক্ত হয়েছেন</p>
              <p className="text-sm font-bold text-slate-900">{job.employerMemberSince || "জানুয়ারি ২০২৪"}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center shrink-0">
              <Building2 className="w-5 h-5 text-slate-400" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">মোট পোস্ট</p>
              <p className="text-sm font-bold text-slate-900">{job.totalCompanyPosts || 1}টি বিজ্ঞপ্তি</p>
            </div>
          </div>
        </div>

        <div className="pt-4 space-y-3">
          <Button asChild className="w-full bg-teal-600 hover:bg-teal-700 h-12 rounded-xl font-bold">
            <a href={`tel:${job.phone}`}>
              <PhoneCall className="mr-2 h-4 w-4" />
              প্রতিষ্ঠানে কল করুন
            </a>
          </Button>
          <Button variant="outline" asChild className="w-full border-slate-200 h-12 rounded-xl font-bold text-slate-600">
            <Link to={`/employer/${job.companyName}`}>আরও চাকরী দেখুন</Link>
          </Button>
        </div>

        <div className="p-4 bg-amber-50 border border-amber-100 rounded-2xl flex gap-3">
          <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <p className="text-[11px] font-medium text-amber-800 leading-relaxed">
            প্রতিষ্ঠানের সকল তথ্য নিজ দায়িত্বে যাচাই করুন। অগ্রিম লেনদেন থেকে বিরত থাকুন।
          </p>
        </div>
      </div>
    </div>
  );
}
