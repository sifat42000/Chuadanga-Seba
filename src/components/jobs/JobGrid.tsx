import React from "react";
import JobCard from "./JobCard";
import EmptyState from "@/src/components/common/EmptyState";

interface JobGridProps {
  jobs: any[];
  onResetFilters: () => void;
}

export default function JobGrid({ jobs, onResetFilters }: JobGridProps) {
  if (jobs.length === 0) {
    return (
      <EmptyState
        title="কোনো কাজ পাওয়া যায়নি"
        description="আপনার অনুসন্ধান বা ফিল্টারের সাথে মিল পাওয়া যায়নি। অন্য ক্যাটাগরি বা এলাকা দিয়ে আবার চেষ্টা করুন।"
        actionLabel="ফিল্টার মুছে ফেলুন"
        onAction={onResetFilters}
      />
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
      {jobs.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  );
}
