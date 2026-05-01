import { cn } from "../../lib/cn";

export function SectionHeader({ eyebrow, title, copy, align = "center", className }) {
  const isCenter = align === "center";
  return (
    <div className={cn(isCenter ? "mx-auto mb-8 max-w-2xl text-center" : "max-w-[350px]", className)}>
      {eyebrow ? <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.085em] text-[var(--muted-strong)]">{eyebrow}</p> : null}
      {title ? (
        <h2 className="font-serif text-[28px] font-medium leading-[1.1] tracking-[0px] text-[var(--ink)] md:text-[36px]">
          {title}
        </h2>
      ) : null}
      {copy ? <p className="mt-4 text-[14px] leading-[1.72] text-[var(--muted)]">{copy}</p> : null}
    </div>
  );
}
