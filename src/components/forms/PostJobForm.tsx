import React, { useState } from "react";
import { 
  Briefcase, 
  Building2, 
  ClipboardList, 
  IndianRupee, 
  MapPin, 
  Clock, 
  Calendar,
  Send,
  AlertCircle,
  Phone,
  CheckCircle2
} from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Textarea } from "@/src/components/ui/textarea";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/src/components/ui/select";
import { Checkbox } from "@/src/components/ui/checkbox";
import { Label } from "@/src/components/ui/label";
import { locations } from "@/src/data/mockData";
import FormSectionCard from "./FormSectionCard";
import FormSuccessState from "./FormSuccessState";
import FormStepIndicator from "./FormStepIndicator";

export default function PostJobForm() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    jobType: "",
    companyName: "",
    businessType: "",
    location: "",
    address: "",
    description: "",
    responsibilities: "",
    requirements: "",
    skills: "",
    salaryRange: "",
    salaryType: "",
    workingHours: "",
    vacancy: "",
    experience: "",
    education: "",
    benefits: "",
    deadline: "",
    phone: "",
    contactPerson: "",
    isUrgent: false,
    isFeatured: false,
    confirmed: false
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const steps = ["চাকরি", "প্রতিষ্ঠান", "শর্ত", "যোগাযোগ"];
  const [activeStep, setActiveStep] = useState(0);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.title) newErrors.title = "পদের নাম দেওয়া বাধ্যতামূলক";
    if (!formData.category) newErrors.category = "কাজের ক্যাটাগরি নির্বাচন করুন";
    if (!formData.jobType) newErrors.jobType = "চাকরির ধরন নির্বাচন করুন";
    
    if (!formData.companyName) newErrors.companyName = "প্রতিষ্ঠানের নাম লিখুন";
    if (!formData.location) newErrors.location = "প্রতিষ্ঠানের এলাকা নির্বাচন করুন";
    
    if (!formData.description) newErrors.description = "কাজের বিবরণ লিখুন";
    else if (formData.description.length < 30) newErrors.description = "কাজের বিবরণ কমপক্ষে ৩০ অক্ষরে লিখুন";
    
    if (!formData.salaryRange) newErrors.salaryRange = "বেতন সীমা উল্লেখ করুন";
    if (!formData.deadline) newErrors.deadline = "আবেদনের শেষ তারিখ নির্বাচন করুন";
    
    if (!formData.phone) newErrors.phone = "সঠিক ফোন নম্বর লিখুন";
    else if (!/^01[3-9]\d{8}$/.test(formData.phone)) newErrors.phone = "সঠিক বাংলাদেশি ফোন নম্বর লিখুন";
    
    if (!formData.confirmed) newErrors.confirmed = "জমা দেওয়ার আগে সম্মতি দিন";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <FormSuccessState
        title="চাকরির বিজ্ঞপ্তি সফলভাবে জমা হয়েছে"
        description="আপনার চাকরির পোস্টটি রিভিউয়ের জন্য পাঠানো হয়েছে। অনুমোদনের পর এটি কাজের তালিকায় দেখা যাবে।"
        primaryActionText="কাজের তালিকা দেখুন"
        primaryActionLink="/jobs"
        secondaryActionText="আরেকটি চাকরি পোস্ট করুন"
        onSecondaryAction={() => setSubmitted(false)}
      />
    );
  }

  const jobCategories = [
    "দোকানের কর্মচারী", "রেস্টুরেন্ট কর্মী", "ডেলিভারি কর্মী", "অফিস সহকারী", 
    "কম্পিউটার অপারেটর", "সেলসম্যান", "ড্রাইভার", "হোম টিউটর", 
    "সিকিউরিটি গার্ড", "হিসাব সহকারী", "টেকনিশিয়ান", "イভেন্ট কর্মী", "পার্ট-টাইম কাজ"
  ];

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
      <FormStepIndicator steps={steps} currentStep={activeStep} />

      <FormSectionCard 
        title="চাকরির প্রাথমিক তথ্য" 
        description="পদের নাম ও চাকরির ধরন নির্ধারণ করুন"
        icon={Briefcase}
      >
        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="title">পদের নাম <span className="text-destructive">*</span></Label>
          <Input 
            id="title" 
            placeholder="যেমন: দোকানের সেলসম্যান প্রয়োজন"
            value={formData.title}
            onChange={(e) => {
              setFormData({ ...formData, title: e.target.value });
              setActiveStep(0);
            }}
            className={errors.title ? "border-destructive focus-visible:ring-destructive" : ""}
          />
          {errors.title && <p className="text-xs text-destructive flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.title}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="category">কাজের ক্যাটাগরি <span className="text-destructive">*</span></Label>
          <Select onValueChange={(val) => setFormData({ ...formData, category: val })} value={formData.category}>
            <SelectTrigger className={errors.category ? "border-destructive" : ""}>
              <SelectValue placeholder="কাজের ধরন নির্বাচন করুন" />
            </SelectTrigger>
            <SelectContent>
              {jobCategories.map((cat, i) => (
                <SelectItem key={i} value={cat}>{cat}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.category && <p className="text-xs text-destructive flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.category}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="jobType">চাকরির ধরন <span className="text-destructive">*</span></Label>
          <Select onValueChange={(val) => setFormData({ ...formData, jobType: val })} value={formData.jobType}>
            <SelectTrigger className={errors.jobType ? "border-destructive" : ""}>
              <SelectValue placeholder="নির্বাচন করুন" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ফুল টাইম">ফুল টাইম</SelectItem>
              <SelectItem value="পার্ট টাইম">পার্ট টাইম</SelectItem>
              <SelectItem value="চুক্তিভিত্তিক">চুক্তিভিত্তিক</SelectItem>
              <SelectItem value="দৈনিক ভিত্তিক">দৈনিক ভিত্তিক</SelectItem>
              <SelectItem value="ইন্টার্নশিপ">ইন্টার্নশিপ</SelectItem>
              <SelectItem value="জরুরি নিয়োগ">জরুরি নিয়োগ</SelectItem>
            </SelectContent>
          </Select>
          {errors.jobType && <p className="text-xs text-destructive flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.jobType}</p>}
        </div>
      </FormSectionCard>

      <FormSectionCard 
        title="প্রতিষ্ঠানের তথ্য" 
        description="আপনার প্রতিষ্ঠান বা ব্যবসার তথ্য দিন"
        icon={Building2}
      >
        <div className="space-y-2">
          <Label htmlFor="companyName">প্রতিষ্ঠানের নাম <span className="text-destructive">*</span></Label>
          <Input 
            id="companyName" 
            placeholder="আপনার প্রতিষ্ঠান বা দোকানের নাম লিখুন"
            value={formData.companyName}
            onChange={(e) => {
              setFormData({ ...formData, companyName: e.target.value });
              setActiveStep(1);
            }}
            className={errors.companyName ? "border-destructive focus-visible:ring-destructive" : ""}
          />
          {errors.companyName && <p className="text-xs text-destructive flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.companyName}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="businessType">ব্যবসার ধরন</Label>
          <Input 
            id="businessType" 
            placeholder="যেমন: ফ্যাশন হাউস, রেস্টুরেন্ট, শোরুম"
            value={formData.businessType}
            onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="location">প্রতিষ্ঠানের এলাকা <span className="text-destructive">*</span></Label>
          <Select onValueChange={(val) => setFormData({ ...formData, location: val })} value={formData.location}>
            <SelectTrigger className={errors.location ? "border-destructive" : ""}>
              <SelectValue placeholder="এলাকা নির্বাচন করুন" />
            </SelectTrigger>
            <SelectContent>
              {locations.filter(l => l.name !== "সব এলাকা").map((loc) => (
                <SelectItem key={loc.id} value={loc.name}>{loc.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.location && <p className="text-xs text-destructive flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.location}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="address">বিস্তারিত ঠিকানা</Label>
          <Input 
            id="address" 
            placeholder="প্রতিষ্ঠানের ঠিকানা লিখুন"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
          />
        </div>
      </FormSectionCard>

      <FormSectionCard 
        title="কাজের বিবরণ ও শর্ত" 
        description="কাজের দায়িত্ব, যোগ্যতা ও বেতন সম্পর্কে বিস্তারিত লিখুন"
        icon={ClipboardList}
      >
        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="description">কাজের বিবরণ <span className="text-destructive">*</span></Label>
          <Textarea 
            id="description" 
            placeholder="এই পদের কাজের ধরন বিস্তারিত লিখুন"
            rows={3}
            value={formData.description}
            onChange={(e) => {
              setFormData({ ...formData, description: e.target.value });
              setActiveStep(2);
            }}
            className={errors.description ? "border-destructive focus-visible:ring-destructive" : ""}
          />
          {errors.description && <p className="text-xs text-destructive flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.description}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="responsibilities">দায়িত্বসমূহ</Label>
          <Textarea 
            id="responsibilities" 
            placeholder="কর্মীর কী কী কাজ করতে হবে লিখুন"
            rows={3}
            value={formData.responsibilities}
            onChange={(e) => setFormData({ ...formData, responsibilities: e.target.value })}
          />
          <p className="text-[10px] text-muted-foreground mt-1">প্রতিটি দায়িত্ব আলাদা লাইনে লিখতে পারেন।</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="requirements">যোগ্যতা ও শর্তাবলি</Label>
          <Textarea 
            id="requirements" 
            placeholder="প্রয়োজনীয় যোগ্যতা, অভিজ্ঞতা ও শর্ত লিখুন"
            rows={3}
            value={formData.requirements}
            onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="salaryRange">বেতন সীমা <span className="text-destructive">*</span></Label>
          <Input 
            id="salaryRange" 
            placeholder="যেমন: ৳১০,০০০ - ৳১৫,০০০"
            value={formData.salaryRange}
            onChange={(e) => setFormData({ ...formData, salaryRange: e.target.value })}
            className={errors.salaryRange ? "border-destructive focus-visible:ring-destructive" : ""}
          />
          {errors.salaryRange && <p className="text-xs text-destructive flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.salaryRange}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="salaryType">বেতনের ধরন</Label>
          <Select onValueChange={(val) => setFormData({ ...formData, salaryType: val })} value={formData.salaryType}>
            <SelectTrigger>
              <SelectValue placeholder="বেতনের ধরন নির্বাচন করুন" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="মাসিক">মাসিক</SelectItem>
              <SelectItem value="দৈনিক">দৈনিক</SelectItem>
              <SelectItem value="কাজভিত্তিক">কাজভিত্তিক</SelectItem>
              <SelectItem value="আলোচনা সাপেক্ষে">আলোচনা সাপেক্ষে</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="workingHours">কর্মঘণ্টা</Label>
          <Input 
            id="workingHours" 
            placeholder="যেমন: সকাল ৯টা - রাত ৮টা"
            value={formData.workingHours}
            onChange={(e) => setFormData({ ...formData, workingHours: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="vacancy">পদের সংখ্যা</Label>
          <Input 
            id="vacancy" 
            placeholder="যেমন: ২ জন"
            value={formData.vacancy}
            onChange={(e) => setFormData({ ...formData, vacancy: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="experience">অভিজ্ঞতা</Label>
          <Select onValueChange={(val) => setFormData({ ...formData, experience: val })} value={formData.experience}>
            <SelectTrigger>
              <SelectValue placeholder="অভিজ্ঞতা নির্বাচন করুন" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="অভিজ্ঞতা লাগবে না">অভিজ্ঞতা লাগবে না</SelectItem>
              <SelectItem value="৬ মাসের বেশি">৬ মাসের বেশি</SelectItem>
              <SelectItem value="১ বছরের বেশি">১ বছরের বেশি</SelectItem>
              <SelectItem value="২ বছরের বেশি">২ বছরের বেশি</SelectItem>
              <SelectItem value="৩ বছরের বেশি">৩ বছরের বেশি</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="education">শিক্ষাগত যোগ্যতা</Label>
          <Select onValueChange={(val) => setFormData({ ...formData, education: val })} value={formData.education}>
            <SelectTrigger>
              <SelectValue placeholder="যোগ্যতা নির্বাচন করুন" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="যেকোনো">যেকোনো</SelectItem>
              <SelectItem value="অষ্টম শ্রেণি">অষ্টম শ্রেণি</SelectItem>
              <SelectItem value="এসএসসি">এসএসসি</SelectItem>
              <SelectItem value="এইচএসসি">এইচএসসি</SelectItem>
              <SelectItem value="স্নাতক">স্নাতক</SelectItem>
              <SelectItem value="দক্ষতা ভিত্তিক">দক্ষতা ভিত্তিক</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </FormSectionCard>

      <FormSectionCard 
        title="ডেডলাইন ও যোগাযোগ" 
        description="আবেদনের শেষ তারিখ ও যোগাযোগের মাধ্যম"
        icon={Phone}
      >
        <div className="space-y-2">
          <Label htmlFor="deadline">আবেদনের শেষ তারিখ <span className="text-destructive">*</span></Label>
          <Input 
            id="deadline" 
            type="date"
            value={formData.deadline}
            onChange={(e) => {
              setFormData({ ...formData, deadline: e.target.value });
              setActiveStep(3);
            }}
            className={errors.deadline ? "border-destructive focus-visible:ring-destructive" : ""}
          />
          {errors.deadline && <p className="text-xs text-destructive flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.deadline}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">যোগাযোগের ফোন নম্বর <span className="text-destructive">*</span></Label>
          <Input 
            id="phone" 
            placeholder="ফোন নম্বর লিখুন"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className={errors.phone ? "border-destructive focus-visible:ring-destructive" : ""}
          />
          {errors.phone && <p className="text-xs text-destructive flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.phone}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="contactPerson">যোগাযোগের ব্যক্তি</Label>
          <Input 
            id="contactPerson" 
            placeholder="যেমন: ম্যানেজার"
            value={formData.contactPerson}
            onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
          />
        </div>
      </FormSectionCard>

      <div className="mb-8 space-y-6 bg-slate-50 p-6 rounded-xl border border-slate-200">
        <h4 className="font-bold text-lg mb-4">অতিরিক্ত পোস্ট অপশন</h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center space-x-3 space-x-reverse">
            <Checkbox 
              id="isUrgent" 
              checked={formData.isUrgent}
              onCheckedChange={(val) => setFormData({ ...formData, isUrgent: val as boolean })}
            />
            <Label htmlFor="isUrgent" className="cursor-pointer">জরুরি নিয়োগ</Label>
          </div>
          
          <div className="flex items-center space-x-3 space-x-reverse">
            <Checkbox 
              id="isFeatured" 
              checked={formData.isFeatured}
              onCheckedChange={(val) => setFormData({ ...formData, isFeatured: val as boolean })}
            />
            <Label htmlFor="isFeatured" className="cursor-pointer">ফিচার্ড পোস্ট হিসেবে দেখাতে চাই</Label>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-200">
          <div className="flex items-start space-x-3 space-x-reverse">
            <Checkbox 
              id="confirm" 
              checked={formData.confirmed}
              onCheckedChange={(val) => setFormData({ ...formData, confirmed: val as boolean })}
            />
            <Label htmlFor="confirm" className="text-sm cursor-pointer pt-0.5">
              আমি নিশ্চিত করছি যে চাকরির তথ্য সঠিক।
            </Label>
          </div>
          {errors.confirmed && <p className="text-xs text-destructive mt-2 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.confirmed}</p>}
        </div>
      </div>

      <div className="flex gap-4">
        <Button type="submit" size="lg" className="flex-1 rounded-full text-lg h-12">
          <Send className="mr-2 h-5 w-5" />
          চাকরির বিজ্ঞপ্তি জমা দিন
        </Button>
        <Button variant="outline" size="lg" className="rounded-full px-8 h-12" type="button">
          বাতিল করুন
        </Button>
      </div>
    </form>
  );
}
