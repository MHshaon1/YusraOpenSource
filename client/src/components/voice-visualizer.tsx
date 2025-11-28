import { cn } from "@/lib/utils";

interface VoiceVisualizerProps {
  isActive: boolean;
  className?: string;
}

export function VoiceVisualizer({ isActive, className }: VoiceVisualizerProps) {
  const bars = 12;

  return (
    <div className={cn("flex items-center justify-center gap-1 h-8", className)}>
      {Array.from({ length: bars }).map((_, i) => (
        <div
          key={i}
          className={cn(
            "w-1 bg-primary rounded-full transition-all duration-200",
            isActive ? "animate-waveform" : "h-1"
          )}
          style={{
            animationDelay: isActive ? `${i * 0.05}s` : "0s",
            height: isActive ? undefined : "4px",
          }}
        />
      ))}
    </div>
  );
}

interface StatusIndicatorProps {
  status: "idle" | "listening" | "thinking" | "speaking";
  className?: string;
}

export function StatusIndicator({ status, className }: StatusIndicatorProps) {
  const statusConfig = {
    idle: { label: "Ready", color: "bg-muted-foreground" },
    listening: { label: "Listening...", color: "bg-green-500" },
    thinking: { label: "Thinking...", color: "bg-primary" },
    speaking: { label: "Speaking...", color: "bg-blue-500" },
  };

  const config = statusConfig[status];

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted/50 text-sm",
        className
      )}
      data-testid={`status-indicator-${status}`}
    >
      <span
        className={cn(
          "w-2 h-2 rounded-full",
          config.color,
          status !== "idle" && "animate-pulse"
        )}
      />
      <span className="text-muted-foreground">{config.label}</span>
    </div>
  );
}
