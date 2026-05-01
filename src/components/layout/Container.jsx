import { cn } from "../../lib/cn";

export function Container({ children, className }) {
  return <div className={cn("mx-auto w-full max-w-[1248px] px-5 md:px-10 lg:px-0", className)}>{children}</div>;
}
