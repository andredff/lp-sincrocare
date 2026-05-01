import { motion } from "framer-motion";
import { platformFeatures } from "../../data/landing-content";
import { revealContainer, revealItem } from "../../constants/motion";
import { AppMockup } from "../visuals/AppMockup";
import { Button } from "../ui/Button";
import { SectionHeader } from "../ui/SectionHeader";

export function InsightsSection() {
  return (
    <section className="border-b border-[var(--line)] px-5 py-10 md:px-10 md:py-12 lg:px-0">
      <motion.div
        variants={revealContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.16 }}
        className="mx-auto grid max-w-[1248px] items-start gap-9 lg:grid-cols-[.55fr_1.45fr]"
      >
        <motion.div variants={revealItem} className="lg:pt-12">
          <SectionHeader
            eyebrow="Plataforma SincroCare"
            title="Visualize o que importa. Decida com mais segurança."
            copy="Dashboards inteligentes que mostram o panorama completo do bem-estar da criança e apoiam decisões mais assertivas."
            align="left"
          />
          <ul className="mt-7 space-y-3">
            {platformFeatures.map((item) => (
              <li key={item} className="flex items-center gap-3 text-[13px] text-[var(--ink-soft)]">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-[var(--sage)] text-white">
                  <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden="true">
                    <path d="m2.3 6.2 2.2 2.1 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                {item}
              </li>
            ))}
          </ul>
          <Button className="mt-8 w-full sm:w-auto" href="#contato">Conhecer a plataforma</Button>
        </motion.div>
        <AppMockup />
      </motion.div>
    </section>
  );
}
