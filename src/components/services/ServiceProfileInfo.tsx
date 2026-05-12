import { User, Briefcase, MapPin, Calendar, Clock, DollarSign, Home, CheckCircle2 } from "lucide-react";

interface ServiceProfileInfoProps {
  provider: any;
}

export default function ServiceProfileInfo({ provider }: ServiceProfileInfoProps) {
  const infoItems = [
    { label: "পুরো নাম", value: provider.name, icon: User },
    { label: "কাজের ধরন", value: provider.category, icon: Briefcase },
    { label: "সার্ভিস এলাকা", value: provider.location, icon: MapPin },
    { label: "অভিজ্ঞতা", value: provider.experienceLabel, icon: Calendar },
    { label: "মূল্য সীমা", value: provider.priceRange, icon: DollarSign },
    { label: "সার্ভিস ধরন", value: provider.serviceTypeLabel, icon: Home },
    { label: "উপলব্ধতা", value: provider.availabilityLabel, icon: Clock },
    { label: "সম্পন্ন কাজ", value: `${provider.completedWorks || '৩৫০'}+ টি`, icon: CheckCircle2 },
    { label: "যুক্ত হয়েছেন", value: provider.memberSince || "২০২২", icon: Calendar },
    { label: "সর্বশেষ সক্রিয়", value: provider.lastActive || "এখনই", icon: Clock },
  ];

  return (
    <div className="bg-white rounded-[2.5rem] p-8 md:p-10 border border-slate-100 shadow-sm mb-8">
      <h2 className="text-2xl font-extrabold text-slate-900 mb-8 border-l-4 border-teal-500 pl-4">
        প্রোফাইল তথ্য
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {infoItems.map((item) => (
          <div key={item.label} className="flex gap-4 group">
            <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-teal-50 transition-colors">
              <item.icon className="w-6 h-6 text-slate-400 group-hover:text-teal-600 transition-colors" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">{item.label}</p>
              <p className="text-base font-extrabold text-slate-900">{item.value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
