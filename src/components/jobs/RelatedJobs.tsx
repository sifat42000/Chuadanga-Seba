import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { jobPosts } from "@/src/data/mockData";
import JobCard from "./JobCard";

interface RelatedJobsProps {
  currentId: number;
  category: string;
}

export default function RelatedJobs({ currentId, category }: RelatedJobsProps) {
  // Find up to 3 jobs from same category, excluding current
  const related = jobPosts
    .filter(job => job.category === category && job.id !== currentId)
    .slice(0, 3);

  if (related.length === 0) return null;

  return (
    <div className="mt-16">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 flex items-center gap-3">
            <Sparkles className="w-6 h-6 text-amber-500" />
            সম্পর্কিত কাজ
          </h2>
          <p className="text-slate-500 font-medium">একই ক্যাটাগরির আরও কাজের সুযোগ দেখুন।</p>
        </div>
        <Button variant="ghost" asChild className="text-teal-600 hover:text-teal-700 hover:bg-teal-50 font-bold hidden sm:flex">
          <Link to="/jobs" className="flex items-center gap-2">
            সব কাজ দেখুন
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {related.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>

      <Button variant="outline" asChild className="w-full mt-8 sm:hidden h-12 border-slate-200 text-slate-600 font-bold">
        <Link to="/jobs">সব কাজ দেখুন</Link>
      </Button>
    </div>
  );
}
