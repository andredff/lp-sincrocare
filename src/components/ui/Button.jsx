import { Icon } from "./Icon";
import { cn } from "../../lib/cn";

export function Button({ children, variant = "primary", className = "", icon = true, href }) {
  const hasStandaloneHidden = /(^|\s)hidden(\s|$)/.test(className);
  const displayClass = hasStandaloneHidden ? "" : "inline-flex";
  const base = "group h-12 items-center justify-center whitespace-nowrap rounded-full px-7 text-[13px] font-semibold tracking-[-0.005em] transition duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sage)] focus-visible:ring-offset-2";
  const variants = {
    primary: "bg-[var(--sage)] text-white shadow-[0_12px_28px_rgba(76,94,82,0.22)] hover:bg-[var(--sage-dark)]",
    secondary: "border border-[var(--line-strong)] bg-white/80 text-[var(--ink)] shadow-[0_10px_24px_rgba(39,47,43,0.05)] hover:border-[var(--sage-line)] hover:text-[var(--sage-dark)]",
  };

  const Component = href ? "a" : "button";
  const actionProps = href ? { href } : { type: "button" };

  return (
    <Component className={cn(displayClass, base, variants[variant], className)} {...actionProps}>
      <span>{children}</span>
      {icon ? (
        <span className="ml-3 grid h-5 w-5 place-items-center rounded-full bg-white/14 transition group-hover:translate-x-0.5">
          <Icon name="arrow" className="h-3.5 w-3.5" strokeWidth={2.1} />
        </span>
      ) : null}
    </Component>
  );
}
