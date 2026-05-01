import { motion, useReducedMotion } from "framer-motion";
import heroDevicesImage from "../../assets/sincrocare-hero-devices.png";
import { heroContent, routineItems } from "../../data/landing-content";
import { revealContainer, revealItem } from "../../constants/motion";
import { toneClass } from "../../constants/tone";
import { Button } from "../ui/Button";
import { Icon } from "../ui/Icon";

function HeroDevices() {
  const reduceMotion = useReducedMotion();
  const floatTransition = reduceMotion ? {} : { duration: 5, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" };

  return (
    <div className="relative min-h-[285px] w-full sm:min-h-[340px] md:min-h-[410px]">
      <div className="sincro-aurora absolute -right-20 top-2 h-[300px] w-[420px] opacity-60 sm:-right-10 sm:h-[360px] sm:w-[560px] sm:opacity-70" />
      <motion.div
        animate={reduceMotion ? {} : { y: [-3, 5, -3], rotate: [-0.2, 0.18, -0.2] }}
        transition={floatTransition}
        className="absolute right-[-10px] top-[18px] w-[92%] max-w-[620px] sm:right-0 sm:top-[22px] sm:w-[88%] lg:w-[96%]"
      >
        <img
          src={heroDevicesImage}
          alt="Prévia da plataforma SincroCare em laptop e celular"
          className="h-auto w-full rounded-[18px] object-contain shadow-[0_28px_70px_rgba(31,36,33,0.12)]"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          width="1240"
          height="780"
        />
      </motion.div>
    </div>
  );
}

function HeroMobilePreview() {
  return (
    <div className="mt-7 rounded-[16px] border border-[var(--line)] bg-white p-4 shadow-[0_18px_50px_rgba(41,47,44,0.08)]">
      <div className="mb-4 flex items-start justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--muted-strong)]">Pedro hoje</p>
          <h3 className="mt-1 text-[22px] font-semibold text-[var(--ink)]">Calmo</h3>
        </div>
        <div className="grid h-11 w-11 place-items-center rounded-full bg-[var(--sage-wash)] text-[var(--sage-dark)]">
          <Icon name="trend" className="h-5 w-5" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {[["Sono", "Dormiu bem", "moon"], ["Escola", "Dia positivo", "school"]].map(([label, value, icon]) => (
          <div key={label} className="rounded-[11px] border border-[var(--line)] bg-[var(--screen)] p-3">
            <Icon name={icon} className="mb-2 h-4 w-4 text-[var(--sage)]" />
            <p className="text-[10px] text-[var(--muted)]">{label}</p>
            <p className="mt-1 text-[12px] font-semibold text-[var(--ink)]">{value}</p>
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-[11px] border border-[var(--clay-line)] bg-[var(--peach)] p-3">
        <p className="flex items-center gap-2 text-[11px] font-semibold text-[var(--clay)]">
          <Icon name="alert" className="h-4 w-4" /> Alerta preventivo
        </p>
        <p className="mt-2 text-[12px] leading-[1.5] text-[var(--ink-soft)]">Mudança de rotina detectada. Ajuste simples recomendado antes da tarde.</p>
      </div>
    </div>
  );
}

function RoutineStrip() {
  return (
    <motion.div variants={revealContainer} className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
      {routineItems.map((item) => (
        <motion.div
          key={item.label}
          variants={revealItem}
          whileHover={{ y: -3, scale: 1.015 }}
          className="flex h-[70px] items-center justify-center rounded-[9px] border border-[var(--line)] bg-white text-center shadow-[0_12px_30px_rgba(41,47,44,0.035)]"
        >
          <div>
            <Icon name={item.icon} className={"mx-auto mb-2 h-5 w-5 " + toneClass[item.tone].split(" ")[0]} />
            <div className="text-[12px] font-medium text-[var(--ink)]">{item.label}</div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}

export function HeroSection({ ctaLabel }) {
  return (
    <motion.section
      id="inicio"
      variants={revealContainer}
      initial="hidden"
      animate="show"
      className="relative border-b border-[var(--line)] px-5 pb-9 pt-2 md:px-10 md:pb-10 lg:px-0"
    >
      <div className="mx-auto grid max-w-[1248px] items-center gap-10 lg:grid-cols-[0.96fr_1.04fr]">
        <div className="relative z-10">
          <motion.h1 variants={revealItem} className="sincro-display max-w-[640px] text-[31px] font-normal leading-[1.12] text-[var(--ink)] min-[390px]:text-[34px] sm:text-[43px] md:text-[52px] md:leading-[1.08] xl:text-[54px]">
            {heroContent.title.map((line) => (
              <span key={line}>{line}<br /></span>
            ))}
          </motion.h1>
          <motion.p variants={revealItem} className="mt-5 max-w-[520px] text-[15px] leading-[1.7] text-[var(--ink-soft)] md:mt-6 md:text-[17px]">
            {heroContent.copy}
          </motion.p>
          <motion.div variants={revealItem} className="mt-6 grid gap-3 sm:flex sm:flex-wrap sm:gap-4 md:mt-7">
            <Button className="w-full sm:w-auto" href="#contato">{ctaLabel}</Button>
            <Button variant="secondary" icon={false} className="w-full sm:w-auto" href="#como-funciona">
              Conhecer a plataforma
            </Button>
          </motion.div>
          <motion.div variants={revealItem} className="sm:hidden">
            <HeroMobilePreview />
          </motion.div>
        </div>
        <motion.div variants={revealItem} className="hidden sm:block">
          <HeroDevices />
        </motion.div>
      </div>
      <div className="mx-auto max-w-[1248px]">
        <RoutineStrip />
      </div>
    </motion.section>
  );
}
