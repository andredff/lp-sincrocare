import { brand } from "../constants/brand";
import { dashboardFeatures, featureGroups, featureOutcomes, featuresHero } from "../data/features-content";
import { Footer } from "../components/layout/Footer";
import { Header } from "../components/layout/Header";
import { LandingShell } from "../components/layout/LandingShell";
import { Container } from "../components/layout/Container";
import { Section } from "../components/layout/Section";
import { AppMockup } from "../components/visuals/AppMockup";
import { Button } from "../components/ui/Button";
import { Icon } from "../components/ui/Icon";
import { SectionHeader } from "../components/ui/SectionHeader";

export function FeaturesPage() {
  return (
    <LandingShell>
      <Header ctaLabel={brand.ctaLabel} />

      <section className="border-b border-[var(--line)] px-5 pb-12 pt-4 md:px-10 md:pb-16 lg:px-0">
        <Container className="grid items-center gap-10 lg:grid-cols-[0.88fr_1.12fr]">
          <div>
            <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.085em] text-[var(--muted-strong)]">
              {featuresHero.eyebrow}
            </p>
            <h1 className="sincro-display max-w-[720px] text-[36px] font-normal leading-[1.08] text-[var(--ink)] md:text-[56px]">
              {featuresHero.title}
            </h1>
            <p className="mt-6 max-w-[610px] text-[16px] leading-[1.78] text-[var(--ink-soft)]">
              {featuresHero.copy}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/#contato">Conhecer recursos</Button>
              <Button href="/" variant="secondary" icon={false}>
                Voltar para início
              </Button>
            </div>
          </div>

          <div className="rounded-[16px] border border-[var(--line)] bg-white p-4 shadow-[0_22px_70px_rgba(41,47,44,0.08)]">
            <AppMockup />
          </div>
        </Container>
      </section>

      <Section>
        <Container>
          <SectionHeader
            eyebrow="Módulos principais"
            title="Recursos desenhados para reduzir ruído e aumentar contexto."
            copy="Cada módulo existe para deixar a rede mais alinhada, sem sobrecarregar quem cuida."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featureGroups.map((feature) => (
              <article key={feature.title} className="rounded-[10px] border border-[var(--line)] bg-white px-6 py-7 shadow-[0_16px_40px_rgba(41,47,44,0.045)]">
                <div className="mb-5 grid h-10 w-10 place-items-center rounded-[8px] border border-[var(--sage-line)] bg-[var(--sage-wash)] text-[var(--sage-dark)]">
                  <Icon name={feature.icon} className="h-5 w-5" />
                </div>
                <h2 className="text-[16px] font-semibold text-[var(--ink)]">{feature.title}</h2>
                <p className="mt-4 text-[13px] leading-[1.7] text-[var(--muted)]">{feature.copy}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container className="grid items-start gap-10 lg:grid-cols-[0.74fr_1.26fr]">
          <SectionHeader
            eyebrow="Painel da criança"
            title="Uma visão organizada do que acontece na rotina."
            copy="O painel reúne registros e sinais importantes para que a rede consiga entender o momento da criança sem depender de mensagens fragmentadas."
            align="left"
          />
          <div className="grid gap-3 sm:grid-cols-2">
            {dashboardFeatures.map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-[9px] border border-[var(--line)] bg-white px-4 py-3 text-[13px] text-[var(--ink-soft)] shadow-[0_12px_28px_rgba(41,47,44,0.035)]">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[var(--clay-wash)] text-[var(--clay)]">
                  <Icon name="bars" className="h-4 w-4" />
                </span>
                {item}
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <section className="px-5 py-8 md:px-10 lg:px-12">
        <div className="mx-auto max-w-[1328px] rounded-[14px] border border-[var(--line)] bg-white px-6 py-8 shadow-[0_18px_60px_rgba(41,47,44,0.045)] md:px-10">
          <SectionHeader
            eyebrow="Valor na prática"
            title="Cada perfil ganha clareza sem perder o cuidado humano."
            copy="A SincroCare aproxima as pessoas certas com informações úteis, em vez de criar mais uma camada de complexidade."
          />
          <div className="grid gap-5 md:grid-cols-3">
            {featureOutcomes.map((item) => (
              <article key={item.title} className="rounded-[10px] border border-[var(--line)] bg-[var(--paper)] p-6">
                <h2 className="text-[16px] font-semibold text-[var(--ink)]">{item.title}</h2>
                <p className="mt-3 text-[13px] leading-[1.68] text-[var(--muted)]">{item.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </LandingShell>
  );
}
