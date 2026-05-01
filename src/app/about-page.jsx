import childImage from "../assets/sincrocare-child.png";
import { brand } from "../constants/brand";
import { aboutHero, aboutPrinciples, aboutTimeline, aboutValues } from "../data/about-content";
import { Footer } from "../components/layout/Footer";
import { Header } from "../components/layout/Header";
import { LandingShell } from "../components/layout/LandingShell";
import { Container } from "../components/layout/Container";
import { Section } from "../components/layout/Section";
import { Button } from "../components/ui/Button";
import { Icon } from "../components/ui/Icon";
import { SectionHeader } from "../components/ui/SectionHeader";
import { SensoryMapSvg } from "../components/visuals/SensoryMapSvg";

export function AboutPage() {
  return (
    <LandingShell>
      <Header ctaLabel={brand.ctaLabel} />

      <section className="border-b border-[var(--line)] px-5 pb-12 pt-4 md:px-10 md:pb-16 lg:px-0">
        <Container className="grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr]">
          <div>
            <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.085em] text-[var(--muted-strong)]">
              {aboutHero.eyebrow}
            </p>
            <h1 className="sincro-display max-w-[680px] text-[36px] font-normal leading-[1.08] text-[var(--ink)] md:text-[56px]">
              {aboutHero.title}
            </h1>
            <p className="mt-6 max-w-[590px] text-[16px] leading-[1.78] text-[var(--ink-soft)]">
              {aboutHero.copy}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/#contato">Falar com a SincroCare</Button>
              <Button href="/" variant="secondary" icon={false}>
                Voltar para início
              </Button>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[16px] border border-[var(--line)] bg-white p-4 shadow-[0_22px_70px_rgba(41,47,44,0.08)]">
            <img
              src={childImage}
              alt="Criança sorrindo em um contexto acolhedor"
              className="aspect-[4/3] w-full rounded-[12px] object-cover"
              loading="eager"
              decoding="async"
            />
            <div className="absolute inset-x-4 bottom-4 rounded-[12px] border border-white/70 bg-[var(--paper)]/88 p-4 shadow-[0_12px_34px_rgba(41,47,44,0.10)] backdrop-blur">
              <p className="text-[12px] font-semibold text-[var(--ink)]">Nossa intenção</p>
              <p className="mt-2 text-[12px] leading-[1.58] text-[var(--muted)]">
                Menos informações soltas. Mais presença, coordenação e cuidado preventivo.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <Section>
        <Container>
          <SectionHeader
            eyebrow="Por que existimos"
            title="Para que nenhuma informação importante fique perdida entre conversas, cadernos e urgências."
            copy="A rotina de uma criança pode revelar padrões valiosos. Quando esses sinais são registrados com cuidado e compartilhados com a rede certa, todos conseguem agir com mais serenidade."
          />
          <div className="grid gap-5 md:grid-cols-3">
            {aboutPrinciples.map((item) => (
              <article
                key={item.title}
                className="rounded-[10px] border border-[var(--line)] bg-white px-6 py-7 shadow-[0_16px_40px_rgba(41,47,44,0.045)]"
              >
                <h2 className="text-[16px] font-semibold text-[var(--ink)]">{item.title}</h2>
                <p className="mt-4 text-[13px] leading-[1.7] text-[var(--muted)]">{item.copy}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="aspect-[10/7] rounded-[14px] border border-[var(--line)] bg-white/70 p-5 shadow-[0_18px_60px_rgba(41,47,44,0.045)]">
            <SensoryMapSvg />
          </div>
          <div>
            <SectionHeader
              eyebrow="Nosso jeito de cuidar"
              title="Uma ponte entre rotina, contexto e prevenção."
              copy="Não tratamos tecnologia como protagonista. Ela é a camada silenciosa que ajuda a rede de cuidado a enxergar melhor, conversar melhor e decidir com mais segurança."
              align="left"
            />
            <div className="mt-7 grid gap-3">
              {aboutValues.map((value) => (
                <div key={value} className="flex items-center gap-3 rounded-[9px] border border-[var(--line)] bg-white px-4 py-3 text-[13px] text-[var(--ink-soft)]">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[var(--sage-wash)] text-[var(--sage-dark)]">
                    <Icon name="heartHand" className="h-4 w-4" />
                  </span>
                  {value}
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeader eyebrow="Como pensamos a jornada" copy="Da observação cotidiana à ação preventiva." />
          <div className="grid gap-5 lg:grid-cols-3">
            {aboutTimeline.map((item) => (
              <article key={item.label} className="rounded-[10px] border border-[var(--line)] bg-white p-6 shadow-[0_16px_40px_rgba(41,47,44,0.045)]">
                <span className="inline-flex rounded-full bg-[var(--almond,#EAE0D5)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--sage-dark)]">
                  {item.label}
                </span>
                <h2 className="mt-5 text-[17px] font-semibold text-[var(--ink)]">{item.title}</h2>
                <p className="mt-3 text-[13px] leading-[1.68] text-[var(--muted)]">{item.copy}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <section className="px-5 py-8 md:px-10 lg:px-12">
        <div className="mx-auto max-w-[1328px] rounded-[14px] border border-[var(--line)] bg-white px-6 py-8 shadow-[0_18px_60px_rgba(41,47,44,0.045)] md:px-10">
          <div>
            <h2 className="sincro-display text-[28px] leading-[1.18] text-[var(--ink)] md:text-[36px]">
              Cuidado mais coordenado começa com uma conversa.
            </h2>
            <p className="mt-3 max-w-[620px] text-[13px] leading-[1.7] text-[var(--muted)]">
              Conheça a SincroCare e veja como a plataforma pode apoiar famílias, escolas e profissionais.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </LandingShell>
  );
}
