import { BookOpenCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export function AppLogo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 text-sidebar-foreground", className)}>
      <BookOpenCheck className="h-6 w-6 text-sidebar-primary" />
      <span className="text-lg font-bold">
        EcoLearn Pro
      </span>
    </div>
  );
}
