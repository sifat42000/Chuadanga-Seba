import Container from "./Container";
import { ShieldCheck, MapPin, Star, Phone } from "lucide-react";

interface PageHeaderProps {
  title: string;
  description: string;
  breadcrumb?: string;
}

export default function PageHeader({ title, description, breadcrumb }: PageHeaderProps) {
  return (
    <section className="bg-slate-50 border-b border-slate-200 py-12 md:py-16">
      <Container>
        <div className="max-w-4xl">
          {breadcrumb && (
            <nav className="flex items-center gap-2 text-sm font-bold text-slate-400 mb-6">
              {breadcrumb}
            </nav>
          )}
          
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
            {title}
          </h1>
          <p className="text-lg text-slate-600 font-medium leading-relaxed mb-8">
            {description}
          </p>

          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-full text-xs font-bold text-slate-600 shadow-sm">
              <ShieldCheck className="w-4 h-4 text-teal-600" />
              ভেরিফায়েড প্রোফাইল
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-full text-xs font-bold text-slate-600 shadow-sm">
              <MapPin className="w-4 h-4 text-blue-600" />
              লোকাল সার্ভিস
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-full text-xs font-bold text-slate-600 shadow-sm">
              <Phone className="w-4 h-4 text-teal-600" />
              দ্রুত যোগাযোগ
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-full text-xs font-bold text-slate-600 shadow-sm">
              <Star className="w-4 h-4 text-amber-500" />
              রেটিং ও রিভিউ
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
