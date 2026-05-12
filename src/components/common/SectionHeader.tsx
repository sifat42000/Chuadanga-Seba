import { cn } from "@/src/lib/utils";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
  className?: string;
}

export default function SectionHeader({ 
  title, 
  subtitle, 
  align = "left", 
  className 
}: SectionHeaderProps) {
  return (
    <div className={cn(
      "mb-10",
      align === "center" && "text-center",
      align === "right" && "text-right",
      className
    )}>
      <h2 className="text-2xl md:text-3xl font-bold text-slate-900 leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-slate-500 font-medium max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
      <div className={cn(
        "h-1.5 w-16 bg-teal-500 mt-4 rounded-full shadow-sm shadow-teal-500/20",
        align === "center" && "mx-auto",
        align === "right" && "ml-auto"
      )}></div>
    </div>
  );
}
