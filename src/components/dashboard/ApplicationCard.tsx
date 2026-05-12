import React from "react";
import { Card, CardContent } from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import { Briefcase, Building2, Calendar, MapPin, ExternalLink } from "lucide-react";
import StatusBadge from "@/src/components/common/StatusBadge";

interface ApplicationCardProps {
  key?: React.Key;
  application: {
    id: number;
    jobTitle: string;
    company: string;
    location: string;
    date: string;
    status: string;
  };
}

export default function ApplicationCard({ application }: ApplicationCardProps) {
  return (
    <Card className="border-slate-200 shadow-sm hover:shadow-md transition-all duration-300">
      <CardContent className="p-5">
        <div className="flex justify-between items-start mb-4">
          <div className="flex gap-3">
            <div className="h-10 w-10 rounded-lg bg-primary/5 flex items-center justify-center border border-primary/10">
              <Briefcase className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h4 className="font-bold text-foreground leading-tight">{application.jobTitle}</h4>
              <p className="text-xs text-muted-foreground flex items-center mt-1">
                <Building2 className="h-3 w-3 mr-1" />
                {application.company}
              </p>
            </div>
          </div>
          <StatusBadge status={application.status} />
        </div>

        <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground mb-5">
          <div className="flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            {application.location}
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            আবেদন: {application.date}
          </div>
        </div>

        <Button variant="outline" size="sm" className="w-full rounded-lg gap-2">
          বিস্তারিত দেখুন
          <ExternalLink className="h-3 w-3" />
        </Button>
      </CardContent>
    </Card>
  );
}
