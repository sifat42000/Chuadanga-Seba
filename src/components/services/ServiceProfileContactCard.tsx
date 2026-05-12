import { Phone, MessageCircle, MapPin, Clock, Calendar, CheckCircle2, Share2, AlertCircle } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Separator } from "@/src/components/ui/separator";

interface ServiceProfileContactCardProps {
  provider: any;
}

export default function ServiceProfileContactCard({ provider }: ServiceProfileContactCardProps) {
  return (
    <Card className="rounded-[2.5rem] border-slate-100 shadow-xl shadow-slate-200/50 sticky top-24">
      <CardHeader className="pb-4">
        <CardTitle className="text-xl font-extrabold text-slate-900 border-l-4 border-teal-500 pl-4">
          যোগাযোগ করুন
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center shrink-0">
              <Phone className="w-5 h-5 text-teal-600" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">ফোন</p>
              <p className="text-base font-bold text-slate-900">{provider.phone}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center shrink-0">
              <MessageCircle className="w-5 h-5 text-green-500" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">হোয়াটসঅ্যাপ</p>
              <p className="text-base font-bold text-slate-900">{provider.whatsapp}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5 text-blue-500" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">এলাকা</p>
              <p className="text-base font-bold text-slate-900 line-clamp-1">{provider.location}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5 text-amber-500" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">সাড়া দেওয়ার সময়</p>
              <p className="text-base font-bold text-slate-900">{provider.responseTime || "৩০ মিনিট"}</p>
            </div>
          </div>
        </div>

        <Separator className="bg-slate-50" />

        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between py-1">
            <span className="text-sm font-bold text-slate-500">মূল্য শুরু</span>
            <span className="text-lg font-extrabold text-teal-600">৳{provider.startingPrice}</span>
          </div>
          <div className="flex items-center justify-between py-1">
            <span className="text-sm font-bold text-slate-500">উপলব্ধতা</span>
            <span className="text-sm font-bold text-slate-900">{provider.availabilityLabel}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 pt-2">
          <Button asChild className="h-14 bg-teal-600 hover:bg-teal-700 text-white rounded-2xl font-bold text-lg shadow-lg shadow-teal-600/20 w-full cursor-pointer">
            <a href={`tel:${provider.phone}`} className="flex items-center justify-center gap-3">
              <Phone className="w-5 h-5 fill-current" />
              কল করুন
            </a>
          </Button>
          <Button asChild variant="outline" className="h-14 border-green-200 text-green-700 hover:bg-green-50 rounded-2xl font-bold text-lg w-full cursor-pointer">
            <a href={`https://wa.me/${provider.whatsapp}`} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-3">
              <MessageCircle className="w-5 h-5 fill-current" />
              হোয়াটসঅ্যাপ
            </a>
          </Button>
          <Button variant="ghost" className="h-12 text-slate-500 rounded-xl font-bold gap-2">
            <Share2 className="w-4 h-4" />
            প্রোফাইল শেয়ার করুন
          </Button>
        </div>

        <div className="bg-amber-50 p-4 rounded-2xl border border-amber-100 flex gap-3">
          <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <p className="text-[10px] text-amber-800 font-bold leading-relaxed uppercase tracking-tight">
            সতর্কতা: যোগাযোগের আগে পরিচয় ও কাজের খরচ নিজ দায়িত্বে যাচাই করুন।
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
