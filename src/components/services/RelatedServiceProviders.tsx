import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { serviceProviders } from "@/src/data/mockData";
import ServiceProviderCard from "./ServiceProviderCard";

interface RelatedServiceProvidersProps {
  currentId: number;
  categoryId: number;
}

export default function RelatedServiceProviders({ currentId, categoryId }: RelatedServiceProvidersProps) {
  const related = serviceProviders
    .filter((p) => p.categoryId === categoryId && p.id !== currentId)
    .slice(0, 4);

  if (related.length === 0) return null;

  return (
    <div className="mt-16">
      <div className="flex items-end justify-between mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900 mb-2">সম্পর্কিত সার্ভিস প্রোভাইডার</h2>
          <p className="text-slate-500 font-medium">একই ক্যাটাগরির আরও সার্ভিস প্রোভাইডার দেখুন।</p>
        </div>
        <Link 
          to="/services" 
          className="group flex items-center gap-2 text-teal-600 font-bold hover:text-teal-700 transition-colors whitespace-nowrap bg-teal-50 px-6 py-3 rounded-2xl"
        >
          সব দেখুন
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {related.map((provider) => (
          <div key={provider.id}>
            <ServiceProviderCard provider={provider} />
          </div>
        ))}
      </div>
    </div>
  );
}
