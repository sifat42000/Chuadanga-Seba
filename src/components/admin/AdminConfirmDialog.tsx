import React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/src/components/ui/dialog";
import { Button } from "@/src/components/ui/button";
import { AlertTriangle, Trash2, XCircle } from "lucide-react";

interface AdminConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  variant?: "destructive" | "warning" | "default";
}

export default function AdminConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title = "আপনি কি নিশ্চিত?",
  description = "এই কাজটি সম্পন্ন করলে পরিবর্তনটি সংরক্ষিত হবে এবং কিছু ক্ষেত্রে এটি আর ফিরে পাওয়া যাবে না।",
  confirmText = "নিশ্চিত করুন",
  cancelText = "বাতিল করুন",
  variant = "destructive"
}: AdminConfirmDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px] rounded-[2.5rem] p-8">
        <div className="flex flex-col items-center text-center space-y-4">
          <div className={`p-4 rounded-3xl ${variant === "destructive" ? "bg-rose-50 text-rose-600" : variant === "warning" ? "bg-amber-50 text-amber-600" : "bg-teal-50 text-teal-600"}`}>
            {variant === "destructive" ? <Trash2 className="h-8 w-8" /> : variant === "warning" ? <AlertTriangle className="h-8 w-8" /> : <AlertTriangle className="h-8 w-8" />}
          </div>
          <DialogHeader>
            <DialogTitle className="text-2xl font-black text-slate-900">{title}</DialogTitle>
            <DialogDescription className="text-slate-500 font-medium pt-2">
              {description}
            </DialogDescription>
          </DialogHeader>
        </div>
        <DialogFooter className="mt-8 flex flex-row gap-3 sm:justify-center">
          <Button 
            variant="outline" 
            onClick={onClose}
            className="flex-1 h-12 rounded-2xl font-bold border-slate-200 hover:bg-slate-50"
          >
            {cancelText}
          </Button>
          <Button 
            onClick={onConfirm}
            className={`flex-1 h-12 rounded-2xl font-bold shadow-lg 
              ${variant === "destructive" ? "bg-rose-600 hover:bg-rose-700 shadow-rose-200" : 
                variant === "warning" ? "bg-amber-600 hover:bg-amber-700 shadow-amber-200" : 
                "bg-teal-600 hover:bg-teal-700 shadow-teal-200"}`}
          >
            {confirmText}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
