import { motion } from "framer-motion";
import { benefits } from "../../data/landing-content";
import { revealContainer } from "../../constants/motion";
import { Container } from "../layout/Container";
import { Section } from "../layout/Section";
import { IconCard } from "../ui/IconCard";
import { SectionHeader } from "../ui/SectionHeader";

export function BenefitsSection() {
  return (
    <Section id="beneficios">
      <Container>
        <SectionHeader eyebrow="Benefícios" />
        <motion.div
          variants={revealContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.18 }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6"
        >
          {benefits.map((item) => <IconCard key={item.title} {...item} />)}
        </motion.div>
      </Container>
    </Section>
  );
}
