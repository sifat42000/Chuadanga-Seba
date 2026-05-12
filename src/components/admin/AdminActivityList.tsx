import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/src/components/ui/avatar";
import { adminActivities } from "@/src/data/adminData";

export default function AdminActivityList() {
  return (
    <Card className="border-slate-200 shadow-sm rounded-[2rem] overflow-hidden sticky top-24">
      <CardHeader className="p-6 border-b border-slate-50">
        <CardTitle className="text-lg font-black text-slate-900">সাম্প্রতিক কার্যক্রম</CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <div className="space-y-6">
          {adminActivities.map((activity) => (
            <div key={activity.id} className="flex gap-4 relative">
              <div className="flex flex-col items-center">
                <Avatar className="h-10 w-10 border-2 border-white shadow-sm ring-2 ring-teal-50">
                  <AvatarFallback className="bg-teal-600 text-white font-bold text-xs">MA</AvatarFallback>
                </Avatar>
                <div className="w-0.5 h-full bg-slate-50 mt-2"></div>
              </div>
              <div className="pt-0.5 pb-2">
                <p className="text-sm font-bold text-slate-900">
                  {activity.admin} <span className="font-medium text-slate-500">{activity.action}</span> - {activity.target}
                </p>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
