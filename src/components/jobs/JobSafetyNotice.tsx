import { AlertTriangle, Info } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/src/components/ui/alert";

export default function JobSafetyNotice() {
  return (
    <Alert className="bg-amber-50 border-amber-200 text-amber-800 mb-6">
      <AlertTriangle className="h-4 w-4 text-amber-600" />
      <AlertTitle className="font-bold text-amber-900">নিরাপত্তা সতর্কতা</AlertTitle>
      <AlertDescription className="text-sm">
        চাকরিতে আবেদন করার আগে প্রতিষ্ঠান, কাজের ধরন, বেতন ও শর্তাবলি নিজ দায়িত্বে যাচাই করুন। 
        <span className="font-bold"> কোনো ধরনের অগ্রিম টাকা দেওয়ার আগে সতর্ক থাকুন।</span> কোনো প্রতিষ্ঠান নিয়োগের আগে টাকা চাইলে সরাসরি অভিযোগ করুন।
      </AlertDescription>
    </Alert>
  );
}
