import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/src/components/ui/dialog";
import { Badge } from "@/src/components/ui/badge";
import { Separator } from "@/src/components/ui/separator";

interface AdminDetailsDialogProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  data: Record<string, any>;
}

export default function AdminDetailsDialog({
  isOpen,
  onClose,
  title,
  data
}: AdminDetailsDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] rounded-[2.5rem] p-8 max-h-[90vh] overflow-y-auto">
        <DialogHeader className="mb-6">
          <DialogTitle className="text-2xl font-black text-slate-900">{title}</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {Object.entries(data).map(([key, value], index) => (
            <div key={index} className="space-y-2">
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest">{key}</p>
              <div className="bg-slate-50 p-4 rounded-2xl">
                <p className="font-bold text-slate-900">{String(value)}</p>
              </div>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
