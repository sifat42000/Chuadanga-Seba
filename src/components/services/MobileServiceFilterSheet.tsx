import { 
  Sheet, 
  SheetContent, 
  SheetHeader, 
  SheetTitle, 
  SheetTrigger,
  SheetDescription,
  SheetFooter,
  SheetClose
} from "@/src/components/ui/sheet";
import { Button } from "@/src/components/ui/button";
import { Filter, X } from "lucide-react";
import ServiceFilterSidebar from "./ServiceFilterSidebar";

interface MobileServiceFilterSheetProps {
  onFilterChange: (filters: any) => void;
  activeFilters: any;
  onReset: () => void;
  resultsCount: number;
}

export default function MobileServiceFilterSheet({ 
  onFilterChange, 
  activeFilters, 
  onReset,
  resultsCount 
}: MobileServiceFilterSheetProps) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button 
          variant="outline" 
          className="lg:hidden flex items-center gap-2 h-11 px-4 rounded-xl font-bold bg-white border-slate-200 text-slate-700"
        >
          <Filter className="w-4 h-4" />
          ফিল্টার করুন
          {Object.values(activeFilters).filter(v => v && v !== 'all' && v !== '0' && v !== false).length > 0 && (
            <span className="w-2 h-2 rounded-full bg-teal-600" />
          )}
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-[85vw] sm:w-[400px] p-0 flex flex-col">
        <SheetHeader className="p-6 border-b border-slate-100">
          <div className="flex items-center justify-between">
            <SheetTitle className="text-xl font-extrabold text-slate-900">সার্ভিস ফিল্টার</SheetTitle>
          </div>
          <SheetDescription className="text-slate-500 font-medium">
            আপনার প্রয়োজন অনুযায়ী সার্ভিস প্রোভাইডার খুঁজে নিন।
          </SheetDescription>
        </SheetHeader>
        
        <div className="flex-1 overflow-hidden">
          {/* We reuse the Sidebar but removed the outer wrapper if needed. 
              Actually, the Sidebar has its own container styling. 
              I'll just pass the props.
          */}
          <ServiceFilterSidebar 
            onFilterChange={onFilterChange}
            activeFilters={activeFilters}
            onReset={onReset}
          />
        </div>

        <SheetFooter className="p-6 bg-slate-50 border-t border-slate-200 grid grid-cols-2 gap-4">
          <SheetClose asChild>
            <Button 
              variant="outline" 
              className="h-12 rounded-xl font-bold border-slate-200"
              onClick={onReset}
            >
              মুছে ফেলুন
            </Button>
          </SheetClose>
          <SheetClose asChild>
            <Button className="h-12 rounded-xl font-bold bg-teal-600 hover:bg-teal-700">
              {resultsCount} জন দেখুন
            </Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
