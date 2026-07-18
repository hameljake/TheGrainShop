interface LoadingIndicatorProps {
  label?: string;
  className?: string;
}

export function LoadingIndicator({
  label = "Loading",
  className = "",
}: LoadingIndicatorProps) {
  return (
    <div
      className={`flex items-center gap-3 text-grain-muted ${className}`}
      role="status"
      aria-live="polite"
    >
      <span className="relative flex h-4 w-4">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-grain-warm/40" />
        <span className="relative inline-flex h-4 w-4 rounded-full bg-grain-accent/60" />
      </span>
      <span className="text-sm">{label}</span>
    </div>
  );
}
