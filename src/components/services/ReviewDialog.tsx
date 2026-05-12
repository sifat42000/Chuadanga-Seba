import React, { useState } from "react";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogDescription,
  DialogFooter
} from "@/src/components/ui/dialog";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Textarea } from "@/src/components/ui/textarea";
import { Star, CheckCircle2 } from "lucide-react";

export default function ReviewDialog() {
  const [rating, setRating] = useState(5);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setIsOpen(false);
    }, 2000);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button className="bg-teal-600 hover:bg-teal-700 text-white rounded-2xl font-bold h-12 px-8 shadow-lg shadow-teal-500/20 shadow-lg shadow-teal-500/20 active:scale-95 transition-all">
          রিভিউ দিন
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] rounded-[2.5rem] p-8">
        {!isSubmitted ? (
          <form onSubmit={handleSubmit}>
            <DialogHeader className="mb-6">
              <DialogTitle className="text-2xl font-extrabold text-slate-900">রিভিউ লিখুন</DialogTitle>
              <DialogDescription className="text-slate-500 font-medium">
                আপনার অভিজ্ঞতা সম্পর্কে অন্যদের জানান।
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-6">
              <div className="space-y-3">
                <Label className="text-sm font-bold text-slate-700">রেটিং দিন</Label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="transition-transform hover:scale-110 active:scale-90"
                    >
                      <Star 
                        className={`w-10 h-10 ${
                          star <= rating 
                            ? "fill-amber-400 text-amber-400" 
                            : "text-slate-200"
                        }`} 
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <Label htmlFor="name" className="text-sm font-bold text-slate-700">আপনার নাম</Label>
                  <Input id="name" placeholder="আপনার নাম লিখুন" className="h-12 bg-slate-50 rounded-xl" required />
                </div>
                <div className="space-y-3">
                  <Label htmlFor="service" className="text-sm font-bold text-slate-700">কোন সার্ভিস নিয়েছেন?</Label>
                  <Input id="service" placeholder="যেমন: ফ্যান মেরামত" className="h-12 bg-slate-50 rounded-xl" required />
                </div>
              </div>

              <div className="space-y-3">
                <Label htmlFor="comment" className="text-sm font-bold text-slate-700">আপনার মতামত</Label>
                <Textarea id="comment" placeholder="আপনার অভিজ্ঞতা বিস্তারিত লিখুন..." className="min-h-[120px] bg-slate-50 rounded-xl p-4" required />
              </div>
            </div>

            <DialogFooter className="mt-8 gap-3 sm:gap-0">
              <Button type="submit" className="w-full sm:w-auto h-12 rounded-xl bg-teal-600 hover:bg-teal-700 font-bold px-10">
                রিভিউ জমা দিন
              </Button>
            </DialogFooter>
          </form>
        ) : (
          <div className="py-12 flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-teal-50 rounded-full flex items-center justify-center mb-6">
              <CheckCircle2 className="w-10 h-10 text-teal-600" />
            </div>
            <h3 className="text-2xl font-extrabold text-slate-900 mb-2">ধন্যবাদ!</h3>
            <p className="text-slate-500 font-medium">
              আপনার রিভিউ সফলভাবে জমা হয়েছে।
            </p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
