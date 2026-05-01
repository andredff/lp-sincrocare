import { brand } from "../constants/brand";
import { privacyCommitments, privacyHero, privacyPrinciples, privacySections } from "../data/privacy-content";
import { Footer } from "../components/layout/Footer";
import { Header } from "../components/layout/Header";
import { LandingShell } from "../components/layout/LandingShell";
import { Container } from "../components/layout/Container";
import { Section } from "../components/layout/Section";
import { Button } from "../components/ui/Button";
import { Icon } from "../components/ui/Icon";
import { SectionHeader } from "../components/ui/SectionHeader";
import { SensoryMapSvg } from "../components/visuals/SensoryMapSvg";

export function PrivacyPage() {
  return (
    <LandingShell>
      <Header ctaLabel={brand.ctaLabel} />

      <section className="border-b border-[var(--line)] px-5 pb-12 pt-4 md:px-10 md:pb-16 lg:px-0">
        <Container className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.085em] text-[var(--muted-strong)]">
              {privacyHero.eyebrow}
            </p>
            <h1 className="sincro-display max-w-[700px] text-[36px] font-normal leading-[1.08] text-[var(--ink)] md:text-[56px]">
              {privacyHero.title}
            </h1>
            <p className="mt-6 max-w-[610px] text-[16px] leading-[1.78] text-[var(--ink-soft)]">
              {privacyHero.copy}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/#contato">Falar com a SincroCare</Button>
              <Button href="/" variant="secondary" icon={false}>
                Voltar para início
              </Button>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[16px] border border-[var(--line)] bg-white p-5 shadow-[0_22px_70px_rgba(41,47,44,0.08)]">
            <div className="aspect-[10/7] rounded-[12px] bg-[var(--paper)] p-5">
              <SensoryMapSvg />
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {["Acesso", "Contexto", "Confiança"].map((item) => (
                <div key={item} className="rounded-[9px] border border-[var(--line)] bg-white px-4 py-3 text-center">
                  <p className="text-[11px] font-semibold text-[var(--sage-dark)]">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <Section>
        <Container>
          <SectionHeader
            eyebrow="Princípios"
            title="Privacidade precisa ser compreensível, não escondida em letras pequenas."
            copy="A SincroCare lida com informações de cuidado. Por isso, cada decisão de produto deve proteger a criança, respeitar a família e orientar a rede autorizada."
          />
          <div className="grid gap-5 md:grid-cols-3">
            {privacyPrinciples.map((item) => (
              <article key={item.title} className="rounded-[10px] border border-[var(--line)] bg-white px-6 py-7 shadow-[0_16px_40px_rgba(41,47,44,0.045)]">
                <div className="mb-5 grid h-10 w-10 place-items-center rounded-[8px] border border-[var(--sage-line)] bg-[var(--sage-wash)] text-[var(--sage-dark)]">
                  <Icon name="lock" className="h-5 w-5" />
                </div>
                <h2 className="text-[16px] font-semibold text-[var(--ink)]">{item.title}</h2>
                <p className="mt-4 text-[13px] leading-[1.7] text-[var(--muted)]">{item.copy}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeader eyebrow="Política de privacidade" copy="Uma visão clara sobre o tipo de informação tratado e sua finalidade dentro da plataforma." />
          <div className="grid gap-5 lg:grid-cols-3">
            {privacySections.map((section) => (
              <article key={section.title} className="rounded-[10px] border border-[var(--line)] bg-white p-6 shadow-[0_16px_40px_rgba(41,47,44,0.045)]">
                <h2 className="text-[17px] font-semibold text-[var(--ink)]">{section.title}</h2>
                <ul className="mt-5 space-y-4">
                  {section.items.map((item) => (
                    <li key={item} className="flex gap-3 text-[13px] leading-[1.65] text-[var(--muted)]">
                      <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[var(--sage)] text-white">
                        <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden="true">
                          <path d="m2.3 6.2 2.2 2.1 5-5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
                        </svg>
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <section className="px-5 py-8 md:px-10 lg:px-12">
        <div className="mx-auto grid max-w-[1328px] gap-8 rounded-[14px] border border-[var(--line)] bg-white px-6 py-8 shadow-[0_18px_60px_rgba(41,47,44,0.045)] md:px-10 lg:grid-cols-[0.72fr_1.28fr]">
          <div>
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.085em] text-[var(--muted-strong)]">
              Compromissos
            </p>
            <h2 className="sincro-display text-[28px] leading-[1.18] text-[var(--ink)] md:text-[36px]">
              Segurança também é uma forma de acolhimento.
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {privacyCommitments.map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-[9px] border border-[var(--line)] bg-[var(--paper)] px-4 py-3 text-[13px] text-[var(--ink-soft)]">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[var(--sage-wash)] text-[var(--sage-dark)]">
                  <Icon name="shield" className="h-4 w-4" />
                </span>
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </LandingShell>
  );
}
