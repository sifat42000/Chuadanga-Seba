import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/src/components/ui/avatar";
import { Card, CardContent } from "@/src/components/ui/card";
import { MapPin, Phone, Mail, User, ShieldCheck } from "lucide-react";
import { Badge } from "@/src/components/ui/badge";

interface ProfileSummaryCardProps {
  name: string;
  role: string;
  location: string;
  phone: string;
  email: string;
  avatar?: string;
  isVerified?: boolean;
}

export default function ProfileSummaryCard({ name, role, location, phone, email, avatar, isVerified = false }: ProfileSummaryCardProps) {
  return (
    <Card className="border-slate-200 shadow-sm overflow-hidden bg-white">
      <div className="h-24 bg-gradient-to-r from-primary/20 to-primary/10"></div>
      <CardContent className="px-6 pb-6 relative">
        <div className="flex flex-col items-center -mt-12 text-center">
          <div className="relative">
            <Avatar className="h-24 w-24 border-4 border-white shadow-md">
              <AvatarImage src={avatar} />
              <AvatarFallback className="bg-primary/10 text-primary text-2xl font-bold">
                {name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            {isVerified && (
              <div className="absolute bottom-1 right-1 bg-white rounded-full p-1 shadow-md">
                <ShieldCheck className="h-5 w-5 text-primary fill-primary/10" />
              </div>
            )}
          </div>
          
          <div className="mt-3">
            <h3 className="text-xl font-bold text-foreground">{name}</h3>
            <Badge variant="secondary" className="mt-1 bg-primary/10 text-primary border-none font-medium">
              {role}
            </Badge>
          </div>

          <div className="w-full grid gap-4 mt-6 text-sm text-left border-t border-slate-100 pt-6">
            <div className="flex items-center gap-3 text-muted-foreground group">
              <MapPin className="h-4 w-4 text-primary shrink-0 transition-transform group-hover:scale-110" />
              <span className="group-hover:text-foreground transition-colors">{location}</span>
            </div>
            <div className="flex items-center gap-3 text-muted-foreground group">
              <Phone className="h-4 w-4 text-primary shrink-0 transition-transform group-hover:scale-110" />
              <span className="group-hover:text-foreground transition-colors">{phone}</span>
            </div>
            <div className="flex items-center gap-3 text-muted-foreground group">
              <Mail className="h-4 w-4 text-primary shrink-0 transition-transform group-hover:scale-110" />
              <span className="group-hover:text-foreground transition-colors">{email}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
