import React, { useState } from "react";
import { 
  User, 
  Wrench, 
  MapPin, 
  Wallet, 
  ShieldCheck, 
  Send,
  AlertCircle,
  Camera,
  CheckCircle2,
  Phone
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

export default function CreateWorkerProfileForm() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    whatsapp: "",
    category: "",
    skills: "",
    experience: "",
    shortDescription: "",
    fullDescription: "",
    mainLocation: "",
    serviceAreas: [] as string[],
    availability: "",
    serviceTypes: [] as string[],
    startingPrice: "",
    priceRange: "",
    nidInfo: "",
    referencePhone: "",
    confirmed1: false,
    confirmed2: false,
    confirmed3: false
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const steps = ["ব্যক্তিগত", "দক্ষতা", "এলাকা", "যাচাই"];
  const [activeStep, setActiveStep] = useState(0);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName) newErrors.fullName = "আপনার পূর্ণ নাম লিখুন";
    if (!formData.phone) newErrors.phone = "সঠিক ফোন নম্বর লিখুন";
    else if (!/^01[3-9]\d{8}$/.test(formData.phone)) newErrors.phone = "সঠিক বাংলাদেশি ফোন নম্বর লিখুন";
    
    if (!formData.category) newErrors.category = "আপনার কাজের ধরণ নির্বাচন করুন";
    if (!formData.skills) newErrors.skills = "আপনার দক্ষতাগুলো লিখুন";
    if (!formData.experience) newErrors.experience = "অভিজ্ঞতা নির্বাচন করুন";
    
    if (!formData.shortDescription) newErrors.shortDescription = "সংক্ষিপ্ত পরিচিতি লিখুন";
    else if (formData.shortDescription.length < 30) newErrors.shortDescription = "সংক্ষিপ্ত পরিচিতি কমপক্ষে ৩০ অক্ষরে লিখুন";
    
    if (!formData.mainLocation) newErrors.mainLocation = "প্রধান এলাকা নির্বাচন করুন";
    if (!formData.availability) newErrors.availability = "উপলব্ধতা নির্বাচন করুন";
    
    if (!formData.confirmed1 || !formData.confirmed2 || !formData.confirmed3) {
      newErrors.confirmation = "সবগুলো বক্সে টিক চিহ্ন দিয়ে সম্মতি দিন";
    }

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
        title="আপনার সার্ভিস প্রোফাইল জমা হয়েছে"
        description="অ্যাডমিন যাচাইয়ের পর আপনার প্রোফাইল সার্ভিস তালিকায় দেখা যাবে।"
        primaryActionText="সার্ভিস তালিকা দেখুন"
        primaryActionLink="/services"
        secondaryActionText="আরেকটি প্রোফাইল তৈরি করুন"
        onSecondaryAction={() => setSubmitted(false)}
      />
    );
  }

  const toggleServiceArea = (area: string) => {
    const current = [...formData.serviceAreas];
    if (current.includes(area)) {
      setFormData({ ...formData, serviceAreas: current.filter(a => a !== area) });
    } else {
      setFormData({ ...formData, serviceAreas: [...current, area] });
    }
  };

  const toggleServiceType = (type: string) => {
    const current = [...formData.serviceTypes];
    if (current.includes(type)) {
      setFormData({ ...formData, serviceTypes: current.filter(t => t !== type) });
    } else {
      setFormData({ ...formData, serviceTypes: [...current, type] });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
      <FormStepIndicator steps={steps} currentStep={activeStep} />

      <FormSectionCard 
        title="ব্যক্তিগত তথ্য" 
        description="আপনার নিজের সম্পর্কে বেসিক তথ্য দিন"
        icon={User}
      >
        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="fullName">পূর্ণ নাম <span className="text-destructive">*</span></Label>
          <Input 
            id="fullName" 
            placeholder="আপনার পূর্ণ নাম লিখুন"
            value={formData.fullName}
            onChange={(e) => {
              setFormData({ ...formData, fullName: e.target.value });
              setActiveStep(0);
            }}
            className={errors.fullName ? "border-destructive focus-visible:ring-destructive" : ""}
          />
          {errors.fullName && <p className="text-xs text-destructive flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.fullName}</p>}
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
          <Label htmlFor="whatsapp">হোয়াটসঅ্যাপ নম্বর</Label>
          <Input 
            id="whatsapp" 
            placeholder="হোয়াটসঅ্যাপ নম্বর লিখুন"
            value={formData.whatsapp}
            onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
          />
        </div>

        <div className="space-y-2 md:col-span-2">
          <Label>প্রোফাইল ছবি</Label>
          <div className="mt-2 flex items-center gap-4">
            <div className="h-20 w-20 rounded-full bg-slate-100 border-2 border-dashed border-slate-300 flex flex-col items-center justify-center text-slate-400">
              <Camera className="h-8 w-8 mb-1" />
              <span className="text-[10px]">আপলোড</span>
            </div>
            <div className="flex-1">
              <Input type="file" className="cursor-pointer" accept="image/*" />
              <p className="text-xs text-muted-foreground mt-2">পরিষ্কার ছবি দিলে গ্রাহকের বিশ্বাস বাড়ে।</p>
            </div>
          </div>
        </div>
      </FormSectionCard>

      <FormSectionCard 
        title="দক্ষতা ও অভিজ্ঞতা" 
        description="আপনি যে কাজগুলোতে দক্ষ তার বর্ণনা দিন"
        icon={Wrench}
      >
        <div className="space-y-2">
          <Label htmlFor="category">আপনার কাজের ধরণ <span className="text-destructive">*</span></Label>
          <Select 
            onValueChange={(val) => {
              setFormData({ ...formData, category: val });
              setActiveStep(1);
            }}
            value={formData.category}
          >
            <SelectTrigger className={errors.category ? "border-destructive" : ""}>
              <SelectValue placeholder="কাজের ধরন নির্বাচন করুন" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat.id} value={cat.name}>{cat.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.category && <p className="text-xs text-destructive flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.category}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="skills">দক্ষতা <span className="text-destructive">*</span></Label>
          <Input 
            id="skills" 
            placeholder="যেমন: ফ্যান মেরামত, ওয়্যারিং, পাইপ ফিটিং"
            value={formData.skills}
            onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
            className={errors.skills ? "border-destructive focus-visible:ring-destructive" : ""}
          />
          <p className="text-[10px] text-muted-foreground mt-1">কমা দিয়ে একাধিক দক্ষতা লিখতে পারেন।</p>
          {errors.skills && <p className="text-xs text-destructive flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.skills}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="experience">অভিজ্ঞতা <span className="text-destructive">*</span></Label>
          <Select onValueChange={(val) => setFormData({ ...formData, experience: val })} value={formData.experience}>
            <SelectTrigger className={errors.experience ? "border-destructive" : ""}>
              <SelectValue placeholder="অভিজ্ঞতা নির্বাচন করুন" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="১ বছরের কম">১ বছরের কম</SelectItem>
              <SelectItem value="১ বছরের বেশি">১ বছরের বেশি</SelectItem>
              <SelectItem value="৩ বছরের বেশি">৩ বছরের বেশি</SelectItem>
              <SelectItem value="৫ বছরের বেশি">৫ বছরের বেশি</SelectItem>
              <SelectItem value="১০ বছরের বেশি">১০ বছরের বেশি</SelectItem>
            </SelectContent>
          </Select>
          {errors.experience && <p className="text-xs text-destructive flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.experience}</p>}
        </div>

        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="shortDescription">সংক্ষিপ্ত পরিচিতি <span className="text-destructive">*</span></Label>
          <Input 
            id="shortDescription" 
            placeholder="আপনার কাজের অভিজ্ঞতা ও সার্ভিস সম্পর্কে সংক্ষেপে লিখুন"
            value={formData.shortDescription}
            onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
            className={errors.shortDescription ? "border-destructive focus-visible:ring-destructive" : ""}
          />
          {errors.shortDescription && <p className="text-xs text-destructive flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.shortDescription}</p>}
        </div>

        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="fullDescription">বিস্তারিত বিবরণ</Label>
          <Textarea 
            id="fullDescription" 
            placeholder="আপনি কী ধরনের কাজ করেন, কোন এলাকায় কাজ করেন, কখন পাওয়া যায়—বিস্তারিত লিখুন"
            rows={4}
            value={formData.fullDescription}
            onChange={(e) => setFormData({ ...formData, fullDescription: e.target.value })}
          />
        </div>
      </FormSectionCard>

      <FormSectionCard 
        title="লোকেশন ও প্রাপ্যতা" 
        description="আপনি কোথায় এবং কখন সার্ভিস দিতে ইচ্ছুক"
        icon={MapPin}
      >
        <div className="space-y-2">
          <Label htmlFor="mainLocation">প্রধান এলাকা <span className="text-destructive">*</span></Label>
          <Select 
            onValueChange={(val) => {
              setFormData({ ...formData, mainLocation: val });
              setActiveStep(2);
            }}
            value={formData.mainLocation}
          >
            <SelectTrigger className={errors.mainLocation ? "border-destructive" : ""}>
              <SelectValue placeholder="এলাকা নির্বাচন করুন" />
            </SelectTrigger>
            <SelectContent>
              {locations.filter(l => l.name !== "সব এলাকা").map((loc) => (
                <SelectItem key={loc.id} value={loc.name}>{loc.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.mainLocation && <p className="text-xs text-destructive flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.mainLocation}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="availability">উপলব্ধতা <span className="text-destructive">*</span></Label>
          <Select onValueChange={(val) => setFormData({ ...formData, availability: val })} value={formData.availability}>
            <SelectTrigger className={errors.availability ? "border-destructive" : ""}>
              <SelectValue placeholder="নির্বাচন করুন" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="এখনই পাওয়া যাবে">এখনই পাওয়া যাবে</SelectItem>
              <SelectItem value="আজ পাওয়া যাবে">আজ পাওয়া যাবে</SelectItem>
              <SelectItem value="সপ্তাহের যেকোনো দিন">সপ্তাহের যেকোনো দিন</SelectItem>
              <SelectItem value="শুধু ছুটির দিন">শুধু ছুটির দিন</SelectItem>
              <SelectItem value="আলোচনা সাপেক্ষে">আলোচনা সাপেক্ষে</SelectItem>
            </SelectContent>
          </Select>
          {errors.availability && <p className="text-xs text-destructive flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.availability}</p>}
        </div>

        <div className="space-y-3 md:col-span-2">
          <Label>যেসব এলাকায় সার্ভিস দেন</Label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {locations.filter(l => l.name !== "সব এলাকা").map((loc) => (
              <div key={loc.id} className="flex items-center space-x-2 space-x-reverse">
                <Checkbox 
                  id={`area-${loc.id}`} 
                  checked={formData.serviceAreas.includes(loc.name)}
                  onCheckedChange={() => toggleServiceArea(loc.name)}
                />
                <Label htmlFor={`area-${loc.id}`} className="text-sm cursor-pointer">{loc.name}</Label>
              </div>
            ))}
          </div>
          <p className="text-[10px] text-muted-foreground mt-1">একাধিক এলাকা নির্বাচন করতে পারেন।</p>
        </div>

        <div className="space-y-3 md:col-span-2">
          <Label>সার্ভিস ধরন</Label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {["বাসায় গিয়ে সার্ভিস", "নিজ দোকানে সার্ভিস", "অনলাইন সার্ভিস", "জরুরি সার্ভিস"].map((type, i) => (
              <div key={i} className="flex items-center space-x-2 space-x-reverse">
                <Checkbox 
                  id={`type-${i}`} 
                  checked={formData.serviceTypes.includes(type)}
                  onCheckedChange={() => toggleServiceType(type)}
                />
                <Label htmlFor={`type-${i}`} className="text-sm cursor-pointer">{type}</Label>
              </div>
            ))}
          </div>
        </div>
      </FormSectionCard>

      <FormSectionCard 
        title="মূল্য ও যাচাই তথ্য" 
        description="আপনার পারিশ্রমিক ও পরিচয় যাচাইয়ের তথ্য"
        icon={ShieldCheck}
      >
        <div className="space-y-2">
          <Label htmlFor="startingPrice">প্রাথমিক মূল্য</Label>
          <Input 
            id="startingPrice" 
            placeholder="যেমন: ৳৩০০ থেকে শুরু"
            value={formData.startingPrice}
            onChange={(e) => {
              setFormData({ ...formData, startingPrice: e.target.value });
              setActiveStep(3);
            }}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="priceRange">মূল্য সীমা</Label>
          <Select onValueChange={(val) => setFormData({ ...formData, priceRange: val })} value={formData.priceRange}>
            <SelectTrigger>
              <SelectValue placeholder="নির্বাচন করুন" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="৳২০০ - ৳৫০০">৳২০০ - ৳৫০০</SelectItem>
              <SelectItem value="৳৫০০ - ৳১০০০">৳৫০০ - ৳১০০০</SelectItem>
              <SelectItem value="৳১০০০ - ৳২০০০">৳১০০০ - ৳২০০০</SelectItem>
              <SelectItem value="৳২০০০+">৳২০০০+</SelectItem>
              <SelectItem value="আলোচনা সাপেক্ষে">আলোচনা সাপেক্ষে</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="nidInfo">পরিচয় যাচাই তথ্য</Label>
          <Input 
            id="nidInfo" 
            placeholder="পরিচয় যাচাইয়ের জন্য প্রয়োজনীয় তথ্য লিখুন"
            value={formData.nidInfo}
            onChange={(e) => setFormData({ ...formData, nidInfo: e.target.value })}
          />
          <p className="text-[10px] text-muted-foreground mt-1">এই তথ্য শুধু অ্যাডমিন যাচাইয়ের জন্য ব্যবহার করা হবে।</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="referencePhone">রেফারেন্স নম্বর (ঐচ্ছিক)</Label>
          <Input 
            id="referencePhone" 
            placeholder="যদি থাকে রেফারেন্স ফোন নম্বর লিখুন"
            value={formData.referencePhone}
            onChange={(e) => setFormData({ ...formData, referencePhone: e.target.value })}
          />
        </div>
      </FormSectionCard>

      <div className="mb-8 space-y-4 bg-slate-50 p-6 rounded-xl border border-slate-200">
        <h4 className="font-bold text-lg mb-2">ঘোষণা ও সম্মতি</h4>
        
        <div className="space-y-4">
          <div className="flex items-start space-x-3 space-x-reverse">
            <Checkbox 
              id="conf1" 
              checked={formData.confirmed1}
              onCheckedChange={(val) => setFormData({ ...formData, confirmed1: val as boolean })}
            />
            <Label htmlFor="conf1" className="text-sm cursor-pointer pt-0.5">আমি নিশ্চিত করছি যে আমার দেওয়া তথ্য সঠিক।</Label>
          </div>
          
          <div className="flex items-start space-x-3 space-x-reverse">
            <Checkbox 
              id="conf2" 
              checked={formData.confirmed2}
              onCheckedChange={(val) => setFormData({ ...formData, confirmed2: val as boolean })}
            />
            <Label htmlFor="conf2" className="text-sm cursor-pointer pt-0.5">ভুল তথ্য দিলে প্রোফাইল বাতিল হতে পারে—এটি আমি বুঝেছি।</Label>
          </div>

          <div className="flex items-start space-x-3 space-x-reverse">
            <Checkbox 
              id="conf3" 
              checked={formData.confirmed3}
              onCheckedChange={(val) => setFormData({ ...formData, confirmed3: val as boolean })}
            />
            <Label htmlFor="conf3" className="text-sm cursor-pointer pt-0.5">আমি প্ল্যাটফর্মের নিয়মাবলি মেনে চলতে সম্মত।</Label>
          </div>
        </div>

        {errors.confirmation && <p className="text-xs text-destructive mt-4 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.confirmation}</p>}
      </div>

      <div className="flex gap-4">
        <Button type="submit" size="lg" className="flex-1 rounded-full text-lg h-12">
          <Send className="mr-2 h-5 w-5" />
          প্রোফাইল জমা দিন
        </Button>
        <Button variant="outline" size="lg" className="rounded-full px-8 h-12" type="button">
          বাতিল করুন
        </Button>
      </div>
    </form>
  );
}
