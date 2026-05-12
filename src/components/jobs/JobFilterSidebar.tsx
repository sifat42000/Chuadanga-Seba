import { Filter, X } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Checkbox } from "@/src/components/ui/checkbox";
import { Label } from "@/src/components/ui/label";
import { Separator } from "@/src/components/ui/separator";
import { RadioGroup, RadioGroupItem } from "@/src/components/ui/radio-group";

interface JobFilterSidebarProps {
  selectedJobType: string;
  setSelectedJobType: (val: string) => void;
  selectedSalaryRange: string;
  setSelectedSalaryRange: (val: string) => void;
  selectedExperience: string;
  setSelectedExperience: (val: string) => void;
  urgentOnly: boolean;
  setUrgentOnly: (val: boolean) => void;
  featuredOnly: boolean;
  setFeaturedOnly: (val: boolean) => void;
  handleReset: () => void;
}

export default function JobFilterSidebar({
  selectedJobType,
  setSelectedJobType,
  selectedSalaryRange,
  setSelectedSalaryRange,
  selectedExperience,
  setSelectedExperience,
  urgentOnly,
  setUrgentOnly,
  featuredOnly,
  setFeaturedOnly,
  handleReset
}: JobFilterSidebarProps) {
  return (
    <div className="bg-white border rounded-xl p-5 shadow-sm sticky top-24">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2 font-bold text-slate-900">
          <Filter className="w-4 h-4" />
          ফিল্টার করুন
        </div>
        <Button variant="ghost" size="sm" onClick={handleReset} className="h-8 px-2 text-rose-500 hover:text-rose-600 hover:bg-rose-50 text-xs">
          সব মুছুন
        </Button>
      </div>

      <div className="space-y-6">
        {/* Post Status */}
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-slate-900">পোস্টের ধরন</h4>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="urgent" 
                checked={urgentOnly}
                onCheckedChange={(checked) => setUrgentOnly(!!checked)}
              />
              <Label htmlFor="urgent" className="text-sm font-normal text-slate-600 cursor-pointer">জরুরি নিয়োগ</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="featured" 
                checked={featuredOnly}
                onCheckedChange={(checked) => setFeaturedOnly(!!checked)}
              />
              <Label htmlFor="featured" className="text-sm font-normal text-slate-600 cursor-pointer">ফিচার্ড পোস্ট</Label>
            </div>
          </div>
        </div>

        <Separator className="bg-slate-100" />

        {/* Job Type */}
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-slate-900">চাকরির ধরন</h4>
          <RadioGroup value={selectedJobType} onValueChange={setSelectedJobType} className="space-y-2">
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="all" id="type-all" />
              <Label htmlFor="type-all" className="text-sm font-normal text-slate-600 cursor-pointer">সব</Label>
            </div>
            {["ফুল টাইম", "পার্ট টাইম", "চুক্তিভিত্তিক"].map((type) => (
              <div key={type} className="flex items-center space-x-2">
                <RadioGroupItem value={type} id={`type-${type}`} />
                <Label htmlFor={`type-${type}`} className="text-sm font-normal text-slate-600 cursor-pointer">{type}</Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        <Separator className="bg-slate-100" />

        {/* Salary Range */}
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-slate-900">বেতন সীমা</h4>
          <RadioGroup value={selectedSalaryRange} onValueChange={setSelectedSalaryRange} className="space-y-2">
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="all" id="salary-all" />
              <Label htmlFor="salary-all" className="text-sm font-normal text-slate-600 cursor-pointer">সব</Label>
            </div>
            {[
              { label: "৳৫,০০০ - ৳৮,০০০", value: "5-8" },
              { label: "৳৮,০০০ - ৳১২,০০০", value: "8-12" },
              { label: "৳১২,০০০ - ৳১৮,০০০", value: "12-18" },
              { label: "৳১৮,০০০+", value: "18+" },
              { label: "আলোচনা সাপেক্ষে", value: "neg" },
            ].map((range) => (
              <div key={range.value} className="flex items-center space-x-2">
                <RadioGroupItem value={range.value} id={`salary-${range.value}`} />
                <Label htmlFor={`salary-${range.value}`} className="text-sm font-normal text-slate-600 cursor-pointer">{range.label}</Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        <Separator className="bg-slate-100" />

        {/* Experience */}
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-slate-900">অভিজ্ঞতা</h4>
          <RadioGroup value={selectedExperience} onValueChange={setSelectedExperience} className="space-y-2">
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="all" id="exp-all" />
              <Label htmlFor="exp-all" className="text-sm font-normal text-slate-600 cursor-pointer">যেকোনো</Label>
            </div>
            {[
              { label: "লাগবে না", value: "none" },
              { label: "৬ মাসের বেশি", value: "6m" },
              { label: "১ বছরের বেশি", value: "1y" },
              { label: "২ বছরের বেশি", value: "2y" },
            ].map((exp) => (
              <div key={exp.value} className="flex items-center space-x-2">
                <RadioGroupItem value={exp.value} id={`exp-${exp.value}`} />
                <Label htmlFor={`exp-${exp.value}`} className="text-sm font-normal text-slate-600 cursor-pointer">{exp.label}</Label>
              </div>
            ))}
          </RadioGroup>
        </div>
      </div>
    </div>
  );
}
