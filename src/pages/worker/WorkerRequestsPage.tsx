import React from "react";
import DashboardPageHeader from "@/src/components/dashboard/DashboardPageHeader";
import RequestCard from "@/src/components/dashboard/RequestCard";
import { workerRequests } from "@/src/data/workerDashboardData";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/src/components/ui/tabs";
import { Info } from "lucide-react";

export default function WorkerRequestsPage() {
  return (
    <div className="space-y-8 pb-12">
      <DashboardPageHeader 
        title="সার্ভিস অনুরোধ" 
        description="গ্রাহকদের পাঠানো সার্ভিস অনুরোধগুলো দেখুন এবং সরাসরি যোগাযোগ করুন।"
      />

      <div className="p-4 rounded-xl bg-primary/5 border border-primary/10 text-primary text-sm flex items-start gap-3">
        <Info className="h-5 w-5 shrink-0 mt-0.5" />
        <div>
          <p className="font-bold">কাজের টিপস:</p>
          <p className="mt-1">গ্রাহকের ফোন নম্বর পেতে প্রথমে অনুরোধটি গ্রহণ করুন। দ্রুত সাড়া দিলে কাজ পাওয়ার সম্ভাবনা বেশি থাকে।</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {workerRequests.map((req) => (
          <RequestCard key={req.id} request={req} type="worker" />
        ))}
      </div>
    </div>
  );
}
