import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Briefcase, Calendar, Banknote, Clock, ShieldCheck, Zap, Star } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { Badge } from "@/src/components/ui/badge";
import { JobApplyDialog } from "./JobApplyDialog";

export interface JobCardProps {
  job: any;
  key?: any;
}

export default function JobCard({ job }: JobCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-md transition-shadow group border-slate-200">
      <CardContent className="p-5">
        <div className="flex justify-between items-start mb-3">
          <div className="flex flex-wrap gap-2">
            {job.isUrgent && (
              <Badge className="bg-rose-500 hover:bg-rose-600 text-white border-none flex items-center gap-1">
                <Zap className="w-3 h-3 fill-current" />
                জরুরি নিয়োগ
              </Badge>
            )}
            {job.isFeatured && (
              <Badge variant="secondary" className="bg-amber-100 text-amber-700 hover:bg-amber-200 border-none flex items-center gap-1">
                <Star className="w-3 h-3 fill-current" />
                ফিচার্ড
              </Badge>
            )}
          </div>
          <Badge variant="outline" className="text-slate-500 font-normal">
            {job.postedDate}
          </Badge>
        </div>

        <Link to={`/jobs/${job.id}`} className="block group-hover:text-teal-600 transition-colors mb-2">
          <h3 className="text-lg font-bold leading-tight line-clamp-1">{job.title}</h3>
        </Link>
        
        <div className="flex items-center gap-2 mb-4">
          <span className="text-sm font-medium text-slate-700">{job.companyName}</span>
          {job.isVerifiedEmployer && (
            <ShieldCheck className="w-4 h-4 text-blue-500" title="যাচাইকৃত নিয়োগদাতা" />
          )}
        </div>

        <div className="grid grid-cols-2 gap-y-2 gap-x-4 mb-4">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <MapPin className="w-4 h-4 text-slate-400" />
            <span className="truncate">{job.location}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Briefcase className="w-4 h-4 text-slate-400" />
            <span>{job.jobType}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Banknote className="w-4 h-4 text-slate-400" />
            <span className="text-teal-600 font-semibold">{job.salaryRange}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Calendar className="w-4 h-4 text-slate-400" />
            <span className="truncate">শেষ: {job.deadline}</span>
          </div>
        </div>

        {job.shortDescription && (
          <p className="text-sm text-slate-600 line-clamp-2 mb-4">
            {job.shortDescription}
          </p>
        )}

        <div className="flex flex-wrap gap-1.5">
          {job.experience && (
            <Badge variant="secondary" className="bg-slate-100 text-slate-600 font-normal text-[11px]">
              {job.experience}
            </Badge>
          )}
          {job.education && (
            <Badge variant="secondary" className="bg-slate-100 text-slate-600 font-normal text-[11px]">
              {job.education}
            </Badge>
          )}
        </div>
      </CardContent>
      <CardFooter className="p-5 pt-0 flex gap-3">
        <Button asChild variant="outline" className="flex-1 text-sm h-9 border-slate-200">
          <Link to={`/jobs/${job.id}`}>বিস্তারিত</Link>
        </Button>
        <JobApplyDialog job={job} trigger={
          <Button className="flex-1 text-sm h-9 bg-teal-600 hover:bg-teal-700">আবেদন করুন</Button>
        } />
      </CardFooter>
    </Card>
  );
}
