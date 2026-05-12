import * as React from "react";
import { useState } from "react";
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogFooter
} from "@/src/components/ui/dialog";
import { Button } from "@/src/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/src/components/ui/radio-group";
import { Label } from "@/src/components/ui/label";
import { Textarea } from "@/src/components/ui/textarea";
import { AlertCircle, CheckCircle2, Flag } from "lucide-react";
import { useToast } from "@/src/hooks/use-toast";

export default function ReportJobDialog() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [reason, setReason] = useState("");
  const [details, setDetails] = useState("");
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reason) {
      toast({
        title: "কারণ নির্বাচন করুন",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSubmitting(false);
    setIsSuccess(true);
    
    toast({
      title: "রিপোর্ট জমা হয়েছে",
      description: "আপনার তথ্যের জন্য ধন্যবাদ। আমরা বিষয়টি গুরুত্ব সহকারে দেখবো।",
    });
  };

  const reasons = [
    { label: "ভুয়া চাকরি", value: "fake" },
    { label: "ভুল তথ্য", value: "incorrect" },
    { label: "অগ্রিম টাকা চাওয়া", value: "money" },
    { label: "অসদাচরণ", value: "harassment" },
    { label: "স্প্যাম", value: "spam" },
    { label: "অন্যান্য", value: "other" },
  ];

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" className="text-slate-400 hover:text-rose-500 hover:bg-rose-50 w-full justify-start mt-4 font-bold h-12 rounded-xl">
          <Flag className="w-4 h-4 mr-2" />
          এই পোস্টটি রিপোর্ট করুন
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[450px]">
        {isSuccess ? (
          <div className="py-8 text-center">
            <CheckCircle2 className="w-16 h-16 text-teal-600 mx-auto mb-4" />
            <DialogTitle className="text-2xl font-bold mb-2">রিপোর্ট জমা হয়েছে</DialogTitle>
            <DialogDescription className="text-slate-600">
              আপনার তথ্যের জন্য ধন্যবাদ। আমরা বিষয়টি গুরুত্ব সহকারে দেখবো এবং প্রয়োজনীয় ব্যবস্থা নিবো।
            </DialogDescription>
            <Button onClick={() => setIsOpen(false)} className="mt-8 bg-teal-600 px-8">বন্ধ করুন</Button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-rose-500" />
                বিজ্ঞপ্তিটি রিপোর্ট করুন
              </DialogTitle>
              <DialogDescription>
                কেন আপনি এই পোস্টটি রিপোর্ট করতে চাচ্ছেন? সঠিক তথ্য দিয়ে সাহায্য করুন।
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-6 pt-4">
              <RadioGroup value={reason} onValueChange={setReason} className="grid grid-cols-1 gap-3">
                {reasons.map((r) => (
                  <div key={r.value} className="flex items-center space-x-3 p-3 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors">
                    <RadioGroupItem value={r.value} id={`reason-${r.value}`} />
                    <Label htmlFor={`reason-${r.value}`} className="flex-1 text-sm font-medium text-slate-700 cursor-pointer">{r.label}</Label>
                  </div>
                ))}
              </RadioGroup>

              <div className="space-y-2">
                <Label htmlFor="details" className="text-sm font-bold">বিস্তারিত (যদি থাকে)</Label>
                <Textarea 
                  id="details" 
                  placeholder="আপনার অভিযোগের বিস্তারিত লিখুন" 
                  className="min-h-[100px] rounded-xl border-slate-200"
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                />
              </div>

              <DialogFooter>
                <Button type="button" variant="ghost" onClick={() => setIsOpen(false)} className="rounded-xl font-bold">বাতিল</Button>
                <Button type="submit" disabled={isSubmitting} className="bg-rose-500 hover:bg-rose-600 text-white rounded-xl font-bold px-6">
                  {isSubmitting ? "জমা হচ্ছে..." : "রিপোর্ট জমা দিন"}
                </Button>
              </DialogFooter>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
