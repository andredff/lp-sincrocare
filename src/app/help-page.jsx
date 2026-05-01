import { brand } from "../constants/brand";
import { helpHero, helpQuestions, helpTopics, supportChannels } from "../data/help-content";
import { Footer } from "../components/layout/Footer";
import { Header } from "../components/layout/Header";
import { LandingShell } from "../components/layout/LandingShell";
import { Container } from "../components/layout/Container";
import { Section } from "../components/layout/Section";
import { Button } from "../components/ui/Button";
import { Icon } from "../components/ui/Icon";
import { SectionHeader } from "../components/ui/SectionHeader";
import { SensoryMapSvg } from "../components/visuals/SensoryMapSvg";

export function HelpPage() {
  return (
    <LandingShell>
      <Header ctaLabel={brand.ctaLabel} />

      <section className="border-b border-[var(--line)] px-5 pb-12 pt-4 md:px-10 md:pb-16 lg:px-0">
        <Container className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.085em] text-[var(--muted-strong)]">
              {helpHero.eyebrow}
            </p>
            <h1 className="sincro-display max-w-[720px] text-[36px] font-normal leading-[1.08] text-[var(--ink)] md:text-[56px]">
              {helpHero.title}
            </h1>
            <p className="mt-6 max-w-[610px] text-[16px] leading-[1.78] text-[var(--ink-soft)]">
              {helpHero.copy}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/#contato">Falar com suporte</Button>
              <Button href="/" variant="secondary" icon={false}>
                Voltar para início
              </Button>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[16px] border border-[var(--line)] bg-white p-5 shadow-[0_22px_70px_rgba(41,47,44,0.08)]">
            <div className="aspect-[10/7] rounded-[12px] bg-[var(--paper)] p-5">
              <SensoryMapSvg />
            </div>
            <div className="mt-4 rounded-[12px] border border-[var(--clay-line)] bg-[var(--clay-wash)] px-5 py-4">
              <p className="text-[12px] font-semibold text-[var(--clay)]">Ajuda com contexto</p>
              <p className="mt-2 text-[12px] leading-[1.6] text-[var(--ink-soft)]">
                Orientações simples para que a tecnologia continue servindo ao cuidado, não o contrário.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <Section>
        <Container>
          <SectionHeader
            eyebrow="Guias rápidos"
            title="Comece pelo tipo de apoio que você precisa."
            copy="Cada tema foi pensado para responder dúvidas comuns sem linguagem técnica desnecessária."
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {helpTopics.map((topic) => (
              <article key={topic.title} className="rounded-[10px] border border-[var(--line)] bg-white px-6 py-7 shadow-[0_16px_40px_rgba(41,47,44,0.045)]">
                <div className="mb-5 grid h-10 w-10 place-items-center rounded-[8px] border border-[var(--sage-line)] bg-[var(--sage-wash)] text-[var(--sage-dark)]">
                  <Icon name={topic.icon} className="h-5 w-5" />
                </div>
                <h2 className="text-[16px] font-semibold text-[var(--ink)]">{topic.title}</h2>
                <p className="mt-4 text-[13px] leading-[1.7] text-[var(--muted)]">{topic.copy}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeader eyebrow="Perguntas frequentes" copy="Respostas diretas para dúvidas comuns sobre a SincroCare." />
          <div className="mx-auto grid max-w-[1040px] gap-4 md:grid-cols-2">
            {helpQuestions.map((item) => (
              <article key={item.question} className="rounded-[10px] border border-[var(--line)] bg-white px-5 py-6 shadow-[0_14px_34px_rgba(41,47,44,0.035)]">
                <h2 className="text-[14px] font-semibold leading-[1.35] text-[var(--ink)]">{item.question}</h2>
                <p className="mt-3 text-[12.5px] leading-[1.68] text-[var(--muted)]">{item.answer}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <section className="px-5 py-8 md:px-10 lg:px-12">
        <div className="mx-auto max-w-[1328px] rounded-[14px] border border-[var(--line)] bg-white px-6 py-8 shadow-[0_18px_60px_rgba(41,47,44,0.045)] md:px-10">
          <SectionHeader
            eyebrow="Canais de suporte"
            title="Ajuda para cada pessoa da rede."
            copy="A SincroCare apoia diferentes perfis envolvidos no cuidado, com dúvidas e necessidades próprias."
          />
          <div className="grid gap-5 md:grid-cols-3">
            {supportChannels.map((channel) => (
              <article key={channel.title} className="rounded-[10px] border border-[var(--line)] bg-[var(--paper)] p-6">
                <h2 className="text-[16px] font-semibold text-[var(--ink)]">{channel.title}</h2>
                <p className="mt-3 text-[13px] leading-[1.68] text-[var(--muted)]">{channel.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </LandingShell>
  );
}
