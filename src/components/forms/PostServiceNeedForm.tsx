import React, { useState } from "react";
import { 
  Briefcase, 
  MapPin, 
  Clock, 
  Wallet, 
  User, 
  Send, 
  AlertCircle,
  Calendar,
  Zap,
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
import { categories, locations } from "@/src/data/mockData";
import FormSectionCard from "./FormSectionCard";
import FormSuccessState from "./FormSuccessState";
import FormStepIndicator from "./FormStepIndicator";

export default function PostServiceNeedForm() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    location: "",
    address: "",
    time: "",
    urgency: "সাধারণ",
    budget: "",
    name: "",
    phone: "",
    whatsapp: "",
    confirmed: false
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const steps = ["সার্ভিস", "লোকেশন", "যোগাযোগ"];
  const [activeStep, setActiveStep] = useState(0);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.title) newErrors.title = "সার্ভিসের শিরোনাম দেওয়া বাধ্যতামূলক";
    if (!formData.category) newErrors.category = "সার্ভিস ক্যাটাগরি নির্বাচন করুন";
    if (!formData.description) newErrors.description = "সমস্যার বিস্তারিত লিখুন";
    else if (formData.description.length < 20) newErrors.description = "সমস্যার বিস্তারিত কমপক্ষে ২০ অক্ষরে লিখুন";
    
    if (!formData.location) newErrors.location = "এলাকা নির্বাচন করুন";
    if (!formData.address) newErrors.address = "বিস্তারিত ঠিকানা লিখুন";
    if (!formData.time) newErrors.time = "সার্ভিসের সময় নির্বাচন করুন";
    
    if (!formData.name) newErrors.name = "আপনার নাম লিখুন";
    if (!formData.phone) newErrors.phone = "সঠিক ফোন নম্বর লিখুন";
    else if (!/^01[3-9]\d{8}$/.test(formData.phone)) newErrors.phone = "সঠিক বাংলাদেশি ফোন নম্বর লিখুন";
    
    if (!formData.confirmed) newErrors.confirmed = "জমা দেওয়ার আগে তথ্যগুলো যাচাই করুন";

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
        title="সার্ভিস অনুরোধ সফলভাবে জমা হয়েছে"
        description="আপনার অনুরোধটি রিভিউয়ের জন্য পাঠানো হয়েছে। অনুমোদনের পর সার্ভিস প্রোভাইডাররা আপনার সাথে যোগাযোগ করতে পারবে।"
        primaryActionText="সার্ভিস খুঁজুন"
        primaryActionLink="/services"
        secondaryActionText="আরেকটি অনুরোধ পোস্ট করুন"
        onSecondaryAction={() => setSubmitted(false)}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
      <FormStepIndicator steps={steps} currentStep={activeStep} />

      <FormSectionCard 
        title="সার্ভিস তথ্য" 
        description="আপনার কী ধরনের সেবা প্রয়োজন তা জানান"
        icon={Briefcase}
      >
        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="title">সার্ভিসের শিরোনাম <span className="text-destructive">*</span></Label>
          <Input 
            id="title" 
            placeholder="যেমন: বাসার ফ্যান মেরামতের জন্য ইলেকট্রিশিয়ান দরকার"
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
          <Label htmlFor="category">সার্ভিস ক্যাটাগরি <span className="text-destructive">*</span></Label>
          <Select 
            onValueChange={(val) => setFormData({ ...formData, category: val })}
            value={formData.category}
          >
            <SelectTrigger className={errors.category ? "border-destructive" : ""}>
              <SelectValue placeholder="ক্যাটাগরি নির্বাচন করুন" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat.id} value={cat.name}>{cat.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.category && <p className="text-xs text-destructive flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.category}</p>}
        </div>

        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="description">সমস্যার বিস্তারিত <span className="text-destructive">*</span></Label>
          <Textarea 
            id="description" 
            placeholder="আপনার কী সমস্যা বা কী ধরনের সার্ভিস দরকার তা বিস্তারিত লিখুন"
            rows={4}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className={errors.description ? "border-destructive focus-visible:ring-destructive" : ""}
          />
          {errors.description && <p className="text-xs text-destructive flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.description}</p>}
        </div>
      </FormSectionCard>

      <FormSectionCard 
        title="লোকেশন ও সময়" 
        description="কখন এবং কোথায় সার্ভিসটি প্রয়োজন"
        icon={MapPin}
      >
        <div className="space-y-2">
          <Label htmlFor="location">এলাকা <span className="text-destructive">*</span></Label>
          <Select 
            onValueChange={(val) => {
              setFormData({ ...formData, location: val });
              setActiveStep(1);
            }}
            value={formData.location}
          >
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
          <Label htmlFor="address">বিস্তারিত ঠিকানা <span className="text-destructive">*</span></Label>
          <Input 
            id="address" 
            placeholder="যেমন: কোর্টপাড়া, চুয়াডাঙ্গা সদর"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            className={errors.address ? "border-destructive focus-visible:ring-destructive" : ""}
          />
          {errors.address && <p className="text-xs text-destructive flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.address}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="time">কখন সার্ভিস দরকার? <span className="text-destructive">*</span></Label>
          <Select onValueChange={(val) => setFormData({ ...formData, time: val })} value={formData.time}>
            <SelectTrigger className={errors.time ? "border-destructive" : ""}>
              <SelectValue placeholder="সময় নির্বাচন করুন" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="এখনই দরকার">এখনই দরকার</SelectItem>
              <SelectItem value="আজকের মধ্যে">আজকের মধ্যে</SelectItem>
              <SelectItem value="আগামীকাল">আগামীকাল</SelectItem>
              <SelectItem value="এই সপ্তাহে">এই সপ্তাহে</SelectItem>
              <SelectItem value="আলোচনা সাপেক্ষে">আলোচনা সাপেক্ষে</SelectItem>
            </SelectContent>
          </Select>
          {errors.time && <p className="text-xs text-destructive flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.time}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="urgency">জরুরি অবস্থা</Label>
          <Select onValueChange={(val) => setFormData({ ...formData, urgency: val })} defaultValue="সাধারণ">
            <SelectTrigger>
              <SelectValue placeholder="নির্বাচন করুন" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="সাধারণ">সাধারণ</SelectItem>
              <SelectItem value="জরুরি">জরুরি</SelectItem>
              <SelectItem value="খুব জরুরি">খুব জরুরি</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="budget">আনুমানিক বাজেট</Label>
          <Select onValueChange={(val) => setFormData({ ...formData, budget: val })}>
            <SelectTrigger>
              <SelectValue placeholder="বাজেট নির্বাচন করুন" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="৳২০০ - ৳৫০০">৳২০০ - ৳৫০০</SelectItem>
              <SelectItem value="৳৫০০ - ৳১০০০">৳৫০০ - ৳১০০০</SelectItem>
              <SelectItem value="৳১০০০ - ৳২০০০">৳১০০০ - ৳২০০০</SelectItem>
              <SelectItem value="৳২০০০+">৳২০০০+</SelectItem>
              <SelectItem value="আলোচনা সাপেক্ষে">আলোচনা সাপেক্ষে</SelectItem>
            </SelectContent>
          </Select>
          <p className="text-[10px] text-muted-foreground mt-1">চূড়ান্ত মূল্য কাজের ধরন দেখে নির্ধারিত হবে।</p>
        </div>
      </FormSectionCard>

      <FormSectionCard 
        title="যোগাযোগের তথ্য" 
        description="আপনার সঠিক তথ্য দিন যাতে সার্ভিস প্রোভাইডাররা যোগাযোগ করতে পারে"
        icon={User}
      >
        <div className="space-y-2">
          <Label htmlFor="name">আপনার নাম <span className="text-destructive">*</span></Label>
          <Input 
            id="name" 
            placeholder="পূর্ণ নাম লিখুন"
            value={formData.name}
            onChange={(e) => {
              setFormData({ ...formData, name: e.target.value });
              setActiveStep(2);
            }}
            className={errors.name ? "border-destructive focus-visible:ring-destructive" : ""}
          />
          {errors.name && <p className="text-xs text-destructive flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.name}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">ফোন নম্বর <span className="text-destructive">*</span></Label>
          <Input 
            id="phone" 
            placeholder="আপনার ফোন নম্বর লিখুন"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className={errors.phone ? "border-destructive focus-visible:ring-destructive" : ""}
          />
          {errors.phone && <p className="text-xs text-destructive flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.phone}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="whatsapp">হোয়াটসঅ্যাপ নম্বর (ঐচ্ছিক)</Label>
          <Input 
            id="whatsapp" 
            placeholder="হোয়াটসঅ্যাপ নম্বর লিখুন"
            value={formData.whatsapp}
            onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
          />
        </div>
      </FormSectionCard>

      <div className="mb-8 space-y-4">
        <div className="flex items-start space-x-3 space-x-reverse">
          <Checkbox 
            id="confirm" 
            checked={formData.confirmed}
            onCheckedChange={(val) => setFormData({ ...formData, confirmed: val as boolean })}
          />
          <Label htmlFor="confirm" className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer pt-0.5">
            আমি নিশ্চিত করছি যে উপরের তথ্যগুলো সঠিক।
          </Label>
        </div>
        {errors.confirmed && <p className="text-xs text-destructive flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.confirmed}</p>}
      </div>

      <div className="flex gap-4">
        <Button type="submit" size="lg" className="flex-1 rounded-full text-lg h-12">
          <Send className="mr-2 h-5 w-5" />
          সার্ভিস অনুরোধ জমা দিন
        </Button>
        <Button variant="outline" size="lg" className="rounded-full px-8 h-12" type="button">
          বাতিল করুন
        </Button>
      </div>
    </form>
  );
}
