import { motion } from "framer-motion";
import { audiences } from "../../data/landing-content";
import { revealContainer, revealItem } from "../../constants/motion";
import { toneClass } from "../../constants/tone";
import { Container } from "../layout/Container";
import { Section } from "../layout/Section";
import { Icon } from "../ui/Icon";
import { SectionHeader } from "../ui/SectionHeader";

function audienceIcon(name) {
  if (name === "Familiares") return "family";
  if (name === "Terapeutas") return "clipboard";
  if (name.includes("Escola")) return "school";
  return "message";
}

export function ForWhomSection() {
  return (
    <Section id="para-quem-e">
      <Container>
        <SectionHeader eyebrow="Para quem é" copy="Cada perfil tem acesso ao que realmente importa." />
        <motion.div
          variants={revealContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.18 }}
          className="grid gap-7 md:grid-cols-2 lg:grid-cols-4"
        >
          {audiences.map((item) => (
            <motion.div
              key={item.name}
              variants={revealItem}
              whileHover={{ y: -3, transition: { duration: 0.22 } }}
              className="rounded-[10px] border border-[var(--line)] bg-white px-6 py-7 text-center shadow-[0_16px_40px_rgba(41,47,44,0.045)] md:px-7"
            >
              <div className="relative mx-auto mb-4 h-[86px] w-[86px] overflow-visible rounded-full shadow-[0_12px_34px_rgba(41,47,44,0.14)]">
                <img src={item.avatar} alt={"Avatar de " + item.name} className="h-full w-full rounded-full object-cover" loading="lazy" />
                <span className={"absolute -bottom-1 -right-1 grid h-8 w-8 place-items-center rounded-full border-[3px] border-white " + toneClass[item.badge]}>
                  <Icon name={audienceIcon(item.name)} className="h-3.5 w-3.5" />
                </span>
              </div>
              <h3 className="text-[15px] font-semibold text-[var(--ink)]">{item.name}</h3>
              <p className="mx-auto mt-3 max-w-[210px] text-[12px] leading-[1.55] text-[var(--muted)]">{item.copy}</p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </Section>
  );
}
