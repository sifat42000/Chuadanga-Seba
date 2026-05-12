import React from "react";
import Container from "@/src/components/common/Container";
import { Scale, CheckSquare, AlertTriangle, HelpCircle } from "lucide-react";

export default function TermsPage() {
  const rules = [
    {
      icon: <CheckSquare className="w-6 h-6 text-teal-600" />,
      title: "নিবন্ধন ও একাউন্ট",
      content: "প্ল্যাটফর্মটি ব্যবহারের জন্য অবশ্যই সঠিক তথ্য দিয়ে একাউন্ট তৈরি করতে হবে। একজন ব্যবহারকারী একের অধিক একাউন্ট ব্যবহার করতে পারবেন না। মিথ্যা তথ্য প্রদান করলে একাউন্ট বন্ধ করে দেওয়া হবে।"
    },
    {
      icon: <Scale className="w-6 h-6 text-teal-600" />,
      title: "লেনদেন ও দায়িত্ব",
      content: "সার্ভিস প্রোভাইডার বা নিয়োগদাতার সাথে সরাসরি কথা বলে কাজের মান ও মজুরি ঠিক করা ব্যবহারকারীর নিজের দায়িত্ব। কোনো প্রকার আর্থিক প্রতারণার জন্য চুয়াডাঙ্গা লোকাল জবস কর্তৃপক্ষ দায়ী থাকবে না।"
    },
    {
      icon: <AlertTriangle className="w-6 h-6 text-teal-600" />,
      title: "নিষিদ্ধ কর্মকাণ্ড",
      content: "অশোভন আচরণ, বিজ্ঞাপনে মিথ্যা তথ্য প্রদান, বা কোনো বেআইনি কাজের প্রস্তাব দেওয়া কঠোরভাবে নিষিদ্ধ। আইন ভঙ্গকারী ব্যবহারকারীর তথ্য প্রয়োজনে আইনি সহায়তার জন্য প্রদান করা হবে।"
    },
    {
      icon: <HelpCircle className="w-6 h-6 text-teal-600" />,
      title: "পরিবর্তন ও পরিমার্জন",
      content: "কর্তৃপক্ষ যেকোনো সময় কোনো পূর্ব ঘোষণা ছাড়াই প্ল্যাটফর্মের নীতিমালা বা সার্ভিস পরিবর্তনের ক্ষমতা রাখে।"
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen pt-12 pb-24">
      <Container>
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
              শর্তাবলি ও নিয়মাবলী
            </h1>
            <p className="text-lg text-slate-600 font-medium max-w-2xl mx-auto">
              আমাদের প্ল্যাটফর্মটি সবার জন্য নিরাপদ ও কার্যকরি রাখতে অনুগ্রহ করে নিচের শর্তাবলি মেনে চলুন।
            </p>
          </div>

          <div className="bg-white rounded-[3rem] border border-slate-200 overflow-hidden shadow-sm">
            <div className="p-8 md:p-12 space-y-12">
              <div className="prose prose-slate max-w-none mb-12">
                <p className="text-slate-600 font-bold leading-relaxed mb-6">
                  চুয়াডাঙ্গা লোকাল জবস-এ আপনাকে স্বাগতম। এই সাইটটি ব্যবহার করার অর্থ হলো আপনি নিচের শর্তাবলি মেনে নিয়েছেন।
                </p>
              </div>

              <div className="grid gap-10">
                {rules.map((rule, i) => (
                  <div key={i} className="flex gap-6 items-start p-6 rounded-[2rem] hover:bg-slate-50 transition-colors">
                    <div className="flex-shrink-0 w-14 h-14 bg-white border border-slate-100 rounded-2xl flex items-center justify-center shadow-sm">
                      {rule.icon}
                    </div>
                    <div className="space-y-3">
                      <h2 className="text-2xl font-black text-slate-900">{rule.title}</h2>
                      <p className="text-slate-600 font-medium leading-relaxed">
                        {rule.content}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12 p-8 bg-teal-50 rounded-[2rem] border border-teal-100">
                <p className="text-teal-900 font-bold text-center leading-relaxed">
                  "আমরা চাই চুয়াডাঙ্গার প্রতিটি মানুষের জন্য কাজের একটি সুন্দর পরিবেশ তৈরি করতে। 
                  একে অপরকে সহযোগিতা করুন এবং সততা বজায় রাখুন।"
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
