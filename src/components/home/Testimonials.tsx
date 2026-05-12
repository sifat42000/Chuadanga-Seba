import Container from "../common/Container";
import SectionHeader from "../common/SectionHeader";
import { testimonials } from "@/src/data/mockData";
import { Quote, Star } from "lucide-react";

export default function Testimonials() {
  return (
    <section className="py-24 bg-white">
      <Container>
        <SectionHeader 
          title="ব্যবহারকারীদের মতামত" 
          subtitle="চুয়াডাঙ্গার মানুষের প্রয়োজনের কথা মাথায় রেখে তৈরি একটি লোকাল প্ল্যাটফর্ম।"
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {testimonials.map((item) => (
            <div 
              key={item.id}
              className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 relative group hover:bg-teal-600 transition-all duration-500"
            >
              <Quote className="absolute top-8 right-8 w-12 h-12 text-slate-200 group-hover:text-teal-500 transition-colors" />
              
              <div className="flex gap-1 text-amber-400 mb-6 group-hover:text-amber-300 transition-colors">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>

              <p className="text-slate-600 text-lg font-medium leading-relaxed mb-8 group-hover:text-white transition-colors italic">
                "{item.text}"
              </p>

              <div className="flex items-center gap-4">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-12 h-12 rounded-full border-2 border-white group-hover:border-teal-400 transition-all"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-slate-900 group-hover:text-white transition-colors">{item.name}</h4>
                  <p className="text-sm text-slate-500 font-bold group-hover:text-teal-100 transition-colors">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
