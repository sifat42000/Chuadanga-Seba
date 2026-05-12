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
import { Input } from "@/src/components/ui/input";
import { Textarea } from "@/src/components/ui/textarea";
import { Label } from "@/src/components/ui/label";
import { CheckCircle2, AlertCircle, Phone, User, MapPin, Briefcase, GraduationCap } from "lucide-react";
import { useToast } from "@/src/hooks/use-toast";

interface JobApplyDialogProps {
  job: any;
  trigger?: React.ReactNode;
}

export function JobApplyDialog({ job, trigger }: JobApplyDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    experience: "",
    education: "",
    message: "",
    expectedSalary: ""
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "আপনার নাম দেওয়া বাধ্যতামূলক";
    if (!formData.phone.trim()) {
      newErrors.phone = "ফোন নম্বর দেওয়া বাধ্যতামূলক";
    } else if (!/^(01)[3-9]{1}[0-9]{8}$/.test(formData.phone.trim())) {
      newErrors.phone = "সঠিক ফোন নম্বর লিখুন (১১ ডিজিট)";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSuccess(true);
    toast({
      title: "আবেদন জমা হয়েছে",
      description: "আপনার আবেদনটি সফলভাবে প্রতিষ্ঠানের কাছে পাঠানো হয়েছে।",
    });
  };

  const handleClose = () => {
    setIsOpen(false);
    // Reset state after closing
    setTimeout(() => {
      setIsSuccess(false);
      setFormData({
        name: "",
        phone: "",
        address: "",
        experience: "",
        education: "",
        message: "",
        expectedSalary: ""
      });
      setErrors({});
    }, 300);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {trigger || <Button>আবেদন করুন</Button>}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
        {isSuccess ? (
          <div className="py-10 text-center">
            <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-10 h-10 text-teal-600" />
            </div>
            <DialogTitle className="text-2xl font-bold mb-2">আবেদন সফল!</DialogTitle>
            <DialogDescription className="text-lg">
              আপনার তথ্য সফলভাবে জমা হয়েছে। নিয়োগদাতা প্রয়োজন হলে আপনার সাথে যোগাযোগ করবেন।
            </DialogDescription>
            <Button onClick={handleClose} className="mt-8 bg-teal-600 hover:bg-teal-700 w-full sm:w-auto px-8">
              বন্ধ করুন
            </Button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="text-xl font-bold">চাকরিতে আবেদন করুন</DialogTitle>
              <DialogDescription className="text-slate-500">
                <span className="font-medium text-slate-900">{job.title}</span> - {job.companyName}
                <br />
                আপনার তথ্য জমা দিন। নিয়োগদাতা আপনার সাথে যোগাযোগ করবে।
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4 py-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="flex items-center gap-2">
                    <User className="w-3.5 h-3.5" />
                    আপনার নাম <span className="text-rose-500">*</span>
                  </Label>
                  <Input 
                    id="name" 
                    placeholder="পূর্ণ নাম লিখুন" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className={errors.name ? "border-rose-400 focus-visible:ring-rose-400" : ""}
                  />
                  {errors.name && <p className="text-xs text-rose-500 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.name}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5" />
                    ফোন নম্বর <span className="text-rose-500">*</span>
                  </Label>
                  <Input 
                    id="phone" 
                    placeholder="আপনার ফোন নম্বর" 
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className={errors.phone ? "border-rose-400 focus-visible:ring-rose-400" : ""}
                  />
                  {errors.phone && <p className="text-xs text-rose-500 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.phone}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address" className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5" />
                  বর্তমান ঠিকানা
                </Label>
                <Input 
                  id="address" 
                  placeholder="যেমন: কোর্টপাড়া, চুয়াডাঙ্গা" 
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="education" className="flex items-center gap-2">
                    <GraduationCap className="w-3.5 h-3.5" />
                    শিক্ষাগত যোগ্যতা
                  </Label>
                  <Input 
                    id="education" 
                    placeholder="যেমন: এসএসসি / এইচএসসি" 
                    value={formData.education}
                    onChange={(e) => setFormData({...formData, education: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="expectedSalary" className="flex items-center gap-2">
                    <Briefcase className="w-3.5 h-3.5" />
                    প্রত্যাশিত বেতন
                  </Label>
                  <Input 
                    id="expectedSalary" 
                    placeholder="যেমন: ১০,০০০" 
                    value={formData.expectedSalary}
                    onChange={(e) => setFormData({...formData, expectedSalary: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="experience">অভিজ্ঞতা (যদি থাকে)</Label>
                <Textarea 
                  id="experience" 
                  placeholder="আপনার পূর্বের কাজের অভিজ্ঞতা সংক্ষেপে লিখুন" 
                  className="min-h-[80px]"
                  value={formData.experience}
                  onChange={(e) => setFormData({...formData, experience: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">অতিরিক্ত বার্তা</Label>
                <Textarea 
                  id="message" 
                  placeholder="কেন আপনি এই কাজের জন্য উপযুক্ত?" 
                  className="min-h-[80px]"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                />
              </div>

              <DialogFooter className="pt-4 gap-2 sm:gap-0">
                <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>
                  বাতিল করুন
                </Button>
                <Button type="submit" disabled={isSubmitting} className="bg-teal-600 hover:bg-teal-700">
                  {isSubmitting ? "জমাদান হচ্ছে..." : "আবেদন জমা দিন"}
                </Button>
              </DialogFooter>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
