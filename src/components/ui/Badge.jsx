import { cn } from "../../lib/cn";

export function Badge({ children, className }) {
  return (
    <span className={cn("inline-flex items-center rounded-full border border-[var(--sage-line)] bg-[var(--sage-wash)] px-3 py-1 text-[11px] font-semibold text-[var(--sage-dark)]", className)}>
      {children}
    </span>
  );
}
