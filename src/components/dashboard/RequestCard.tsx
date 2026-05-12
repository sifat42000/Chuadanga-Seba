import React from "react";
import { Card, CardContent } from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import { Calendar, MapPin, User, Clock, Phone, MessageSquare } from "lucide-react";
import StatusBadge from "@/src/components/common/StatusBadge";

interface RequestCardProps {
  key?: React.Key;
  request: {
    id: number;
    customerName?: string;
    providerName?: string;
    service?: string;
    category?: string;
    location: string;
    budget?: string;
    time: string;
    status: string;
    date?: string;
  };
  type: "user" | "worker";
}

export default function RequestCard({ request, type }: RequestCardProps) {
  const name = type === "user" ? request.providerName : request.customerName;
  const label = type === "user" ? "সার্ভিস প্রোভাইডার" : "গ্রাহক";

  return (
    <Card className="border-slate-200 shadow-sm overflow-hidden hover:shadow-md transition-all duration-300">
      <CardContent className="p-5">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h4 className="font-bold text-lg text-foreground line-clamp-1">{request.service || request.category}</h4>
            <div className="flex items-center gap-2 mt-1">
              <StatusBadge status={request.status} />
              {request.budget && <span className="text-xs font-bold text-primary">{request.budget}</span>}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-4 mb-5 border-y border-slate-50 py-4 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <User className="h-3.5 w-3.5 text-primary" />
            <span className="font-medium text-foreground">{name}</span>
            <span className="text-[10px] bg-slate-100 px-1.5 py-0.5 rounded text-slate-500">{label}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="h-3.5 w-3.5 text-primary" />
            <span className="line-clamp-1">{request.location}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="h-3.5 w-3.5 text-primary" />
            <span className="line-clamp-1">{request.time}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="h-3.5 w-3.5 text-primary" />
            <span className="line-clamp-1">{request.date || "আজ"}</span>
          </div>
        </div>

        <div className="flex gap-2">
          {type === "worker" && request.status === "নতুন" ? (
            <>
              <Button size="sm" className="flex-1 rounded-lg">গ্রহণ করুন</Button>
              <Button size="sm" variant="outline" className="flex-1 rounded-lg">বাতিল</Button>
            </>
          ) : (
            <>
              <Button size="sm" variant="outline" className="flex-1 rounded-lg gap-1.5">
                <Phone className="h-3.5 w-3.5" />
                কল করুন
              </Button>
              <Button size="sm" variant="outline" className="flex-1 rounded-lg gap-1.5 border-emerald-200 text-emerald-600 hover:bg-emerald-50">
                <MessageSquare className="h-3.5 w-3.5" />
                হোয়াটসঅ্যাপ
              </Button>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
