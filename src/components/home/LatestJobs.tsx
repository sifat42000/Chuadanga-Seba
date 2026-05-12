import { jobPosts } from "@/src/data/mockData";
import SectionHeader from "../common/SectionHeader";
import Container from "../common/Container";
import StatusBadge from "../common/StatusBadge";
import { Briefcase, MapPin, Calendar, Banknote, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function LatestJobs() {
  return (
    <section className="py-20 bg-white">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <SectionHeader 
            title="সর্বশেষ চাকরির বিজ্ঞপ্তি" 
            subtitle="চুয়াডাঙ্গার দোকান, অফিস, রেস্টুরেন্ট ও ব্যবসার নতুন কাজের সুযোগ।"
            className="mb-0"
          />
          <Link 
            to="/jobs" 
            className="text-teal-600 font-bold flex items-center gap-2 hover:gap-3 transition-all"
          >
            সব চাকরি দেখুন <ChevronRight className="w-5 h-5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {jobPosts.map((job) => (
            <div 
              key={job.id}
              className="group bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-teal-900/5 transition-all hover:-translate-y-1 relative"
            >
              {job.isUrgent && (
                <div className="absolute top-6 right-6">
                  <StatusBadge status="urgent" />
                </div>
              )}
              
              <div className="mb-6">
                <div className="w-14 h-14 bg-slate-50 text-slate-400 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-teal-50 group-hover:text-teal-600 transition-colors">
                  <Briefcase className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 leading-snug group-hover:text-teal-700 transition-colors">
                  {job.title}
                </h3>
                <p className="text-slate-500 font-bold text-sm mb-6 flex items-center gap-1.5 underline decoration-slate-200 underline-offset-4">
                  {job.companyName}
                </p>
                
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-slate-500 text-sm font-medium">
                    <MapPin className="w-4 h-4 text-slate-400" />
                    {job.location}
                  </div>
                  <div className="flex items-center gap-3 text-slate-500 text-sm font-medium">
                    <Banknote className="w-4 h-4 text-slate-400" />
                    বেতন: {job.salaryRange}
                  </div>
                  <div className="flex items-center gap-3 text-cyan-600 text-sm font-bold">
                    <Calendar className="w-4 h-4" />
                    শেষ সময়: {job.deadline}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-6 border-t border-slate-50">
                <span className="px-3 py-1 bg-slate-50 text-slate-500 rounded-lg text-xs font-bold uppercase tracking-wider">
                  {job.jobType}
                </span>
                <Link 
                  to={`/jobs/${job.id}`}
                  className="ml-auto text-teal-600 font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all"
                >
                  বিস্তারিত দেখুন <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
