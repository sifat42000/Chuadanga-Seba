import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { Badge } from "@/src/components/ui/badge";
import { Clock, CheckCircle, XCircle, ChevronRight } from "lucide-react";
import { moderationQueue } from "@/src/data/adminData";

export default function AdminModerationQueue() {
  return (
    <Card className="border-slate-200 shadow-sm rounded-[2rem] overflow-hidden">
      <CardHeader className="p-6 border-b border-slate-50 flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-black text-slate-900 flex items-center gap-2">
          <Clock className="h-5 w-5 text-amber-500" />
          মডারেশন কিউ
        </CardTitle>
        <span className="text-xs font-black text-amber-600 bg-amber-50 px-3 py-1 rounded-full uppercase tracking-tighter">অপেক্ষমাণ: {moderationQueue.length}</span>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-slate-50">
          {moderationQueue.map((item) => (
            <div key={item.id} className="p-4 hover:bg-slate-50/50 transition-colors flex items-center justify-between group">
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-amber-50 group-hover:text-amber-500 transition-colors">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="outline" className="text-[10px] h-4 font-black uppercase border-slate-200 text-slate-400 p-0 px-2 line-clamp-1">{item.type}</Badge>
                    <span className="text-[10px] text-slate-400 font-medium">{item.time}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl text-emerald-600 hover:bg-emerald-50 hover:text-emerald-700">
                  <CheckCircle className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl text-slate-400 hover:bg-slate-100">
                  <ChevronRight className="h-5 w-5" />
                </Button>
              </div>
            </div>
          ))}
        </div>
        <div className="p-4 border-t border-slate-50">
          <Button variant="ghost" className="w-full text-xs font-black text-slate-500 hover:bg-slate-50 rounded-xl">সবগুলো দেখুন</Button>
        </div>
      </CardContent>
    </Card>
  );
}
