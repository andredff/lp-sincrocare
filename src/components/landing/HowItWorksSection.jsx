import { motion } from "framer-motion";
import { steps } from "../../data/landing-content";
import { revealContainer } from "../../constants/motion";
import { Container } from "../layout/Container";
import { Section } from "../layout/Section";
import { FeatureCard } from "../ui/FeatureCard";
import { SectionHeader } from "../ui/SectionHeader";

export function HowItWorksSection() {
  return (
    <Section id="como-funciona">
      <Container>
        <SectionHeader eyebrow="Como funciona" copy="Uma plataforma simples. Um cuidado completo." />
        <motion.div
          variants={revealContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-7 md:grid-cols-2 lg:grid-cols-4"
        >
          {steps.map((step, index) => <FeatureCard key={step.title} {...step} delay={index * 60} />)}
        </motion.div>
      </Container>
    </Section>
  );
}
