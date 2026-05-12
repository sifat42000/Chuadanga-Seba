import React from "react";
import { Card, CardContent } from "@/src/components/ui/card";
import { Star, User, Calendar } from "lucide-react";
import { Avatar, AvatarFallback } from "@/src/components/ui/avatar";

interface ReviewCardProps {
  key?: React.Key;
  review: {
    id: number;
    providerName?: string;
    customerName?: string;
    category?: string;
    rating: number;
    text: string;
    date: string;
  };
  type?: "given" | "received";
}

export default function ReviewCard({ review, type = "received" }: ReviewCardProps) {
  const name = type === "given" ? review.providerName : review.customerName;

  return (
    <Card className="border-slate-200 shadow-sm">
      <CardContent className="p-5">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10 bg-slate-100">
              <AvatarFallback className="text-slate-500 font-bold">{name?.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <h4 className="font-bold text-sm text-foreground">{name}</h4>
              {review.category && (
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{review.category}</p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                className={`h-3 w-3 ${i < review.rating ? "text-amber-400 fill-amber-400" : "text-slate-200"}`} 
              />
            ))}
          </div>
        </div>

        <p className="text-sm text-slate-600 italic leading-relaxed mb-4">
          "{review.text}"
        </p>

        <div className="flex items-center justify-end text-[10px] text-muted-foreground">
          <Calendar className="h-3 w-3 mr-1" />
          {review.date}
        </div>
      </CardContent>
    </Card>
  );
}
