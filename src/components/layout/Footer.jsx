import { footerColumns } from "../../data/navigation";
import { Icon } from "../ui/Icon";
import { Logo } from "./Logo";

function SocialIcon({ name }) {
  const commonProps = {
    className: "h-4 w-4",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": true,
  };

  if (name === "instagram") {
    return (
      <svg {...commonProps}>
        <path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm0 2A3.8 3.8 0 0 0 4 7.8v8.4A3.8 3.8 0 0 0 7.8 20h8.4a3.8 3.8 0 0 0 3.8-3.8V7.8A3.8 3.8 0 0 0 16.2 4H7.8Zm8.6 2.1a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6ZM12 7.1a4.9 4.9 0 1 1 0 9.8 4.9 4.9 0 0 1 0-9.8Zm0 2a2.9 2.9 0 1 0 0 5.8 2.9 2.9 0 0 0 0-5.8Z" />
      </svg>
    );
  }

  return (
    <svg {...commonProps}>
      <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5ZM.42 8h4.12v15H.42V8Zm7.38 0h3.95v2.05h.06c.55-1.04 1.9-2.14 3.9-2.14 4.17 0 4.94 2.75 4.94 6.32V23h-4.12v-7.78c0-1.86-.03-4.24-2.58-4.24-2.59 0-2.99 2.02-2.99 4.1V23H7.8V8Z" />
    </svg>
  );
}

export function Footer() {
  const socialLinks = [
    { name: "instagram", label: "Instagram", href: "https://www.instagram.com/sincrocare", target: "_blank" },
    { name: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/sincrocare", target: "_blank" },
  ];

  return (
    <footer id="contato" className="border-t border-[var(--line)] px-5 py-10 md:px-10 lg:px-0">
      <div className="mx-auto grid max-w-[1248px] gap-10 lg:grid-cols-[1.1fr_3fr]">
        <div>
          <Logo />
          <div className="mt-7 flex gap-3 text-[var(--muted)]">
            {socialLinks.map((item) => {
              const isExternal = item.target === "_blank";
              return (
                <a
                  key={item.name}
                  href={item.href}
                  aria-label={item.label}
                  target={item.target}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className="grid h-8 w-8 place-items-center rounded-full border border-[var(--line)] text-[var(--muted)] transition hover:border-[var(--sage-line)] hover:text-[var(--sage-dark)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sage)] focus-visible:ring-offset-2"
                >
                  <SocialIcon name={item.name} />
                </a>
              );
            })}
          </div>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {footerColumns.map(({ title, links }) => (
            <div key={title}>
              <h3 className="mb-4 text-[12px] font-semibold text-[var(--ink)]">{title}</h3>
              <ul className="space-y-3">
                {links.map((link, index) => (
                  <li key={link.label} className="flex items-center gap-2 text-[11px] text-[var(--muted)]">
                    {title === "Contato" && index === 0 ? <Icon name="mail" className="h-3.5 w-3.5 text-[var(--sage)]" /> : null}
                    {title === "Contato" && index === 1 ? <Icon name="phone" className="h-3.5 w-3.5 text-[var(--sage)]" /> : null}
                    {title === "Contato" && index === 2 ? <Icon name="location" className="h-3.5 w-3.5 text-[var(--sage)]" /> : null}
                    {link.disabled ? (
                      <span className="cursor-default text-[var(--muted-light)]">
                        {link.label} <span className="text-[10px] italic">({link.note})</span>
                      </span>
                    ) : (
                      <a href={link.href} className="transition hover:text-[var(--sage-dark)]">{link.label}</a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <p className="mx-auto mt-9 max-w-[1248px] text-center text-[10px] text-[var(--muted-light)]">
        © 2024 SincroCare. Todos os direitos reservados.
      </p>
    </footer>
  );
}
