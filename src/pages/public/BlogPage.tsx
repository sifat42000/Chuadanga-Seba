import React from "react";
import Container from "@/src/components/common/Container";
import { Calendar, User, ArrowRight, BookOpen } from "lucide-react";
import { Badge } from "@/src/components/ui/badge";

export default function BlogPage() {
  const blogs = [
    {
      id: 1,
      title: "একজন ভালো সার্ভিস প্রোভাইডার হিসেবে নিজেকে গড়ে তুলবেন যেভাবে",
      excerpt: "বর্তমানে চুয়াডাঙ্গায় দক্ষ সার্ভিস প্রোভাইডারদের চাহিদা ব্যাপক। আপনার ব্যবসাকে সফল করতে কিছু টিপস...",
      author: "অ্যাডমিন",
      date: "২০ মে, ২০২৪",
      category: "পরামর্শ",
      image: "https://images.unsplash.com/photo-1581092921461-eab62e92c731?q=80&w=2070&auto=format&fit=crop"
    },
    {
      id: 2,
      title: "নিয়োগদাতারা ইন্টারভিউ নেওয়ার সময় যে বিষয়গুলো লক্ষ্য করেন",
      excerpt: "চুয়াডাঙ্গা লোকাল জবস-এ নিয়োগ পেতে ইন্টারভিউ প্রস্তুতি অনেক জরুরি। জেনে নিন কি কি খেয়াল করবেন...",
      author: "ক্যারিয়ার স্পেশালিস্ট",
      date: "১৫ মে, ২০২৪",
      category: "ক্যারিয়ার",
      image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=1974&auto=format&fit=crop"
    },
    {
      id: 3,
      title: "চুয়াডাঙ্গায় ফ্রি লান্সিং ও আউটসোর্সিংয়ের ভবিষ্যৎ সম্ভাবনা",
      excerpt: "ডিজিটাল চুয়াডাঙ্গা বিনির্মাণে তথ্যপ্রযুক্তির ভূমিকা এবং আমাদের যুব সমাজের জন্য নতুন সুযোগ...",
      author: "টেক টিম",
      date: "১০ মে, ২০২৪",
      category: "টেকনোলজি",
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop"
    },
    {
      id: 4,
      title: "সার্ভিস নেওয়ার আগে যে ৫টি বিষয় যাচাই করা জরুরি",
      excerpt: "প্রতারণা এড়াতে এবং মানসম্মত সেবা নিশ্চিত করতে আমাদের কিছু নিরাপত্তা গাইডলাইন অনুসরণ করুন...",
      author: "সেফটি টিম",
      date: "০৫ মে, ২০২৪",
      category: "নিরাপত্তা",
      image: "https://images.unsplash.com/photo-1454165833267-034f9694101d?q=80&w=2070&auto=format&fit=crop"
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen pt-12 pb-24">
      <Container>
        <div className="space-y-12">
          {/* Header */}
          <div className="text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-50 text-teal-700 rounded-full text-xs font-black uppercase tracking-widest">
              <BookOpen className="w-4 h-4" />
              পরামর্শ ও গাইড
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
              আমাদের ব্লগ
            </h1>
            <p className="text-lg text-slate-600 font-medium max-w-2xl mx-auto leading-relaxed">
              আপনার কাজের দক্ষতা বৃদ্ধি এবং সঠিক কর্মী খুঁজে পাওয়ার জন্য প্রয়োজনীয় পরামর্শ ও সংবাদ জানুন।
            </p>
          </div>

          {/* Blog Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-10">
            {blogs.map((blog) => (
              <div 
                key={blog.id} 
                className="group bg-white rounded-[3rem] border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-teal-100/50 transition-all duration-500"
              >
                <div className="relative h-[280px] overflow-hidden">
                  <img 
                    src={blog.image} 
                    alt={blog.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-6 left-6">
                    <Badge className="bg-white/90 backdrop-blur-md text-teal-700 hover:bg-white text-xs font-black px-4 py-1.5 rounded-full border-none">
                      {blog.category}
                    </Badge>
                  </div>
                </div>
                <div className="p-10 space-y-6">
                  <div className="flex items-center gap-6 text-xs font-bold text-slate-400">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      {blog.date}
                    </div>
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      {blog.author}
                    </div>
                  </div>
                  <h2 className="text-2xl font-black text-slate-900 leading-tight group-hover:text-teal-600 transition-colors">
                    {blog.title}
                  </h2>
                  <p className="text-slate-500 font-medium leading-relaxed">
                    {blog.excerpt}
                  </p>
                  <div className="pt-4 border-t border-slate-50">
                    <button className="flex items-center gap-2 text-teal-600 font-black text-sm group-hover:gap-4 transition-all">
                      বিস্তারিত পড়ুন
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Newsletter (Optional visual fill) */}
          <div className="bg-teal-600 rounded-[3rem] p-10 md:p-16 text-center text-white space-y-8 mt-12 shadow-2xl shadow-teal-200">
            <h2 className="text-3xl font-black">আমাদের নিয়মিত আপডেট পেতে চান?</h2>
            <p className="text-teal-50 font-medium max-w-xl mx-auto">
              নতুন ব্লগ পোস্ট এবং প্লাটফর্মের আপডেট সম্পর্কে সবার আগে জানতে আপনার ইমেইল দিয়ে সাবস্ক্রাইব করুন।
            </p>
            <div className="max-w-md mx-auto flex flex-col md:flex-row gap-4">
              <input 
                type="email" 
                placeholder="আপনার ইমেইল" 
                className="flex-1 h-14 rounded-2xl bg-white/10 border border-white/20 px-6 font-medium placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button className="h-14 px-8 rounded-2xl bg-white text-teal-700 font-black hover:bg-teal-50 transition-colors">
                যোগ দিন
              </button>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
