import { navItems } from "../../data/navigation";
import { Button } from "../ui/Button";
import { Logo } from "./Logo";

export function Header({ ctaLabel }) {
  const currentPath = window.location.pathname.replace(/\/$/, "") || "/";

  return (
    <header className="mx-auto flex w-full max-w-[1248px] items-center justify-between gap-4 px-5 py-5 md:px-10 md:py-8 lg:px-0">
      <Logo />
      <nav className="hidden items-center gap-9 lg:flex" aria-label="Navegação principal">
        {navItems.map((item, index) => (
          <a
            key={item.label}
            href={item.href}
            aria-current={item.href === currentPath || (currentPath === "/" && index === 0) ? "page" : undefined}
            className={
              "relative text-[12px] font-medium text-[var(--ink-soft)] transition hover:text-[var(--sage-dark)] focus-visible:text-[var(--sage-dark)] focus-visible:outline-none " +
              (item.href === currentPath || (currentPath === "/" && index === 0) ? "after:absolute after:-bottom-3 after:left-0 after:h-px after:w-full after:bg-[var(--sage)]" : "")
            }
          >
            {item.label}
          </a>
        ))}
      </nav>
      <Button className="hidden h-10 px-4 text-[11px] sm:inline-flex md:hidden" href="/contato">
        Começar
      </Button>
      <Button className="hidden h-11 px-6 text-[12px] md:inline-flex" href="/contato">{ctaLabel}</Button>
    </header>
  );
}
