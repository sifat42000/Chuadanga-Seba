import { Star, MapPin, Briefcase, ShieldCheck, Phone, MessageCircle, ArrowRight, UserCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";

interface ServiceProviderCardProps {
  provider: any;
}

export default function ServiceProviderCard({ provider }: ServiceProviderCardProps) {
  return (
    <div className={`bg-white rounded-[2rem] p-6 border-2 transition-all hover:shadow-xl hover:shadow-slate-200/50 group ${
      provider.isFeatured ? 'border-teal-100 shadow-lg shadow-teal-500/5' : 'border-slate-50'
    }`}>
      <div className="flex flex-col h-full">
        {/* Header: Avatar, Info, Badges */}
        <div className="flex gap-4 mb-6">
          <div className="relative shrink-0">
            <img 
              src={provider.image} 
              alt={provider.name} 
              className="w-20 h-20 rounded-2xl object-cover shadow-sm"
              referrerPolicy="no-referrer"
            />
            {provider.availability === 'available' && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-teal-500 border-2 border-white rounded-full animate-pulse" />
            )}
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-1">
              <div>
                <h3 className="text-xl font-extrabold text-slate-900 group-hover:text-teal-600 transition-colors truncate">
                  {provider.name}
                </h3>
              </div>
              {provider.isFeatured && (
                <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100 border-none px-2 py-0.5 rounded-lg text-[10px] font-extrabold uppercase shrink-0">
                  ফিচার্ড
                </Badge>
              )}
            </div>
            
            <div className="flex items-center gap-2 mb-2">
              <span className="text-sm font-bold text-teal-600 bg-teal-50 px-2.5 py-0.5 rounded-lg">
                {provider.category}
              </span>
              {provider.isVerified && (
                <div className="flex items-center gap-1 text-blue-600 p-0.5" title="ভেরিফায়েড প্রোফাইল">
                  <ShieldCheck className="w-5 h-5 fill-blue-50" />
                </div>
              )}
              {provider.isPhoneVerified && (
                <div className="flex items-center gap-1 text-teal-500 p-0.5" title="ফোন যাচাই করা">
                  <UserCheck className="w-5 h-5" />
                </div>
              )}
            </div>

            <div className="flex items-center gap-4 text-xs font-bold text-slate-400">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                <span className="text-slate-700">{provider.rating}</span>
                <span className="font-medium">({provider.reviewCount})</span>
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                <span className="truncate">{provider.location}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Short Description */}
        <p className="text-sm text-slate-600 font-medium leading-relaxed mb-6 line-clamp-2">
          {provider.description}
        </p>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3 mb-8">
          <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
            <div className="flex items-center gap-2 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider mb-1">
              <Briefcase className="w-3 h-3" />
              অভিজ্ঞতা
            </div>
            <p className="text-sm font-bold text-slate-900">{provider.experienceLabel}</p>
          </div>
          <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
            <div className="flex items-center gap-2 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider mb-1">
              <span className="w-3 h-3 flex items-center justify-center font-bold">৳</span>
              খরচ শুরু
            </div>
            <p className="text-sm font-bold text-slate-900">{provider.startingPrice} টাকা</p>
          </div>
        </div>

        {/* Footer: Availability & CTA */}
        <div className="mt-auto pt-6 border-t border-slate-50 flex items-center justify-between gap-4">
          <div className="hidden sm:block">
            <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider mb-1">অবস্থা</p>
            <div className="flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full ${
                provider.availability === 'available' ? 'bg-teal-500' : 
                provider.availability === 'today' ? 'bg-amber-400' : 'bg-slate-300'
              }`} />
              <span className="text-xs font-bold text-slate-700">{provider.availabilityLabel}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-1 sm:flex-none">
            <Button 
              variant="outline" 
              asChild
              className="flex-1 sm:flex-none h-11 rounded-xl font-bold border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-teal-600"
            >
              <Link to={`/service-provider/${provider.id}`}>
                প্রোফাইল 
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
            <div className="flex gap-2">
              <a 
                href={`tel:${provider.phone}`}
                className="w-11 h-11 flex items-center justify-center bg-teal-600 text-white rounded-xl hover:bg-teal-700 transition-all shadow-md shadow-teal-600/20 active:scale-90"
                title="কল করুন"
              >
                <Phone className="w-5 h-5" />
              </a>
              <a 
                href={`https://wa.me/${provider.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="w-11 h-11 flex items-center justify-center bg-green-500 text-white rounded-xl hover:bg-green-600 transition-all shadow-md shadow-green-500/20 active:scale-90"
                title="হোয়াটসঅ্যাপ"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {provider.isVerified && (
          <div className="mt-4 pt-3 text-[10px] font-bold text-slate-400 flex items-center gap-1.5 justify-center bg-slate-50/50 rounded-lg">
             <ShieldCheck className="w-3.5 h-3.5 text-blue-500" />
             পরিচয় যাচাই করে কাজ দিন
          </div>
        )}
      </div>
    </div>
  );
}
