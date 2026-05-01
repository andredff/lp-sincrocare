import { brand } from "../constants/brand";
import { contactAudiences, contactChannels, contactHero, contactReasons } from "../data/contact-content";
import { Footer } from "../components/layout/Footer";
import { Header } from "../components/layout/Header";
import { LandingShell } from "../components/layout/LandingShell";
import { Container } from "../components/layout/Container";
import { Section } from "../components/layout/Section";
import { Button } from "../components/ui/Button";
import { Icon } from "../components/ui/Icon";
import { SectionHeader } from "../components/ui/SectionHeader";
import { SensoryMapSvg } from "../components/visuals/SensoryMapSvg";

export function ContactPage() {
  return (
    <LandingShell>
      <Header ctaLabel={brand.ctaLabel} />

      <section className="border-b border-[var(--line)] px-5 pb-12 pt-4 md:px-10 md:pb-16 lg:px-0">
        <Container className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.085em] text-[var(--muted-strong)]">
              {contactHero.eyebrow}
            </p>
            <h1 className="sincro-display max-w-[720px] text-[36px] font-normal leading-[1.08] text-[var(--ink)] md:text-[56px]">
              {contactHero.title}
            </h1>
            <p className="mt-6 max-w-[610px] text-[16px] leading-[1.78] text-[var(--ink-soft)]">
              {contactHero.copy}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="mailto:contato@sincrocare.com">Enviar e-mail</Button>
              <Button href="/" variant="secondary" icon={false}>
                Voltar para início
              </Button>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[16px] border border-[var(--line)] bg-white p-5 shadow-[0_22px_70px_rgba(41,47,44,0.08)]">
            <div className="aspect-[10/7] rounded-[12px] bg-[var(--paper)] p-5">
              <SensoryMapSvg />
            </div>
            <div className="mt-4 rounded-[12px] border border-[var(--sage-line)] bg-[var(--sage-wash)] px-5 py-4">
              <p className="text-[12px] font-semibold text-[var(--sage-dark)]">Atendimento humanizado</p>
              <p className="mt-2 text-[12px] leading-[1.6] text-[var(--ink-soft)]">
                Conte um pouco sobre sua rede de cuidado para que a conversa comece com contexto.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <Section>
        <Container>
          <SectionHeader
            eyebrow="Canais"
            title="Escolha o melhor caminho para falar conosco."
            copy="A equipe SincroCare pode apoiar dúvidas sobre demonstração, parceria, recursos e privacidade."
          />
          <div className="grid gap-5 md:grid-cols-3">
            {contactChannels.map((channel) => (
              <a
                key={channel.title}
                href={channel.href}
                className="rounded-[10px] border border-[var(--line)] bg-white px-6 py-7 shadow-[0_16px_40px_rgba(41,47,44,0.045)] transition hover:border-[var(--sage-line)] hover:text-[var(--sage-dark)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sage)] focus-visible:ring-offset-2"
              >
                <div className="mb-5 grid h-10 w-10 place-items-center rounded-[8px] border border-[var(--sage-line)] bg-[var(--sage-wash)] text-[var(--sage-dark)]">
                  <Icon name={channel.icon} className="h-5 w-5" />
                </div>
                <h2 className="text-[16px] font-semibold text-[var(--ink)]">{channel.title}</h2>
                <p className="mt-3 text-[13px] leading-[1.65] text-[var(--muted)]">{channel.value}</p>
              </a>
            ))}
          </div>
        </Container>
      </Section>

      <section className="px-5 py-8 md:px-10 lg:px-12">
        <div className="mx-auto grid max-w-[1328px] gap-8 rounded-[14px] border border-[var(--line)] bg-white px-6 py-8 shadow-[0_18px_60px_rgba(41,47,44,0.045)] md:px-10 lg:grid-cols-[0.74fr_1.26fr]">
          <div>
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.085em] text-[var(--muted-strong)]">
              Mensagem
            </p>
            <h2 className="sincro-display text-[28px] leading-[1.18] text-[var(--ink)] md:text-[36px]">
              Ajude-nos a entender o seu contexto.
            </h2>
            <p className="mt-4 max-w-[420px] text-[13px] leading-[1.7] text-[var(--muted)]">
              Este formulário é uma prévia visual. Para enviar sua mensagem agora, use o e-mail ou telefone indicados acima.
            </p>
          </div>

          <form className="grid gap-4" aria-label="Formulário de contato visual">
            <div className="grid gap-4 md:grid-cols-2">
              <label className="grid gap-2 text-[12px] font-medium text-[var(--ink-soft)]">
                Nome
                <input className="h-12 rounded-[10px] border border-[var(--line)] bg-[var(--paper)] px-4 text-[13px] outline-none transition focus:border-[var(--sage)]" placeholder="Seu nome" type="text" />
              </label>
              <label className="grid gap-2 text-[12px] font-medium text-[var(--ink-soft)]">
                E-mail
                <input className="h-12 rounded-[10px] border border-[var(--line)] bg-[var(--paper)] px-4 text-[13px] outline-none transition focus:border-[var(--sage)]" placeholder="seu@email.com" type="email" />
              </label>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="grid gap-2 text-[12px] font-medium text-[var(--ink-soft)]">
                Perfil
                <select className="h-12 rounded-[10px] border border-[var(--line)] bg-[var(--paper)] px-4 text-[13px] outline-none transition focus:border-[var(--sage)]">
                  {contactAudiences.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>
              <label className="grid gap-2 text-[12px] font-medium text-[var(--ink-soft)]">
                Motivo
                <select className="h-12 rounded-[10px] border border-[var(--line)] bg-[var(--paper)] px-4 text-[13px] outline-none transition focus:border-[var(--sage)]">
                  {contactReasons.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>
            </div>

            <label className="grid gap-2 text-[12px] font-medium text-[var(--ink-soft)]">
              Mensagem
              <textarea className="min-h-[130px] rounded-[10px] border border-[var(--line)] bg-[var(--paper)] px-4 py-3 text-[13px] outline-none transition focus:border-[var(--sage)]" placeholder="Conte brevemente como podemos ajudar." />
            </label>
          </form>
        </div>
      </section>

      <Footer />
    </LandingShell>
  );
}
