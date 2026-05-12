import Container from "../common/Container";
import SectionHeader from "../common/SectionHeader";
import { Edit3, MapPin, Search, PhoneCall } from "lucide-react";

const steps = [
  {
    title: "প্রয়োজন লিখুন",
    description: "আপনার দরকারি সার্ভিস, কাজ বা কর্মীর তথ্য লিখুন।",
    icon: Edit3,
    color: "bg-amber-50 text-amber-600 border-amber-100"
  },
  {
    title: "লোকেশন নির্বাচন করুন",
    description: "চুয়াডাঙ্গার কোন এলাকায় সার্ভিস দরকার তা নির্বাচন করুন।",
    icon: MapPin,
    color: "bg-blue-50 text-blue-600 border-blue-100"
  },
  {
    title: "প্রোফাইল যাচাই করুন",
    description: "রেটিং, অভিজ্ঞতা ও ভেরিফায়েড ব্যাজ দেখে সিদ্ধান্ত নিন।",
    icon: Search,
    color: "bg-emerald-50 text-emerald-600 border-emerald-100"
  },
  {
    title: "যোগাযোগ করুন",
    description: "কল বা হোয়াটসঅ্যাপের মাধ্যমে সরাসরি যোগাযোগ করুন।",
    icon: PhoneCall,
    color: "bg-rose-50 text-rose-600 border-rose-100"
  }
];

export default function HowItWorks() {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-slate-50 border-y border-slate-100">
      <Container>
        <SectionHeader 
          title="কীভাবে কাজ করে" 
          subtitle="খুব সহজ কয়েকটি ধাপে আপনার প্রয়োজনীয় মানুষ বা কাজ খুঁজে নিন।"
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative mt-16">
          {/* Connecting line for desktop */}
          <div className="hidden lg:block absolute top-[60px] left-[10%] right-[10%] h-0.5 bg-dashed bg-slate-200 z-0" style={{ backgroundImage: 'radial-gradient(circle, #e2e8f0 1px, transparent 1px)', backgroundSize: '12px 1px' }} />
          
          {steps.map((step, index) => (
            <div key={index} className="relative z-10 text-center flex flex-col items-center group">
              <div className={`w-28 h-28 rounded-[2.5rem] ${step.color} border flex items-center justify-center mb-8 shadow-xl shadow-slate-200/50 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                <step.icon className="w-10 h-10" />
                <div className="absolute -top-3 -right-3 w-10 h-10 bg-slate-900 text-white rounded-2xl flex items-center justify-center text-sm font-bold border-4 border-white shadow-lg">
                  {index + 1}
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
              <p className="text-slate-500 text-sm font-medium leading-relaxed max-w-[200px]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
