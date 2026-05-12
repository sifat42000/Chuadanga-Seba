import Container from "../common/Container";
import SectionHeader from "../common/SectionHeader";
import { blogPosts } from "@/src/data/mockData";
import { Clock, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function BlogPreview() {
  return (
    <section className="py-24 bg-slate-50">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <SectionHeader 
            title="পরামর্শ ও গাইড" 
            subtitle="সার্ভিস নেওয়া, কাজ খোঁজা ও কর্মী নিয়োগের আগে প্রয়োজনীয় টিপস।"
            className="mb-0"
          />
          <Link 
            to="/blog" 
            className="text-teal-600 font-bold flex items-center gap-2 hover:gap-3 transition-all"
          >
            সব লেখা দেখুন <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <div 
              key={post.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all group"
            >
              <div className="h-56 overflow-hidden relative">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-teal-700 rounded-lg text-xs font-bold shadow-sm">
                    {post.category}
                  </span>
                </div>
              </div>
              
              <div className="p-8">
                <div className="flex items-center gap-2 text-slate-400 text-xs font-bold mb-4 uppercase tracking-wider">
                  <Clock className="w-4 h-4" />
                  {post.readTime} পড়া যাবে
                </div>
                
                <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-teal-700 transition-colors leading-snug">
                  {post.title}
                </h3>
                
                <p className="text-slate-500 text-sm font-medium mb-8 line-clamp-2 leading-relaxed">
                  {post.excerpt}
                </p>
                
                <Link 
                  to={`/blog/${post.id}`}
                  className="inline-flex items-center gap-2 text-slate-900 font-bold text-sm hover:text-teal-600 transition-colors"
                >
                  পুরোটা পড়ুন <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
