import { motion, useReducedMotion } from "framer-motion";
import { wearableFeatures } from "../../data/landing-content";
import { revealContainer, revealItem } from "../../constants/motion";
import { BraceletVisual } from "../visuals/BraceletVisual";
import { Button } from "../ui/Button";
import { Icon } from "../ui/Icon";
import { SectionHeader } from "../ui/SectionHeader";

export function WearableSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="grid border-b border-[var(--line)] lg:grid-cols-[1.08fr_.92fr]" style={{ display: "none" }}>
      <BraceletVisual reduceMotion={reduceMotion} />
      <motion.div
        variants={revealContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.26 }}
        className="flex items-center px-5 py-10 md:px-10 md:py-14 lg:px-14"
      >
        <div className="max-w-[470px]">
          <motion.div variants={revealItem}>
            <SectionHeader
              eyebrow="Pulseira SincroCare"
              title="Identificação segura e conforto para o dia a dia."
              copy="A Pulseira SincroCare oferece identificação segura, resistente e confortável para crianças, com design discreto e material premium."
              align="left"
            />
          </motion.div>
          <motion.div variants={revealItem} className="mt-7 grid grid-cols-3 gap-4">
            {wearableFeatures.map((item) => (
              <div key={item.text} className="text-center">
                <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full border border-[var(--line)] bg-white text-[var(--sage-dark)]">
                  <Icon name={item.icon} className="h-5 w-5" />
                </div>
                <p className="text-[11px] leading-[1.35] text-[var(--muted)]">{item.text}</p>
              </div>
            ))}
          </motion.div>
          <motion.div variants={revealItem}>
            <Button className="mt-8 w-full sm:w-auto" href="#contato">Saiba mais sobre a pulseira</Button>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
