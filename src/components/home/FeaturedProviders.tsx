import { featuredProviders } from "@/src/data/mockData";
import SectionHeader from "../common/SectionHeader";
import Container from "../common/Container";
import StatusBadge from "../common/StatusBadge";
import { Star, Phone, MessageSquare, MapPin, Briefcase } from "lucide-react";
import { Link } from "react-router-dom";

export default function FeaturedProviders() {
  return (
    <section className="py-20 bg-slate-50/50">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <SectionHeader 
            title="ফিচার্ড সার্ভিস প্রোভাইডার" 
            subtitle="চুয়াডাঙ্গার যাচাইকৃত ও জনপ্রিয় সার্ভিস প্রোভাইডারদের দেখুন।"
            className="mb-0"
          />
          <Link 
            to="/workers" 
            className="px-6 py-2.5 rounded-full border-2 border-slate-200 text-slate-700 font-bold hover:bg-slate-100 transition-all text-sm"
          >
            সব কর্মী দেখুন
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProviders.map((provider) => (
            <div 
              key={provider.id}
              className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-teal-900/5 transition-all group"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="relative">
                  <img 
                    src={provider.image} 
                    alt={provider.name}
                    className="w-20 h-20 rounded-2xl object-cover ring-4 ring-white shadow-md"
                    referrerPolicy="no-referrer"
                  />
                  {/* Update availability check */}
                  {provider.availability === 'available' && (
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-teal-500 text-white rounded-xl flex items-center justify-center border-4 border-white shadow-lg">
                      <Phone className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
                <div className="flex flex-col gap-2 items-end">
                  {provider.isFeatured && <StatusBadge status="featured" />}
                  {provider.isVerified && <StatusBadge status="verified" />}
                </div>
              </div>

              <div className="mb-6">
                <div className="flex items-center gap-2 text-amber-500 mb-1">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="text-sm font-bold text-slate-900">{provider.rating} ({provider.reviewCount} রিভিউ)</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-1 group-hover:text-teal-700 transition-colors">
                  {provider.name}
                </h3>
                <p className="text-teal-600 font-bold text-sm mb-3">{provider.category}</p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-slate-500 text-sm font-medium">
                    <MapPin className="w-4 h-4" />
                    {provider.location}
                  </div>
                  <div className="flex items-center gap-2 text-slate-500 text-sm font-medium">
                    <Briefcase className="w-4 h-4" />
                    {provider.experienceLabel} এর অভিজ্ঞতা
                  </div>
                </div>
              </div>

              <p className="text-slate-600 text-sm mb-8 line-clamp-2 leading-relaxed">
                {provider.description}
              </p>

              <div className="flex items-center gap-3">
                <button className="flex-1 py-3 bg-teal-600 text-white rounded-xl font-bold text-sm shadow-lg shadow-teal-600/20 hover:bg-teal-700 transition-all">
                  কল করুন
                </button>
                <button className="p-3 bg-slate-50 text-slate-700 rounded-xl font-bold hover:bg-slate-100 transition-all border border-slate-100">
                  <MessageSquare className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
