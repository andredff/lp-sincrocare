import { cn } from "../../lib/cn";

export function Section({ children, id, className }) {
  return (
    <section id={id} className={cn("border-b border-[var(--line)] py-10 md:py-12", className)}>
      {children}
    </section>
  );
}
