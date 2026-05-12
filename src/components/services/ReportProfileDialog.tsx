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
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/src/components/ui/select";
import { AlertCircle, CheckCircle2 } from "lucide-react";

export default function ReportProfileDialog() {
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

  const reportReasons = [
    { value: "wrong-info", label: "ভুল তথ্য" },
    { value: "fake-profile", label: "ভুয়া প্রোফাইল" },
    { value: "misconduct", label: "অসদাচরণ" },
    { value: "overpricing", label: "অতিরিক্ত টাকা দাবি" },
    { value: "no-service", label: "সার্ভিস দেয়নি" },
    { value: "other", label: "অন্যান্য" },
  ];

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="text-rose-600 border-rose-100 hover:bg-rose-50 rounded-2xl font-bold h-12 w-full mt-4">
          <AlertCircle className="w-4 h-4 mr-2" />
          প্রোফাইল রিপোর্ট করুন
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[450px] rounded-[2.5rem] p-8 border-rose-50">
        {!isSubmitted ? (
          <form onSubmit={handleSubmit}>
            <DialogHeader className="mb-6">
              <DialogTitle className="text-2xl font-extrabold text-slate-900">রিপোর্ট করুন</DialogTitle>
              <DialogDescription className="text-slate-500 font-medium">
                ভুল তথ্য বা অসংগতি থাকলে আমাদের জানান।
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-6">
              <div className="space-y-3">
                <Label htmlFor="reason" className="text-sm font-bold text-slate-700">রিপোর্টের কারণ</Label>
                <Select required>
                  <SelectTrigger id="reason" className="h-12 bg-slate-50 rounded-xl">
                    <SelectValue placeholder="কারণ নির্বাচন করুন" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    {reportReasons.map((reason) => (
                      <SelectItem key={reason.value} value={reason.value}>
                        {reason.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3">
                <Label htmlFor="phone" className="text-sm font-bold text-slate-700">আপনার ফোন নম্বর (ঐচ্ছিক)</Label>
                <Input id="phone" placeholder="০১৭XXXXXXXX" className="h-12 bg-slate-50 rounded-xl" />
              </div>

              <div className="space-y-3">
                <Label htmlFor="detail" className="text-sm font-bold text-slate-700">বিস্তারিত লিখুন</Label>
                <Textarea id="detail" placeholder="অসংগতি সম্পর্কে বিস্তারিত বলুন..." className="min-h-[100px] bg-slate-50 rounded-xl p-4" required />
              </div>
            </div>

            <DialogFooter className="mt-8">
              <Button type="submit" className="w-full h-12 rounded-xl bg-rose-600 hover:bg-rose-700 font-bold">
                রিপোর্ট জমা দিন
              </Button>
            </DialogFooter>
          </form>
        ) : (
          <div className="py-12 flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-rose-50 rounded-full flex items-center justify-center mb-6">
              <CheckCircle2 className="w-10 h-10 text-rose-600" />
            </div>
            <h3 className="text-2xl font-extrabold text-slate-900 mb-2">রিপোর্ট জমা হয়েছে</h3>
            <p className="text-slate-500 font-medium">
              আমরা আপনার রিপোর্টটি পর্যালোচনা করব। ধন্যবাদ।
            </p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
