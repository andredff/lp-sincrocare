import { motion, useReducedMotion } from "framer-motion";
import { problemConsequences } from "../../data/landing-content";
import { revealContainer, revealItem } from "../../constants/motion";
import { Container } from "../layout/Container";
import { Section } from "../layout/Section";
import { CareOrbitGraphic } from "../visuals/CareOrbitGraphic";
import { Icon } from "../ui/Icon";
import { SectionHeader } from "../ui/SectionHeader";

export function ProblemSection() {
  const reduceMotion = useReducedMotion();

  return (
    <Section id="insights">
      <Container>
        <motion.div
          variants={revealContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.22 }}
          className="grid items-center gap-8 lg:grid-cols-[0.78fr_1.56fr_.78fr]"
        >
          <motion.div variants={revealItem}>
            <SectionHeader
              eyebrow="O problema"
              title="Quando o cuidado fica fragmentado, informações importantes se perdem."
              copy="Registros espalhados em conversas, cadernos e aplicativos diferentes geram ruído, decisões reativas e dificultam a prevenção de crises."
              align="left"
            />
          </motion.div>
          <CareOrbitGraphic reduceMotion={reduceMotion} />
          <motion.div variants={revealItem} className="rounded-[12px] border border-[var(--clay-line)] bg-[var(--peach)] p-6 md:p-7">
            <h3 className="mb-5 text-[15px] font-semibold text-[var(--ink)]">Consequências</h3>
            <div className="space-y-5">
              {problemConsequences.map((item) => (
                <div key={item.text} className="flex gap-3 text-[12px] leading-[1.45] text-[var(--ink-soft)]">
                  <Icon name={item.icon} className="mt-0.5 h-4 w-4 shrink-0 text-[var(--sage-dark)]" />
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </Section>
  );
}
