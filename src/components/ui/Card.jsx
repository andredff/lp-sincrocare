import { cn } from "../../lib/cn";

export function Card({ children, className }) {
  return (
    <div className={cn("rounded-[10px] border border-[var(--line)] bg-white shadow-[0_16px_40px_rgba(41,47,44,0.045)]", className)}>
      {children}
    </div>
  );
}
