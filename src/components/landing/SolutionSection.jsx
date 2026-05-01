import { motion } from "framer-motion";
import { revealContainer, revealItem } from "../../constants/motion";
import { Container } from "../layout/Container";
import { Section } from "../layout/Section";
import { SensoryMapSvg } from "../visuals/SensoryMapSvg";
import { SectionHeader } from "../ui/SectionHeader";

export function SolutionSection() {
  return (
    <Section>
      <Container>
        <motion.div
          variants={revealContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.22 }}
          className="grid items-center gap-8 lg:grid-cols-[0.92fr_1.08fr]"
        >
          <motion.div variants={revealItem}>
            <SectionHeader
              eyebrow="A solução"
              title="Do ruído ao cuidado coordenado."
              copy="A SincroCare transforma registros diários em uma leitura compartilhada da rotina, aproximando quem cuida e ajudando a reconhecer sinais antes que virem crise."
              align="left"
            />
          </motion.div>
          <motion.div variants={revealItem} className="mx-auto aspect-[10/7] w-full max-w-[560px] rounded-[14px] border border-[var(--line)] bg-white/70 p-5 shadow-[0_18px_60px_rgba(41,47,44,0.045)]">
            <SensoryMapSvg />
          </motion.div>
        </motion.div>
      </Container>
    </Section>
  );
}
