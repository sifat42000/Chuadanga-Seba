import { Search } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Link } from "react-router-dom";

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  actionLink?: string;
}

export default function EmptyState({ 
  title, 
  description, 
  actionLabel, 
  onAction,
  actionLink
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center bg-white border border-dashed rounded-[2.5rem]">
      <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6">
        <Search className="w-10 h-10 text-slate-200" />
      </div>
      <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
      <p className="text-slate-500 max-w-sm mb-8 font-medium">{description}</p>
      {actionLabel && (
        <>
          {onAction ? (
            <Button onClick={onAction} variant="outline" className="h-12 px-8 rounded-xl font-bold">
              {actionLabel}
            </Button>
          ) : actionLink ? (
            <Button asChild variant="outline" className="h-12 px-8 rounded-xl font-bold">
              <Link to={actionLink}>{actionLabel}</Link>
            </Button>
          ) : null}
        </>
      )}
    </div>
  );
}
