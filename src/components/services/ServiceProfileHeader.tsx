import { Star, MapPin, ShieldCheck, UserCheck, Phone, MessageCircle, Briefcase, Share2 } from "lucide-react";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/src/components/ui/avatar";

interface ServiceProfileHeaderProps {
  provider: any;
}

export default function ServiceProfileHeader({ provider }: ServiceProfileHeaderProps) {
  return (
    <div className="bg-white rounded-[2.5rem] p-6 md:p-10 border border-slate-100 shadow-sm mb-8">
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Left: Avatar & Badges */}
        <div className="relative shrink-0 mx-auto lg:mx-0">
          <Avatar className="w-32 h-32 md:w-40 md:h-40 rounded-[2.5rem] shadow-xl border-4 border-white">
            <AvatarImage src={provider.image} alt={provider.name} className="object-cover" />
            <AvatarFallback className="bg-teal-50 text-teal-600 text-4xl font-extrabold">
              {provider.name.charAt(0)}
            </AvatarFallback>
          </Avatar>
          {provider.availability === 'available' && (
            <div className="absolute -bottom-2 -right-2 bg-white p-1 rounded-2xl shadow-lg">
              <div className="bg-teal-500 text-white text-[10px] font-bold px-3 py-1 rounded-xl animate-pulse">
                এখনই আছে
              </div>
            </div>
          )}
        </div>

        {/* Middle: Main Info */}
        <div className="flex-1 text-center lg:text-left min-w-0">
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-3">
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              {provider.name}
            </h1>
            <div className="flex gap-2">
              {provider.isVerified && (
                <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 border-none px-3 py-1 rounded-full text-xs font-bold">
                  <ShieldCheck className="w-3.5 h-3.5 mr-1" />
                  ভেরিফায়েড
                </Badge>
              )}
              {provider.isFeatured && (
                <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100 border-none px-3 py-1 rounded-full text-xs font-bold">
                  ফিচার্ড
                </Badge>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-6">
            <span className="text-lg font-bold text-teal-600">
              {provider.category}
            </span>
            <div className="w-1.5 h-1.5 bg-slate-200 rounded-full hidden sm:block" />
            <div className="flex items-center gap-1.5 text-slate-600 font-bold">
              <MapPin className="w-4 h-4 text-slate-400" />
              {provider.location}
            </div>
            <div className="w-1.5 h-1.5 bg-slate-200 rounded-full hidden sm:block" />
            <div className="flex items-center gap-1.5">
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span className="font-extrabold text-slate-900">{provider.rating}</span>
              <span className="text-slate-400 font-bold">({provider.reviewCount}টি রিভিউ)</span>
            </div>
          </div>

          <p className="text-lg text-slate-600 font-medium leading-relaxed mb-8 max-w-2xl">
            {provider.description}
          </p>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold text-slate-600">
              <Briefcase className="w-4 h-4 text-slate-400" />
              {provider.experienceLabel} অভিজ্ঞতা
            </div>
            {provider.isPhoneVerified && (
              <div className="flex items-center gap-2 px-4 py-2 bg-teal-50 border border-teal-100 rounded-2xl text-sm font-bold text-teal-700">
                <UserCheck className="w-4 h-4" />
                ফোন যাচাই করা
              </div>
            )}
    {provider.isAdminApproved && (
              <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-100 rounded-2xl text-sm font-bold text-blue-700">
                <ShieldCheck className="w-4 h-4" />
                অ্যাডমিন অনুমোদিত
              </div>
            )}
          </div>
        </div>

        {/* Right: Actions (Desktop Only - Mobile used in sidebar fallback) */}
        <div className="hidden xl:flex flex-col gap-3 w-64 pt-2">
           <Button className="w-full h-14 bg-teal-600 hover:bg-teal-700 text-white rounded-2xl font-bold text-lg shadow-lg shadow-teal-500/20 gap-3">
             <Phone className="w-5 h-5 fill-current" />
             কল করুন
           </Button>
           <Button variant="outline" className="w-full h-14 border-green-200 text-green-700 hover:bg-green-50 rounded-2xl font-bold text-lg gap-3">
             <MessageCircle className="w-5 h-5 fill-current" />
             হোয়াটসঅ্যাপ
           </Button>
           <Button variant="ghost" className="w-full h-14 text-slate-500 hover:bg-slate-100 rounded-2xl font-bold gap-3 border border-transparent">
             <Share2 className="w-5 h-5" />
             শেয়ার করুন
           </Button>
        </div>
      </div>
    </div>
  );
}
