import { useParams, Link } from "react-router-dom";
import { ChevronRight, Home, Search, ArrowLeft, PhoneCall, MessageSquare } from "lucide-react";
import { PublicLayout } from "@/src/layouts/Layouts";
import Container from "@/src/components/common/Container";
import { jobPosts } from "@/src/data/mockData";
import JobDetailsHeader from "@/src/components/jobs/JobDetailsHeader";
import JobDetailsInfo from "@/src/components/jobs/JobDetailsInfo";
import JobCompanyCard from "@/src/components/jobs/JobCompanyCard";
import RelatedJobs from "@/src/components/jobs/RelatedJobs";
import ReportJobDialog from "@/src/components/jobs/ReportJobDialog";
import { JobApplyDialog } from "@/src/components/jobs/JobApplyDialog";
import { Button } from "@/src/components/ui/button";

export default function JobDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const job = jobPosts.find((j) => j.id === Number(id));

  if (!job) {
    return (
      <Container className="py-20 text-center">
        <div className="max-w-md mx-auto">
          <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-8">
            <Search className="w-12 h-12 text-slate-200" />
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 mb-4">
            চাকরির বিজ্ঞপ্তি পাওয়া যায়নি
          </h1>
          <p className="text-slate-500 font-medium mb-10">
            আপনি যে চাকরির বিজ্ঞপ্তিটি খুঁজছেন সেটি পাওয়া যায়নি অথবা সরানো হয়েছে।
          </p>
          <Button asChild className="h-14 bg-teal-600 hover:bg-teal-700 px-10 rounded-2xl font-bold text-lg">
            <Link to="/jobs">
              চাকরির তালিকায় ফিরে যান
            </Link>
          </Button>
        </div>
      </Container>
    );
  }

  return (
    <>
      <div className="bg-slate-50 pt-6 pb-20">
        <Container>
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-sm font-bold mb-8 overflow-x-auto whitespace-nowrap pb-2">
            <Link to="/" className="text-slate-400 hover:text-teal-600 flex items-center gap-1">
              <Home className="w-3.5 h-3.5" />
              হোম
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
            <Link to="/jobs" className="text-slate-400 hover:text-teal-600">
              কাজ খুঁজুন
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
            <span className="text-teal-600">চাকরির বিজ্ঞপ্তি</span>
          </nav>

          <Button variant="ghost" asChild className="mb-6 -ml-2 text-slate-500 font-bold hover:text-teal-600 hover:bg-transparent">
            <Link to="/jobs" className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              তালিকায় ফিরে যান
            </Link>
          </Button>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Main Content */}
            <div className="flex-1 min-w-0">
              <JobDetailsHeader job={job} />
              
              <div className="lg:hidden mb-8">
                <JobCompanyCard job={job} />
              </div>

              <JobDetailsInfo job={job} />
              
              <div className="mt-8">
                <ReportJobDialog />
              </div>
            </div>

            {/* Sidebar */}
            <aside className="lg:w-[380px] space-y-8 hidden lg:block">
              <JobCompanyCard job={job} />
              
              <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 mb-6 border-l-4 border-teal-500 pl-4">পরামর্শ</h3>
                <p className="text-sm text-slate-600 leading-relaxed font-medium">
                  যোগ্যতা অনুযায়ী আবেদন করুন এবং প্রয়োজনীয় তথ্যাদি সঠিকভাবে প্রদান করুন। কোনো প্রতিষ্ঠান টাকা চাইলে সতর্ক থাকুন।
                </p>
              </div>
            </aside>
          </div>

          <RelatedJobs currentId={job.id} category={job.category} />
        </Container>
      </div>

      {/* Sticky Bottom Mobile Bar */}
      <div className="lg:hidden fixed bottom-6 left-6 right-6 z-50">
        <div className="bg-white/80 backdrop-blur-xl border border-white/20 p-4 rounded-[2rem] shadow-2xl flex gap-3">
          <JobApplyDialog job={job} trigger={
            <Button className="flex-1 h-14 bg-teal-600 hover:bg-teal-700 text-white rounded-2xl font-bold text-lg shadow-lg shadow-teal-600/20">
              আবেদন করুন
            </Button>
          } />
          <Button asChild variant="outline" className="h-14 w-14 border-slate-200 bg-white text-slate-600 rounded-2xl p-0">
            <a href={`tel:${job.phone}`}>
              <PhoneCall className="w-6 h-6" />
            </a>
          </Button>
        </div>
      </div>
    </>
  );
}
