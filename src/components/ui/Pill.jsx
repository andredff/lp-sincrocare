import { cn } from "../../lib/cn";

export function Pill({ children, className }) {
  return <span className={cn("rounded-full bg-white/80 px-3 py-1 text-[10px] font-medium text-[var(--muted)]", className)}>{children}</span>;
}
