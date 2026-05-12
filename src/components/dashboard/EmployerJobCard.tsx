import React from "react";
import { Card, CardContent } from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import { Users, Calendar, MapPin, Edit, Eye, Power } from "lucide-react";
import StatusBadge from "@/src/components/common/StatusBadge";

interface EmployerJobCardProps {
  key?: React.Key;
  job: {
    id: number;
    title: string;
    category: string;
    location: string;
    applications: number;
    deadline: string;
    status: string;
  };
}

export default function EmployerJobCard({ job }: EmployerJobCardProps) {
  return (
    <Card className="border-slate-200 shadow-sm hover:shadow-md transition-all duration-300">
      <CardContent className="p-5">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h4 className="font-bold text-lg text-foreground line-clamp-1">{job.title}</h4>
            <div className="flex items-center gap-1.5 mt-1">
              <Badge variant="outline" className="text-[10px] bg-slate-50">{job.category}</Badge>
              <StatusBadge status={job.status} />
            </div>
          </div>
          <div className="flex items-center gap-1 px-2 py-1 bg-primary/5 rounded-lg border border-primary/10">
            <Users className="h-3.5 w-3.5 text-primary" />
            <span className="text-xs font-bold text-primary">{job.applications}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 text-xs text-muted-foreground mb-5">
          <div className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-primary" />
            {job.location}
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-primary" />
            শেষ: {job.deadline}
          </div>
        </div>

        <div className="flex gap-2 pt-4 border-t border-slate-50">
          <Button variant="outline" size="sm" className="flex-1 rounded-lg gap-1.5 h-9">
            <Edit className="h-3.5 w-3.5" />
            এডিট
          </Button>
          <Button variant="outline" size="sm" className="flex-1 rounded-lg gap-1.5 h-9">
            <Users className="h-3.5 w-3.5" />
            আবেদন
          </Button>
          <Button variant="ghost" size="icon" className="rounded-lg h-9 w-9 text-slate-400 hover:text-rose-600 hover:bg-rose-50">
            <Power className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
