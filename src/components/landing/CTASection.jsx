import { motion } from "framer-motion";
import { revealContainer, revealItem } from "../../constants/motion";
import { ChildVisual } from "../visuals/ChildVisual";
import { Button } from "../ui/Button";
import { Icon } from "../ui/Icon";

export function CTASection({ ctaLabel }) {
  return (
    <section className="px-5 pb-10 md:px-10 lg:px-12">
      <motion.div
        variants={revealContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.24 }}
        className="mx-auto grid max-w-[1328px] overflow-hidden rounded-[14px] border border-[var(--line)] bg-white shadow-[0_18px_60px_rgba(41,47,44,0.045)] lg:grid-cols-[.55fr_1fr_.44fr]"
      >
        <ChildVisual />
        <motion.div variants={revealItem} className="flex items-center px-6 py-8 md:px-14 md:py-9">
          <div>
            <h2 className="sincro-display max-w-[470px] text-[28px] leading-[1.2] text-[var(--ink)] md:text-[36px]">
              Transforme registros diários em inteligência prática para o cuidado.
            </h2>
            <p className="mt-4 max-w-[520px] text-[13px] leading-[1.72] text-[var(--muted)]">
              Solicite uma demonstração e descubra como a SincroCare pode apoiar sua família ou instituição.
            </p>
          </div>
        </motion.div>
        <motion.div variants={revealItem} className="flex flex-col items-start justify-center gap-4 px-6 py-8 md:px-8 lg:items-center">
          <Button className="w-full sm:w-auto" href="#contato">{ctaLabel}</Button>
          <p className="flex items-center gap-2 text-[11px] text-[var(--muted)]">
            <Icon name="heartHand" className="h-4 w-4 text-[var(--sage)]" /> Atendimento humanizado e acolhedor
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
