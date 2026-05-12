import React from "react";
import DashboardPageHeader from "@/src/components/dashboard/DashboardPageHeader";
import RequestCard from "@/src/components/dashboard/RequestCard";
import { userBookingRequests } from "@/src/data/userDashboardData";
import { Info } from "lucide-react";

export default function RequestsPage() {
  return (
    <div className="space-y-8 pb-12">
      <DashboardPageHeader 
        title="বুকিং অনুরোধ" 
        description="আপনার করা সার্ভিস বুকিং ও যোগাযোগের অনুরোধ দেখুন।"
      />

      <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-blue-800 text-sm flex items-start gap-3 mb-8">
        <Info className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
        <div>
          <p className="font-bold">বুকিং তথ্য:</p>
          <p className="mt-1">সার্ভিস প্রোভাইডার অনুরোধ গ্রহণ করলে আপনি তাদের সাথে সরাসরি ফোনে যোগাযোগ করতে পারবেন।</p>
        </div>
      </div>

      {userBookingRequests.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {userBookingRequests.map((req) => (
            <RequestCard key={req.id} request={req as any} type="user" />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 border-dashed p-12 text-center">
          <p className="text-muted-foreground">আপনি এখনো কোনো বুকিং অনুরোধ করেননি।</p>
        </div>
      )}
    </div>
  );
}
