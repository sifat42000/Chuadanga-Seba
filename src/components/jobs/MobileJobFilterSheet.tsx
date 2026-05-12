import { SlidersHorizontal } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
} from "@/src/components/ui/sheet";
import JobFilterSidebar from "./JobFilterSidebar";

interface MobileJobFilterSheetProps {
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

export default function MobileJobFilterSheet(props: MobileJobFilterSheetProps) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" className="lg:hidden flex items-center gap-2 text-slate-600 border-slate-200">
          <SlidersHorizontal className="w-4 h-4" />
          ফিল্টার
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[300px] p-0 overflow-y-auto">
        <SheetHeader className="p-5 border-b sticky top-0 bg-white z-10">
          <SheetTitle>চাকরি ফিল্টার</SheetTitle>
          <SheetDescription>
            আপনার প্রয়োজন অনুযায়ী লোকাল কাজ খুঁজে নিন।
          </SheetDescription>
        </SheetHeader>
        <div className="p-2">
          <JobFilterSidebar {...props} />
        </div>
        <SheetFooter className="p-5 border-t mt-auto">
          <Button className="w-full bg-teal-600 hover:bg-teal-700" onClick={() => {}}>
            ফিল্টার প্রয়োগ করুন
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
