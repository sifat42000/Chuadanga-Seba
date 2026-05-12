import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [
  { name: "শনি", value: 400 },
  { name: "রবি", value: 300 },
  { name: "সোম", value: 600 },
  { name: "মঙ্গল", value: 800 },
  { name: "বুধ", value: 500 },
  { name: "বৃহ", value: 900 },
  { name: "শুক্র", value: 1100 },
];

export default function AdminAnalyticsCard() {
  return (
    <Card className="border-slate-200 shadow-sm rounded-[2.5rem] overflow-hidden">
      <CardHeader className="p-8 pb-0">
        <CardTitle className="text-xl font-black text-slate-900">সাপ্তাহিক ট্রাফিক</CardTitle>
        <p className="text-sm text-slate-500 font-medium tracking-tight">গত ৭ দিনে ল্যান্ডিং পেজে ভিজিট সংখ্যা।</p>
      </CardHeader>
      <CardContent className="p-0 h-[300px] w-full pt-8">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0d9488" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="#0d9488" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <Tooltip 
              contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontWeight: 'bold' }}
            />
            <Area 
              type="monotone" 
              dataKey="value" 
              stroke="#0d9488" 
              strokeWidth={4}
              fillOpacity={1} 
              fill="url(#colorValue)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
