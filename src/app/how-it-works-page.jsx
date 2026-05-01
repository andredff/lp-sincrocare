import { brand } from "../constants/brand";
import { howItWorksHero, howItWorksSteps, platformFlow, routineSignals } from "../data/how-it-works-content";
import { Footer } from "../components/layout/Footer";
import { Header } from "../components/layout/Header";
import { LandingShell } from "../components/layout/LandingShell";
import { Container } from "../components/layout/Container";
import { Section } from "../components/layout/Section";
import { AppMockup } from "../components/visuals/AppMockup";
import { Button } from "../components/ui/Button";
import { Icon } from "../components/ui/Icon";
import { SectionHeader } from "../components/ui/SectionHeader";

export function HowItWorksPage() {
  return (
    <LandingShell>
      <Header ctaLabel={brand.ctaLabel} />

      <section className="border-b border-[var(--line)] px-5 pb-12 pt-4 md:px-10 md:pb-16 lg:px-0">
        <Container className="grid items-center gap-10 lg:grid-cols-[0.86fr_1.14fr]">
          <div>
            <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.085em] text-[var(--muted-strong)]">
              {howItWorksHero.eyebrow}
            </p>
            <h1 className="sincro-display max-w-[720px] text-[36px] font-normal leading-[1.08] text-[var(--ink)] md:text-[56px]">
              {howItWorksHero.title}
            </h1>
            <p className="mt-6 max-w-[610px] text-[16px] leading-[1.78] text-[var(--ink-soft)]">
              {howItWorksHero.copy}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/#contato">Conhecer a plataforma</Button>
              <Button href="/" variant="secondary" icon={false}>
                Voltar para início
              </Button>
            </div>
          </div>

          <AppMockup />
        </Container>
      </section>

      <Section>
        <Container>
          <SectionHeader
            eyebrow="Jornada"
            title="Quatro passos para sincronizar o cuidado."
            copy="A experiência foi desenhada para caber na rotina de quem cuida e transformar pequenas observações em contexto útil."
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {howItWorksSteps.map((step) => (
              <article key={step.title} className="rounded-[10px] border border-[var(--line)] bg-white px-6 py-7 shadow-[0_16px_40px_rgba(41,47,44,0.045)]">
                <div className="mb-6 flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-[8px] border border-[var(--sage-line)] bg-[var(--sage-wash)] text-[var(--sage-dark)]">
                    <Icon name={step.icon} className="h-5 w-5" />
                  </span>
                  <span className="text-[34px] font-semibold leading-none text-[var(--almond,#EAE0D5)]">{step.label}</span>
                </div>
                <h2 className="text-[16px] font-semibold text-[var(--ink)]">{step.title}</h2>
                <p className="mt-4 text-[13px] leading-[1.7] text-[var(--muted)]">{step.copy}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container className="grid items-start gap-10 lg:grid-cols-[0.74fr_1.26fr]">
          <SectionHeader
            eyebrow="O que pode ser acompanhado"
            title="Sinais cotidianos que ajudam a entender padrões."
            copy="A plataforma não exige registros complexos. Ela reúne pequenos sinais que, vistos em conjunto, contam melhor a história da rotina."
            align="left"
          />
          <div className="grid gap-3 sm:grid-cols-2">
            {routineSignals.map((signal) => (
              <div key={signal} className="flex items-center gap-3 rounded-[9px] border border-[var(--line)] bg-white px-4 py-3 text-[13px] text-[var(--ink-soft)] shadow-[0_12px_28px_rgba(41,47,44,0.035)]">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[var(--clay-wash)] text-[var(--clay)]">
                  <Icon name="activity" className="h-4 w-4" />
                </span>
                {signal}
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <section className="px-5 py-8 md:px-10 lg:px-12">
        <div className="mx-auto grid max-w-[1328px] gap-8 rounded-[14px] border border-[var(--line)] bg-white px-6 py-8 shadow-[0_18px_60px_rgba(41,47,44,0.045)] md:px-10 lg:grid-cols-[0.72fr_1.28fr]">
          <div>
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.085em] text-[var(--muted-strong)]">
              Do ruído ao sinal
            </p>
            <h2 className="sincro-display text-[28px] leading-[1.18] text-[var(--ink)] md:text-[36px]">
              Menos informação perdida. Mais decisão com contexto.
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {platformFlow.map((item) => (
              <article key={item.title} className="rounded-[10px] border border-[var(--line)] bg-[var(--paper)] p-5">
                <h3 className="text-[14px] font-semibold text-[var(--ink)]">{item.title}</h3>
                <p className="mt-3 text-[12px] leading-[1.65] text-[var(--muted)]">{item.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </LandingShell>
  );
}
