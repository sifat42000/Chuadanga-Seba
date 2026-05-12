import { Star, ThumbsUp, MessageSquare, Calendar } from "lucide-react";
import { Avatar, AvatarFallback } from "@/src/components/ui/avatar";
import { Button } from "@/src/components/ui/button";
import ReviewDialog from "./ReviewDialog";

interface ServiceProfileReviewsProps {
  provider: any;
}

export default function ServiceProfileReviews({ provider }: ServiceProfileReviewsProps) {
  const reviews = provider.reviews || [];

  return (
    <div className="bg-white rounded-[2.5rem] p-8 md:p-10 border border-slate-100 shadow-sm mb-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 mb-2 border-l-4 border-teal-500 pl-4">
            রেটিং ও রিভিউ
          </h2>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <Star className="w-6 h-6 text-amber-400 fill-amber-400" />
              <span className="text-3xl font-extrabold text-slate-900">{provider.rating}</span>
            </div>
            <p className="text-slate-400 font-bold">({reviews.length}টি রিভিউ)</p>
          </div>
        </div>
        
        <ReviewDialog />
      </div>

      {reviews.length > 0 ? (
        <div className="space-y-8">
          {reviews.map((review: any) => (
            <div key={review.id} className="pb-8 border-b border-slate-50 last:border-none last:pb-0">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-4">
                  <Avatar className="w-12 h-12 rounded-2xl bg-teal-50">
                    <AvatarFallback className="text-teal-600 font-bold">
                      {review.reviewerName.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-extrabold text-slate-900">{review.reviewerName}</h4>
                    <div className="flex items-center gap-3 text-xs font-bold text-slate-400">
                      <span className="text-teal-600 bg-teal-50 px-2 py-0.5 rounded-lg">
                        {review.serviceType}
                      </span>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {review.date}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1 bg-amber-50 px-3 py-1.5 rounded-xl border border-amber-100">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span className="text-sm font-extrabold text-amber-800">{review.rating}</span>
                </div>
              </div>
              <p className="text-slate-600 font-medium leading-relaxed">
                {review.comment}
              </p>
              <div className="mt-4 flex items-center gap-6">
                 <button className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-teal-600 transition-colors">
                   <ThumbsUp className="w-4 h-4" />
                   উপকারী মনে হয়েছে
                 </button>
                 <button className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-teal-600 transition-colors">
                   <MessageSquare className="w-4 h-4" />
                   উত্তর দিন
                 </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="py-12 text-center flex flex-col items-center">
          <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6">
            <MessageSquare className="w-10 h-10 text-slate-200" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">এখনো কোনো রিভিউ নেই</h3>
          <p className="text-slate-500 font-medium max-w-md mx-auto mb-8">
            এই প্রোফাইলের জন্য এখনো কোনো রিভিউ যোগ করা হয়নি। আপনি কাজ নিয়ে থাকলে প্রথম রিভিউটি দিন।
          </p>
          <ReviewDialog />
        </div>
      )}
    </div>
  );
}
