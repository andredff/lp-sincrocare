import { faqItems } from "../../data/faq";
import { Container } from "../layout/Container";
import { Section } from "../layout/Section";
import { SectionHeader } from "../ui/SectionHeader";

export function FAQSection() {
  return (
    <Section>
      <Container>
        <SectionHeader eyebrow="Perguntas frequentes" copy="Respostas simples para começar com tranquilidade." />
        <div className="mx-auto grid max-w-[900px] gap-4 md:grid-cols-3">
          {faqItems.map((item) => (
            <article key={item.question} className="rounded-[10px] border border-[var(--line)] bg-white px-5 py-6 shadow-[0_14px_34px_rgba(41,47,44,0.035)]">
              <h3 className="text-[13px] font-semibold leading-[1.35] text-[var(--ink)]">{item.question}</h3>
              <p className="mt-3 text-[12px] leading-[1.65] text-[var(--muted)]">{item.answer}</p>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
