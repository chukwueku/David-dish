
import { cn } from "@/lib/utils";

export function EcoLearnLogo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <svg
        width="40"
        height="40"
        viewBox="0 0 100 100"
        className="text-primary"
      >
        <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="5" />
        
        {/* Bars */}
        <rect x="25" y="60" width="10" height="20" fill="hsl(var(--secondary))" className="animate-grow-bar" style={{ animationDelay: '0s' }}/>
        <rect x="40" y="50" width="10" height="30" fill="hsl(var(--primary))" className="animate-grow-bar" style={{ animationDelay: '0.2s' }} />
        <rect x="55" y="40" width="10" height="40" fill="hsl(var(--secondary))" className="animate-grow-bar" style={{ animationDelay: '0.4s' }} />
        <rect x="70" y="30" width="10" height="50" fill="hsl(var(--primary))" className="animate-grow-bar" style={{ animationDelay: '0.6s' }} />

        {/* Line graph */}
        <polyline
          points="20,70 45,45 60,55 85,25"
          fill="none"
          stroke="hsl(var(--accent))"
          strokeWidth="5"
          className="animate-draw-line"
          style={{ animationDelay: '0.8s' }}
        />
        <path d="M 80 25 L 85 25 L 82 20 L 85 25 L 82 30 L 85 25" fill="hsl(var(--accent))" className="animate-draw-line" style={{ animationDelay: '0.8s' }}/>
      </svg>
      <span className="text-xl font-bold">
        EcoLearn
      </span>
    </div>
  );
}
