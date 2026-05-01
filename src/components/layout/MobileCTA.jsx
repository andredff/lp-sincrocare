import { Button } from "../ui/Button";
import { Icon } from "../ui/Icon";

export function MobileCTA({ ctaLabel }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--line)] bg-[var(--paper)]/92 px-4 pb-[calc(env(safe-area-inset-bottom)+12px)] pt-3 shadow-[0_-16px_44px_rgba(31,36,33,0.10)] backdrop-blur md:hidden">
      <div className="mx-auto flex max-w-[430px] items-center gap-3">
        <a
          href="#como-funciona"
          className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-[var(--line-strong)] bg-white text-[var(--sage-dark)] shadow-[0_8px_24px_rgba(41,47,44,0.07)]"
          aria-label="Conhecer a plataforma"
        >
          <Icon name="activity" className="h-5 w-5" />
        </a>
        <Button className="h-12 flex-1 px-5" href="#contato">
          {ctaLabel}
        </Button>
      </div>
    </div>
  );
}
