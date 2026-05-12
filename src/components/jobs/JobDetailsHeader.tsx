import { MapPin, Briefcase, Calendar, Banknote, ShieldCheck, Share2, PhoneCall, Star, Zap } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Badge } from "@/src/components/ui/badge";
import { JobApplyDialog } from "./JobApplyDialog";

interface JobDetailsHeaderProps {
  job: any;
}

export default function JobDetailsHeader({ job }: JobDetailsHeaderProps) {
  return (
    <div className="bg-white rounded-[2.5rem] p-6 sm:p-10 border border-slate-100 shadow-sm mb-8">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex-1">
          <div className="flex flex-wrap gap-2 mb-4">
            {job.isUrgent && (
              <Badge className="bg-rose-500 hover:bg-rose-600 text-white border-none flex items-center gap-1.5 py-1 px-3">
                <Zap className="w-3.5 h-3.5 fill-current" />
                জরুরি নিয়োগ
              </Badge>
            )}
            {job.isFeatured && (
              <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-200 border-none flex items-center gap-1.5 py-1 px-3">
                <Star className="w-3.5 h-3.5 fill-current" />
                ফিচার্ড পোস্ট
              </Badge>
            )}
            <Badge variant="outline" className="border-slate-200 text-slate-500 font-normal py-1 px-3">
              পোস্ট করা হয়েছে: {job.postedDate}
            </Badge>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 mb-4 leading-tight">
            {job.title}
          </h1>

          <div className="flex flex-wrap items-center gap-y-3 gap-x-6 text-slate-600">
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-900">{job.companyName}</span>
              {job.isVerifiedEmployer && (
                <ShieldCheck className="w-5 h-5 text-blue-500" />
              )}
            </div>
            <div className="flex items-center gap-2 text-sm font-medium">
              <MapPin className="w-4 h-4 text-slate-400" />
              {job.location}
            </div>
            <div className="flex items-center gap-2 text-sm font-medium">
              <Briefcase className="w-4 h-4 text-slate-400" />
              {job.jobType}
            </div>
            <div className="flex items-center gap-2 text-sm font-bold text-teal-600">
              <Banknote className="w-4 h-4" />
              বেতন: {job.salaryRange}
            </div>
            <div className="flex items-center gap-2 text-sm font-medium text-rose-600">
              <Calendar className="w-4 h-4" />
              শেষ তারিখ: {job.deadline}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row lg:flex-col gap-3 min-w-[200px]">
          <JobApplyDialog job={job} trigger={
            <Button className="h-14 bg-teal-600 hover:bg-teal-700 text-white rounded-2xl font-bold text-lg px-8 shadow-lg shadow-teal-600/20 w-full transition-all active:scale-95">
              এখনই আবেদন করুন
            </Button>
          } />
          <div className="flex gap-2">
            <Button variant="outline" className="flex-1 h-12 border-slate-200 text-slate-600 rounded-xl font-bold">
              <PhoneCall className="mr-2 w-4 h-4" />
              কল করুন
            </Button>
            <Button variant="outline" size="icon" className="h-12 w-12 border-slate-200 rounded-xl">
              <Share2 className="w-4 h-4 text-slate-600" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
