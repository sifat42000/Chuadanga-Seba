import { useParams, Link } from "react-router-dom";
import { ChevronRight, Home, Search, ArrowLeft, PhoneCall, MessageSquare, CheckCircle2 } from "lucide-react";
import { PublicLayout } from "@/src/layouts/Layouts";
import Container from "@/src/components/common/Container";
import { serviceProviders } from "@/src/data/mockData";
import ServiceProfileHeader from "@/src/components/services/ServiceProfileHeader";
import ServiceProfileInfo from "@/src/components/services/ServiceProfileInfo";
import ServiceProfileContactCard from "@/src/components/services/ServiceProfileContactCard";
import ServiceProfileSkills from "@/src/components/services/ServiceProfileSkills";
import ServiceProfileReviews from "@/src/components/services/ServiceProfileReviews";
import ServiceProfileSafetyNotice from "@/src/components/services/ServiceProfileSafetyNotice";
import RelatedServiceProviders from "@/src/components/services/RelatedServiceProviders";
import ReportProfileDialog from "@/src/components/services/ReportProfileDialog";
import { Button } from "@/src/components/ui/button";

export default function ServiceDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const provider = serviceProviders.find((p) => p.id === Number(id));

  if (!provider) {
    return (
      <Container className="py-20 text-center">
        <div className="max-w-md mx-auto">
          <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-8">
            <Search className="w-12 h-12 text-slate-200" />
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 mb-4">
            সার্ভিস প্রোভাইডার পাওয়া যায়নি
          </h1>
          <p className="text-slate-500 font-medium mb-10">
            আপনি যে প্রোফাইলটি খুঁজছেন সেটি পাওয়া যায়নি অথবা সরানো হয়েছে।
          </p>
          <Button asChild className="h-14 bg-teal-600 hover:bg-teal-700 px-10 rounded-2xl font-bold text-lg">
            <Link to="/services">
              সার্ভিস তালিকায় ফিরে যান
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
            <Link to="/services" className="text-slate-400 hover:text-teal-600">
              সার্ভিস খুঁজুন
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
            <span className="text-teal-600">প্রোফাইল</span>
          </nav>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Main Content */}
            <div className="flex-1 min-w-0">
              <ServiceProfileHeader provider={provider} />
              
              {/* Mobile Contact Card Fallback */}
              <div className="xl:hidden mb-8">
                <ServiceProfileContactCard provider={provider} />
              </div>

              <ServiceProfileInfo provider={provider} />
              <ServiceProfileSkills provider={provider} />
              <ServiceProfileReviews provider={provider} />
              <ServiceProfileSafetyNotice />

              <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-6">
                <div>
                  <h3 className="text-xl font-extrabold text-slate-900 mb-1">আরও সার্ভিস প্রোভাইডার খুঁজছেন?</h3>
                  <p className="text-slate-500 font-medium">ক্যাটাগরি, এলাকা ও রেটিং অনুযায়ী আরও প্রোভাইডার দেখুন।</p>
                </div>
                <Button variant="secondary" asChild className="bg-slate-100 hover:bg-slate-200 text-slate-900 rounded-2xl font-bold h-12 px-8 shrink-0">
                  <Link to="/services">সার্ভিস তালিকায় যান</Link>
                </Button>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="lg:w-[380px] space-y-8 hidden xl:block">
              <ServiceProfileContactCard provider={provider} />
              
              <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 mb-6 border-l-4 border-teal-500 pl-4">যাচাই ও বিশ্বাসযোগ্যতা</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-sm font-bold text-slate-600">
                    <CheckCircle2 className="w-5 h-5 text-teal-500" />
                    ফোন নম্বর যাচাই করা হয়েছে
                  </div>
                  <div className="flex items-center gap-3 text-sm font-bold text-slate-600">
                    <CheckCircle2 className="w-5 h-5 text-teal-500" />
                    অ্যাডমিন কর্তৃক অনুমোদিত
                  </div>
                  <div className="flex items-center gap-3 text-sm font-bold text-slate-600">
                    <CheckCircle2 className="w-5 h-5 text-teal-500" />
                    ভেরিফায়েড প্রোফাইল
                  </div>
                  <div className="flex items-center gap-3 text-sm font-bold text-slate-600">
                    <CheckCircle2 className="w-5 h-5 text-teal-500" />
                    লোকাল এলাকা যুক্ত আছে
                  </div>
                </div>
                
                <ReportProfileDialog />
              </div>
            </aside>
          </div>

          <RelatedServiceProviders currentId={provider.id} categoryId={provider.categoryId} />
        </Container>
      </div>

      {/* Sticky Bottom Mobile Bar */}
      <div className="xl:hidden fixed bottom-6 left-6 right-6 z-50">
        <div className="bg-white/80 backdrop-blur-xl border border-white/20 p-4 rounded-[2rem] shadow-2xl flex gap-3">
          <Button asChild className="flex-1 h-14 bg-teal-600 hover:bg-teal-700 text-white rounded-2xl font-bold text-lg shadow-lg shadow-teal-600/20">
            <a href={`tel:${provider.phone}`} className="flex items-center justify-center gap-2">
              <PhoneCall className="w-5 h-5" />
              কল করুন
            </a>
          </Button>
          <Button asChild variant="outline" className="flex-1 h-14 border-green-200 text-green-700 hover:bg-green-50 rounded-2xl font-bold text-lg">
            <a href={`https://wa.me/${provider.whatsapp}`} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2">
              <MessageSquare className="w-5 h-5" />
              মেসেজ
            </a>
          </Button>
        </div>
      </div>
    </>
  );
}
