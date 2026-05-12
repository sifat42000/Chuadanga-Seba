import ServiceProviderCard from "./ServiceProviderCard";
import { Button } from "@/src/components/ui/button";
import { SearchX } from "lucide-react";

interface ServiceProviderGridProps {
  providers: any[];
  onReset: () => void;
}

export default function ServiceProviderGrid({ providers, onReset }: ServiceProviderGridProps) {
  if (providers.length === 0) {
    return (
      <div className="bg-white rounded-[3rem] p-12 md:p-24 border-2 border-slate-50 text-center flex flex-col items-center">
        <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-8">
          <SearchX className="w-12 h-12 text-slate-300" />
        </div>
        <h3 className="text-2xl font-extrabold text-slate-900 mb-4">কোনো সার্ভিস প্রোভাইডার পাওয়া যায়নি</h3>
        <p className="text-slate-500 font-medium max-w-md mx-auto mb-10 leading-relaxed">
          আপনার অনুসন্ধান বা ফিল্টারের সাথে মিল পাওয়া যায়নি। অন্য ক্যাটাগরি বা এলাকা দিয়ে আবার চেষ্টা করুন।
        </p>
        <Button 
          onClick={onReset}
          className="h-14 px-10 bg-teal-600 hover:bg-teal-700 text-white rounded-2xl font-bold transition-all shadow-xl shadow-teal-600/20"
        >
          ফিল্টার মুছে ফেলুন
        </Button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-6">
      {providers.map((provider) => (
        <div key={provider.id}>
          <ServiceProviderCard provider={provider} />
        </div>
      ))}
    </div>
  );
}
