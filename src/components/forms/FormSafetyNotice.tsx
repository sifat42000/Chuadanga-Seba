import React from "react";
import { ShieldAlert } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/src/components/ui/alert";

interface FormSafetyNoticeProps {
  title: string;
  message: string;
}

export default function FormSafetyNotice({ title, message }: FormSafetyNoticeProps) {
  return (
    <Alert variant="default" className="bg-amber-50 border-amber-200 text-amber-900 mb-8">
      <ShieldAlert className="h-5 w-5 text-amber-600" />
      <AlertTitle className="font-bold text-amber-800">{title}</AlertTitle>
      <AlertDescription className="text-amber-700">
        {message}
      </AlertDescription>
    </Alert>
  );
}
