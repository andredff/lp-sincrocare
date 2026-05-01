import React, { memo, useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import avatarEscola from "./src/assets/avatar-escola.png";
import avatarFamiliares from "./src/assets/avatar-familiares.png";
import avatarResponsavel from "./src/assets/avatar-responsavel.png";
import avatarTerapeuta from "./src/assets/avatar-terapeuta.png";
import braceletImage from "./src/assets/sincrocare-bracelet.png";
import botanicalCosmicImage from "./src/assets/sincrocare-botanical-cosmic.png";
import childImage from "./src/assets/sincrocare-child.png";
import heroDevicesImage from "./src/assets/sincrocare-hero-devices.png";

const navItems = ["Início", "Como Funciona", "Benefícios", "Para Quem É", "Insights", "Contato"];

const routineItems = [
  { icon: "smile", label: "Humor", tone: "warm" },
  { icon: "moon", label: "Sono", tone: "warm" },
  { icon: "food", label: "Alimentação", tone: "sage" },
  { icon: "school", label: "Escola", tone: "blue" },
  { icon: "calendar", label: "Consultas", tone: "neutral" },
  { icon: "activity", label: "Atividades", tone: "blue" },
  { icon: "message", label: "Mensagens", tone: "neutral" },
];

const steps = [
  {
    icon: "clipboard",
    title: "1. Registre a rotina",
    body: "Registre humor, sono, alimentação, atividades, terapias, escola e observações do dia a dia.",
    tone: "warm",
  },
  {
    icon: "family",
    title: "2. Conecte os envolvidos",
    body: "Convide família, terapeutas, escola e profissionais para acompanhar e contribuir juntos.",
    tone: "sage",
  },
  {
    icon: "bars",
    title: "3. Gere insights",
    body: "A plataforma organiza os dados e transforma em insights claros sobre padrões e tendências.",
    tone: "gold",
  },
  {
    icon: "shield",
    title: "4. Previna crises",
    body: "Com previsibilidade, todos agem antes, com mais segurança e acolhimento.",
    tone: "blue",
  },
];

const benefits = [
  ["family", "Cuidado mais sincronizado", "Todos alinhados na mesma jornada."],
  ["brain", "Menos decisões reativas", "Mais prevenção, menos improviso."],
  ["trend", "Mais clareza sobre padrões", "Entenda o que acontece e por quê."],
  ["chat", "Melhor comunicação entre os envolvidos", "Informações no lugar certo, na hora certa."],
  ["folder", "Histórico centralizado", "Tudo em um só lugar, seguro e acessível."],
  ["heartHand", "Apoio preventivo e acolhedor", "Cuidado que respeita o ritmo da criança."],
];

const audiences = [
  {
    name: "Responsáveis",
    copy: "Acompanhe o dia a dia do seu filho com mais confiança e tranquilidade.",
    badge: "blue",
    avatar: avatarResponsavel,
  },
  {
    name: "Terapeutas",
    copy: "Registre atendimentos, evoluções e compartilhe orientações de forma clara.",
    badge: "sage",
    avatar: avatarTerapeuta,
  },
  {
    name: "Escola / AT escolar",
    copy: "Acompanhe a rotina escolar e colabore com observações relevantes.",
    badge: "warm",
    avatar: avatarEscola,
  },
  {
    name: "Familiares",
    copy: "Participe do cuidado com informação e conexão, mesmo à distância.",
    badge: "sage",
    avatar: avatarFamiliares,
  },
];

const dashboardRows = [
  ["Sono", "Dormiu bem", "sage"],
  ["Alimentação", "Boa", "sage"],
  ["Atividades", "3 realizadas", "neutral"],
  ["Escola", "Dia positivo", "sage"],
  ["Humor geral", "Calmo", "sage"],
];

const records = [
  ["Terapia Ocupacional", "Hoje, 14:30", "Recebida"],
  ["Aula de Música", "Hoje, 16:00", "Hoje"],
  ["Observação da Escola", "Hoje, 10:45", "Nova"],
];

const problemActors = [
  {
    desktopClass: "sm:left-[58px] sm:top-[6px]",
    mobileOrder: 1,
    role: "Responsável",
    body: "Hoje ele acordou mais ansioso e sem apetite.",
    time: "06:12",
    avatar: avatarResponsavel,
    ring: "#c98562",
  },
  {
    desktopClass: "sm:right-[28px] sm:top-[36px]",
    mobileOrder: 2,
    role: "Escola",
    body: "Pedro teve dificuldade na transição após o recreio.",
    time: "10:45",
    avatar: avatarEscola,
    ring: "#9fb0c2",
  },
  {
    desktopClass: "sm:left-[14px] sm:bottom-[34px]",
    mobileOrder: 4,
    role: "Terapeuta",
    body: "Na terapia, apresentou agitação e baixa atenção.",
    time: "14:30",
    avatar: avatarTerapeuta,
    ring: "#d9a178",
  },
  {
    desktopClass: "sm:right-[62px] sm:bottom-[8px]",
    mobileOrder: 5,
    role: "Familiar",
    body: "Percebi que ele estava irritado à noite.",
    time: "20:15",
    avatar: avatarFamiliares,
    ring: "#d2aa86",
  },
];

const footerColumns = [
  ["Institucional", "Sobre nós", "Missão e valores", "Segurança e privacidade", "Blog"],
  ["Plataforma", "Como funciona", "Recursos", "Planos"],
  ["Suporte", "Central de ajuda", "Contato", "Política de privacidade", "Termos de uso"],
  ["Contato", "(81) 998460022", "Recife - PE"],
];

const toneClass = {
  sage: "text-[var(--sage)] bg-[var(--sage-wash)] border-[var(--sage-line)]",
  warm: "text-[var(--clay)] bg-[var(--clay-wash)] border-[var(--clay-line)]",
  blue: "text-[var(--blue)] bg-[var(--blue-wash)] border-[var(--blue-line)]",
  gold: "text-[var(--gold)] bg-[var(--gold-wash)] border-[var(--gold-line)]",
  neutral: "text-[var(--muted)] bg-white border-[var(--line)]",
};

const revealContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.06,
    },
  },
};

const revealItem = {
  hidden: { y: 12 },
  show: {
    y: 0,
    transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
  },
};

function Icon({ name, className = "h-5 w-5", strokeWidth = 1.8 }) {
  const common = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  const icons = {
    arrow: (
      <svg {...common}>
        <path d="M7 17 17 7" />
        <path d="M9 7h8v8" />
      </svg>
    ),
    smile: (
      <svg {...common}>
        <circle cx="12" cy="12" r="8" />
        <path d="M8.7 13.4c1.6 2 5 2 6.6 0" />
        <path d="M9 9.5h.1" />
        <path d="M15 9.5h.1" />
      </svg>
    ),
    moon: (
      <svg {...common}>
        <path d="M18 14.5A7 7 0 0 1 9.5 6a7.2 7.2 0 1 0 8.5 8.5Z" />
      </svg>
    ),
    food: (
      <svg {...common}>
        <path d="M7 4v16" />
        <path d="M5 4v5a2 2 0 0 0 4 0V4" />
        <path d="M15 4v16" />
        <path d="M15 4c2.4 1 3.8 3.1 3.8 6.1H15" />
      </svg>
    ),
    school: (
      <svg {...common}>
        <path d="m12 4 8 4.2-8 4.2-8-4.2L12 4Z" />
        <path d="M6.5 10.2V15c1.8 1.5 3.6 2.2 5.5 2.2s3.7-.7 5.5-2.2v-4.8" />
      </svg>
    ),
    calendar: (
      <svg {...common}>
        <rect x="5" y="6" width="14" height="13" rx="2" />
        <path d="M8 4v4" />
        <path d="M16 4v4" />
        <path d="M5 10h14" />
      </svg>
    ),
    activity: (
      <svg {...common}>
        <path d="M4 13h4l2-5 4 9 2-4h4" />
        <rect x="4" y="5" width="16" height="14" rx="3" opacity=".28" />
      </svg>
    ),
    message: (
      <svg {...common}>
        <path d="M5 6h14v9H9l-4 4V6Z" />
        <path d="M8.5 10h7" />
        <path d="M8.5 12.8h4" />
      </svg>
    ),
    clipboard: (
      <svg {...common}>
        <rect x="6" y="5" width="12" height="15" rx="2" />
        <path d="M9 5.5A3 3 0 0 1 12 3a3 3 0 0 1 3 2.5" />
        <path d="M9 10h6" />
        <path d="M9 14h4" />
      </svg>
    ),
    family: (
      <svg {...common}>
        <circle cx="9" cy="8" r="3" />
        <circle cx="16" cy="9" r="2.4" />
        <path d="M4.5 19c.5-3 2.2-5 4.5-5s4 2 4.5 5" />
        <path d="M13.7 15.2c2.2.2 3.6 1.6 4.1 3.8" />
      </svg>
    ),
    bars: (
      <svg {...common}>
        <path d="M5 19V9" />
        <path d="M10 19V5" />
        <path d="M15 19v-7" />
        <path d="M20 19V8" />
      </svg>
    ),
    shield: (
      <svg {...common}>
        <path d="M12 3 19 6v5.4c0 4-2.8 7.3-7 8.6-4.2-1.3-7-4.6-7-8.6V6l7-3Z" />
        <path d="m9 12 2 2 4-5" />
      </svg>
    ),
    brain: (
      <svg {...common}>
        <path d="M9 5.2a3 3 0 0 0-3 3c0 .6.2 1.2.5 1.7A3.7 3.7 0 0 0 6 16.6" />
        <path d="M15 5.2a3 3 0 0 1 3 3c0 .6-.2 1.2-.5 1.7a3.7 3.7 0 0 1 .5 6.7" />
        <path d="M9 5.2c0-1.2 1.3-2.2 3-2.2s3 1 3 2.2V19c0 1.1-1.3 2-3 2s-3-.9-3-2V5.2Z" />
        <path d="M9 12h6" />
      </svg>
    ),
    trend: (
      <svg {...common}>
        <path d="M4 17 9 12l3 3 7-8" />
        <path d="M15 7h4v4" />
      </svg>
    ),
    chat: (
      <svg {...common}>
        <path d="M7 15.5 4 19V6.5A2.5 2.5 0 0 1 6.5 4h8A2.5 2.5 0 0 1 17 6.5v6.5a2.5 2.5 0 0 1-2.5 2.5H7Z" />
        <path d="M17 9h1.5A1.5 1.5 0 0 1 20 10.5V18l-2.5-2.5" />
      </svg>
    ),
    folder: (
      <svg {...common}>
        <path d="M4 7.5h6l1.7 2H20v8A2.5 2.5 0 0 1 17.5 20h-11A2.5 2.5 0 0 1 4 17.5v-10Z" />
        <path d="M4 10h16" />
      </svg>
    ),
    heartHand: (
      <svg {...common}>
        <path d="M17.5 5.5a3 3 0 0 0-4.3 0L12 6.7l-1.2-1.2a3 3 0 1 0-4.3 4.2L12 15l5.5-5.3a3 3 0 0 0 0-4.2Z" />
        <path d="M4 18h5l3 2 4-2h4" />
      </svg>
    ),
    lock: (
      <svg {...common}>
        <rect x="6" y="10" width="12" height="10" rx="2" />
        <path d="M8.5 10V7.5a3.5 3.5 0 0 1 7 0V10" />
      </svg>
    ),
    droplet: (
      <svg {...common}>
        <path d="M12 3s6 6.4 6 10.2A6 6 0 0 1 6 13.2C6 9.4 12 3 12 3Z" />
      </svg>
    ),
    leaf: (
      <svg {...common}>
        <path d="M20 5c-7.8.2-12.8 4.3-14 12 7.2-.5 12-4.7 14-12Z" />
        <path d="M6 17c3.7-3.9 7.3-6.1 11-7" />
      </svg>
    ),
    bell: (
      <svg {...common}>
        <path d="M18 16H6l1.2-1.8V10a4.8 4.8 0 0 1 9.6 0v4.2L18 16Z" />
        <path d="M10 19h4" />
      </svg>
    ),
    alert: (
      <svg {...common}>
        <path d="m12 4 9 16H3L12 4Z" />
        <path d="M12 9v5" />
        <path d="M12 17h.1" />
      </svg>
    ),
    mail: (
      <svg {...common}>
        <rect x="4" y="6" width="16" height="12" rx="2" />
        <path d="m5 8 7 5 7-5" />
      </svg>
    ),
    phone: (
      <svg {...common}>
        <path d="M8 4h8l1 3-2.5 1.5a11 11 0 0 0 1 2.2 12 12 0 0 0 1.8 2l2.4-1.4 1.3 2.7c-.8 2-2.4 3.3-4.6 3.8-3.3-.7-6.1-2.6-8.4-5.9C5.7 9.4 4.9 6.7 5.6 4.6L8 4Z" />
      </svg>
    ),
    location: (
      <svg {...common}>
        <path d="M12 21s6-5.2 6-11a6 6 0 0 0-12 0c0 5.8 6 11 6 11Z" />
        <circle cx="12" cy="10" r="2" />
      </svg>
    ),
  };

  return icons[name] || icons.smile;
}

function Logo({ compact = false }) {
  return (
    <div className="flex items-center gap-3">
      <div className="relative h-14 w-12 shrink-0">
        <svg viewBox="0 0 58 64" className="h-full w-full" aria-hidden="true">
          <path
            d="M30.5 54c-12-5.2-19-13.5-19-23.3 0-7.2 4.7-13 11.1-13 4.1 0 7.3 2.1 9.3 5.1"
            fill="none"
            stroke="#d2a47f"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
          <path
            d="M31.1 54c11.8-5.2 18.5-13.7 18.5-23.2 0-7-4.5-12.8-10.8-12.8-4.5 0-8 2.6-9.8 6.3"
            fill="none"
            stroke="#7f9789"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
          <path d="M26 10c0 3.1-2.2 5.3-5.2 5.3S16 13 16 10s2.2-5.2 4.9-5.2S26 7 26 10Z" fill="#d2a47f" />
          <path d="M42 8.5c0 2.5-1.8 4.3-4.3 4.3s-4.2-1.8-4.2-4.3 1.8-4.2 4.2-4.2S42 6 42 8.5Z" fill="#7f9789" opacity=".55" />
          <path d="M31 34c-4.4-6.3-9.6-8.1-13.5-5.1 4.3 1.2 7.3 4.9 8.8 10.6" fill="#eef2ef" />
          <path d="M31 34c4.8-6.8 10-8.6 14-5.7-4.5 1.4-7.9 5.4-9.4 11.2" fill="#eef2ef" />
        </svg>
      </div>
      {!compact && (
        <div className="leading-none">
          <div className="font-serif text-[31px] font-medium tracking-[0px] text-[var(--ink)]">SincroCare</div>
          <div className="mt-1 text-[11px] font-medium tracking-[0.015em] text-[var(--muted)]">Juntos, a cada passo.</div>
        </div>
      )}
    </div>
  );
}

function Button({ children, variant = "primary", className = "", icon = true, href }) {
  const hasStandaloneHidden = /(^|\s)hidden(\s|$)/.test(className);
  const displayClass = hasStandaloneHidden ? "" : "inline-flex";
  const base =
    "group h-12 items-center justify-center whitespace-nowrap rounded-full px-7 text-[13px] font-semibold tracking-[-0.005em] transition duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sage)] focus-visible:ring-offset-2";
  const variants = {
    primary:
      "bg-[var(--sage)] text-white shadow-[0_12px_28px_rgba(76,94,82,0.22)] hover:bg-[var(--sage-dark)]",
    secondary:
      "border border-[var(--line-strong)] bg-white/80 text-[var(--ink)] shadow-[0_10px_24px_rgba(39,47,43,0.05)] hover:border-[var(--sage-line)] hover:text-[var(--sage-dark)]",
  };

  const Component = href ? "a" : "button";
  const actionProps = href ? { href } : { type: "button" };

  return (
    <Component className={`${displayClass} ${base} ${variants[variant]} ${className}`} {...actionProps}>
      <span>{children}</span>
      {icon && (
        <span className="ml-3 grid h-5 w-5 place-items-center rounded-full bg-white/14 transition group-hover:translate-x-0.5">
          <Icon name="arrow" className="h-3.5 w-3.5" strokeWidth={2.1} />
        </span>
      )}
    </Component>
  );
}

function SectionIntro({ eyebrow, title, copy, align = "center" }) {
  const isCenter = align === "center";
  return (
    <div className={isCenter ? "mx-auto mb-8 max-w-2xl text-center" : "max-w-[350px]"}>
      <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.085em] text-[var(--muted-strong)]">{eyebrow}</p>
      {title && (
        <h2 className="font-serif text-[28px] font-medium leading-[1.1] tracking-[0px] text-[var(--ink)] md:text-[36px]">
          {title}
        </h2>
      )}
      {copy && <p className="mt-4 text-[14px] leading-[1.72] text-[var(--muted)]">{copy}</p>}
    </div>
  );
}

const MetricCard = memo(function MetricCard({ icon, title, body, tone = "sage", delay = 0 }) {
  return (
    <motion.div
      variants={revealItem}
      whileHover={{ y: -4, transition: { duration: 0.24 } }}
      className="rounded-[9px] border border-[var(--line)] bg-white px-8 py-8 shadow-[0_18px_48px_rgba(41,47,44,0.05)]"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className={`mb-8 grid h-11 w-11 place-items-center rounded-[8px] border ${toneClass[tone]}`}>
        <Icon name={icon} className="h-[23px] w-[23px]" />
      </div>
      <h3 className="text-[16px] font-semibold leading-tight text-[var(--ink)]">{title}</h3>
      <p className="mt-4 text-[13px] leading-[1.68] text-[var(--muted)]">{body}</p>
    </motion.div>
  );
});

const SmallCard = memo(function SmallCard({ icon, title, body }) {
  return (
    <motion.div
      variants={revealItem}
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
      className="flex min-h-[140px] flex-col items-center justify-center rounded-[9px] border border-[var(--line)] bg-white px-5 py-6 text-center shadow-[0_16px_36px_rgba(41,47,44,0.045)]"
    >
      <Icon name={icon} className="mb-4 h-9 w-9 text-[var(--sage)]" strokeWidth={1.55} />
      <h3 className="max-w-[160px] text-[16px] font-semibold leading-[1.22] text-[var(--ink)]">{title}</h3>
      <p className="mt-3 text-[12.5px] leading-[1.55] text-[var(--muted)]">{body}</p>
    </motion.div>
  );
});

function HeroDevices({ reduceMotion }) {
  const floatTransition = reduceMotion
    ? {}
    : {
        duration: 5,
        repeat: Infinity,
        repeatType: "mirror",
        ease: "easeInOut",
      };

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
          fetchpriority="high"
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
        {[
          ["Sono", "Dormiu bem", "moon"],
          ["Escola", "Dia positivo", "school"],
        ].map(([label, value, icon]) => (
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
            <Icon name={item.icon} className={`mx-auto mb-2 h-5 w-5 ${toneClass[item.tone].split(" ")[0]}`} />
            <div className="text-[12px] font-medium text-[var(--ink)]">{item.label}</div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}

const brainSynapses = [
  { d: "M30 38 C38 30 48 28 56 32", delay: "0s",   dur: "3.4s" },
  { d: "M56 32 C64 36 70 44 68 54", delay: "0.4s", dur: "3.8s" },
  { d: "M68 54 C66 64 58 70 50 70", delay: "0.9s", dur: "3.6s" },
  { d: "M50 70 C40 70 30 64 28 54", delay: "1.3s", dur: "3.9s" },
  { d: "M28 54 C26 46 28 42 30 38", delay: "1.7s", dur: "3.5s" },
  { d: "M30 38 C40 46 52 50 68 54", delay: "0.2s", dur: "4.2s" },
  { d: "M56 32 C50 44 46 56 50 70", delay: "0.7s", dur: "4.0s" },
  { d: "M28 54 C42 50 54 46 56 32", delay: "1.1s", dur: "4.4s" },
];

const brainNeurons = [
  { cx: 30, cy: 38, r: 2.6, color: "#D4956A", delay: "0s"   },
  { cx: 56, cy: 32, r: 2.8, color: "#8DA399", delay: "0.5s" },
  { cx: 68, cy: 54, r: 2.4, color: "#D4956A", delay: "1.0s" },
  { cx: 50, cy: 70, r: 2.6, color: "#8DA399", delay: "1.5s" },
  { cx: 28, cy: 54, r: 2.4, color: "#8DA399", delay: "2.0s" },
  { cx: 48, cy: 50, r: 3.4, color: "#2B2B2B", delay: "0.25s", core: true },
];

function InteractionMapVisualization() {
  return (
    <svg
      viewBox="0 0 96 96"
      role="img"
      aria-label="Animação de rede neural cerebral com sinapses pulsantes"
      className="sincro-brain block h-[72px] w-[72px] sm:h-[80px] sm:w-[80px]"
      focusable="false"
    >
      <defs>
        <radialGradient id="brainAura" cx="50%" cy="50%" r="55%">
          <stop offset="0%"  stopColor="#EAE0D5" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#F2F0ED" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="48" cy="50" r="40" fill="url(#brainAura)" />

      <path
        d="M48 18 C34 18 24 28 24 42 C20 46 20 54 24 58 C24 70 34 78 48 78 C62 78 72 70 72 58 C76 54 76 46 72 42 C72 28 62 18 48 18 Z"
        fill="none"
        stroke="#8DA399"
        strokeWidth="1.1"
        strokeOpacity="0.45"
        strokeLinecap="round"
      />
      <path
        d="M48 18 L48 78"
        stroke="#8DA399"
        strokeWidth="0.9"
        strokeOpacity="0.3"
        strokeDasharray="1 3"
      />

      <g className="sincro-brain-synapses">
        {brainSynapses.map((s) => (
          <path
            key={s.d}
            d={s.d}
            fill="none"
            stroke="#8DA399"
            strokeWidth="0.9"
            strokeOpacity="0.35"
            strokeLinecap="round"
          />
        ))}
        {brainSynapses.map((s) => (
          <path
            key={`pulse-${s.d}`}
            d={s.d}
            fill="none"
            stroke="#D4956A"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeDasharray="3 60"
            className="sincro-brain-pulse"
            style={{ animationDelay: s.delay, animationDuration: s.dur }}
          />
        ))}
      </g>

      <g className="sincro-brain-neurons">
        {brainNeurons.map((n) => (
          <g
            key={`${n.cx}-${n.cy}`}
            className={n.core ? "sincro-brain-core" : "sincro-brain-neuron"}
            style={{ animationDelay: n.delay, transformOrigin: `${n.cx}px ${n.cy}px` }}
          >
            <circle cx={n.cx} cy={n.cy} r={n.r + 2.4} fill={n.color} opacity="0.18" />
            <circle cx={n.cx} cy={n.cy} r={n.r} fill="#FFFFFF" stroke={n.color} strokeWidth="1.2" />
            {n.core && <circle cx={n.cx} cy={n.cy} r="1.3" fill={n.color} />}
          </g>
        ))}
      </g>
    </svg>
  );
}

const ProblemCard = memo(function ProblemCard({ node, index, reduceMotion }) {
  return (
    <motion.div
      variants={revealItem}
      animate={reduceMotion ? {} : { y: index % 2 ? [-1.5, 2.5, -1.5] : [2.5, -1.5, 2.5] }}
      transition={{ duration: 4 + index * 0.28, repeat: Infinity, ease: "easeInOut" }}
      className={`relative w-full rounded-[11px] border border-[var(--line)] bg-white/95 p-4 shadow-[0_18px_44px_rgba(41,47,44,0.075)] backdrop-blur sm:absolute sm:w-[190px] ${node.desktopClass}`}
      style={{ order: node.mobileOrder }}
    >
      <div className="mb-2 flex items-center gap-2">
        <span className="grid h-7 w-7 place-items-center overflow-hidden rounded-full border-2 bg-white" style={{ borderColor: node.ring }}>
          <img src={node.avatar} alt="" className="h-full w-full object-cover" loading="lazy" />
        </span>
        <span className="text-[10px] font-semibold text-[var(--ink)]">{node.role}</span>
      </div>
      <p className="text-[10.5px] leading-[1.35] text-[var(--ink)]">{node.body}</p>
      <p className="mt-2 text-[9px] text-[var(--muted-light)]">{node.time}</p>
    </motion.div>
  );
});

function ProblemOrbit({ reduceMotion }) {
  return (
    <div className="relative mx-auto grid w-full max-w-[620px] grid-cols-1 gap-3 sm:block sm:min-h-[360px]">
      <svg className="absolute inset-0 hidden h-full w-full text-[var(--line-strong)] sm:block" viewBox="0 0 620 360" aria-hidden="true">
        <defs>
          <radialGradient id="noiseCoreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#d28d62" stopOpacity="0.18" />
            <stop offset="58%" stopColor="#87978c" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="310" cy="180" r="132" fill="url(#noiseCoreGlow)" />
        <path
          d="M151 83 C205 116 235 132 281 163"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeDasharray="5 8"
          strokeLinecap="round"
          strokeOpacity=".72"
        />
        <path
          d="M474 111 C412 121 373 137 339 164"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeDasharray="5 8"
          strokeLinecap="round"
          strokeOpacity=".72"
        />
        <path
          d="M118 279 C185 249 237 224 281 197"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeDasharray="5 8"
          strokeLinecap="round"
          strokeOpacity=".72"
        />
        <path
          d="M467 288 C408 257 371 226 339 197"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeDasharray="5 8"
          strokeLinecap="round"
          strokeOpacity=".72"
        />
      </svg>
      <div
        className="order-3 isolate mx-auto grid h-[82px] w-[82px] overflow-hidden rounded-full border border-[#e0e4df] bg-white shadow-[0_14px_38px_rgba(33,42,37,0.12)] sm:absolute sm:left-1/2 sm:top-1/2 sm:h-[88px] sm:w-[88px] sm:-translate-x-1/2 sm:-translate-y-1/2"
      >
        <InteractionMapVisualization />
      </div>
      {problemActors.map((node, index) => (
        <ProblemCard key={node.role} node={node} index={index} reduceMotion={reduceMotion} />
      ))}
    </div>
  );
}

function DashboardPreview() {
  return (
    <motion.div
      variants={revealItem}
      className="relative overflow-hidden rounded-[13px] border border-[var(--line)] bg-white p-4 shadow-[0_22px_70px_rgba(41,47,44,0.08)] sm:p-5"
    >
      <div className="mb-5 flex items-center justify-between gap-3">
        <h3 className="text-[15px] font-semibold text-[var(--ink)]">Visão geral do Pedro</h3>
        <button className="shrink-0 rounded-full border border-[var(--line)] px-3 py-1.5 text-[10px] text-[var(--muted)]" type="button">
          Últimos 7 dias
        </button>
      </div>
      <div className="grid gap-4 lg:grid-cols-[1fr_1.75fr_1fr]">
        <div className="space-y-4">
          <div className="rounded-[10px] border border-[var(--line)] bg-white p-4">
            <p className="mb-3 text-[10px] font-semibold text-[var(--muted-strong)]">Estado atual</p>
            <div className="inline-flex rounded-full bg-[#dceede] px-6 py-3 text-[18px] font-semibold text-[var(--sage-dark)]">Calmo</div>
            <div className="mt-4 flex items-center gap-2 text-[11px] text-[var(--muted)]">
              Tendência positiva <Icon name="trend" className="h-4 w-4 text-[var(--sage)]" />
            </div>
          </div>
          <div className="rounded-[10px] border border-[var(--line)] bg-white p-4">
            <p className="mb-3 text-[10px] font-semibold text-[var(--muted-strong)]">Resumo de hoje</p>
            <div className="space-y-2">
              {dashboardRows.map(([label, value, tone]) => (
                <div key={label} className="flex items-center justify-between gap-3 text-[11px]">
                  <span className="flex min-w-0 items-center gap-2 text-[var(--muted)]">
                    <Icon name={label === "Sono" ? "moon" : label === "Alimentação" ? "food" : label === "Atividades" ? "activity" : label === "Escola" ? "school" : "smile"} className="h-3.5 w-3.5" />
                    <span className="truncate">{label}</span>
                  </span>
                  <span className={tone === "sage" ? "shrink-0 font-medium text-[var(--sage-dark)]" : "shrink-0 text-[var(--muted)]"}>{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="space-y-4">
          <div className="rounded-[10px] border border-[var(--line)] bg-white p-4">
            <p className="mb-4 text-[10px] font-semibold text-[var(--muted-strong)]">Evolução de humor</p>
            <svg viewBox="0 0 360 132" className="h-[150px] w-full" aria-label="Gráfico de evolução do humor">
              <defs>
                <linearGradient id="chartFade" x1="0" x2="1" y1="0" y2="0">
                  <stop stopColor="#7e988b" />
                  <stop offset="1" stopColor="#a8c7bf" />
                </linearGradient>
              </defs>
              {[22, 52, 82, 112].map((y) => (
                <path key={y} d={`M8 ${y}H352`} stroke="#edf0ed" strokeWidth="1" />
              ))}
              <motion.path
                d="M10 70 C42 52 60 56 84 48 C118 36 132 84 160 70 C190 55 210 30 238 42 C270 56 284 74 310 55 C326 43 340 60 352 72"
                fill="none"
                stroke="url(#chartFade)"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.45 }}
                transition={{ duration: 1.7, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.path
                d="M10 88 C42 74 64 98 90 78 C119 58 141 90 166 84 C196 78 210 103 238 90 C270 76 292 96 318 82 C334 72 344 82 352 94"
                fill="none"
                stroke="#e08c55"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.45 }}
                transition={{ duration: 1.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              />
              {["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"].map((day, index) => (
                <text key={day} x={18 + index * 54} y="126" fill="#79827d" fontSize="10">
                  {day}
                </text>
              ))}
            </svg>
          </div>
          <div className="rounded-[10px] border border-[var(--line)] bg-white p-4">
            <p className="mb-3 text-[10px] font-semibold text-[var(--muted-strong)]">Registros recentes</p>
            <div className="space-y-3">
              {records.map(([title, time, status], index) => (
                <div key={title} className="flex items-center justify-between gap-3">
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[var(--ink)] text-[9px] text-white">{index + 1}</span>
                    <span className="min-w-0">
                      <span className="block truncate text-[12px] font-semibold text-[var(--ink)]">{title}</span>
                      <span className="block text-[10px] text-[var(--muted-light)]">{time}</span>
                    </span>
                  </span>
                  <span
                    className={`shrink-0 rounded-full px-3 py-1 text-[10px] ${
                      status === "Recebida"
                        ? "bg-[var(--sage-wash)] text-[var(--sage-dark)]"
                        : status === "Nova"
                          ? "bg-[var(--clay-wash)] text-[var(--clay)]"
                          : "text-[var(--muted)]"
                    }`}
                  >
                    {status}
                  </span>
                </div>
              ))}
            </div>
            <button className="mt-4 text-[11px] font-semibold text-[var(--blue-dark)]" type="button">
              Ver todos os registros
            </button>
          </div>
        </div>
        <div className="space-y-4">
          <div className="rounded-[10px] border border-[var(--line)] bg-white p-4">
            <p className="text-[10px] font-semibold text-[var(--muted-strong)]">Insight automático</p>
            <p className="mt-3 text-[12px] leading-[1.55] text-[var(--ink)]">Padrão de melhora no humor à tarde após atividades terapêuticas.</p>
            <button className="mt-4 text-[11px] font-semibold text-[var(--blue-dark)]" type="button">
              Ver detalhes
            </button>
          </div>
          <div className="rounded-[10px] border border-[var(--clay-line)] bg-[var(--peach)] p-4">
            <p className="flex items-center gap-2 text-[10px] font-semibold text-[var(--clay)]">
              <Icon name="alert" className="h-4 w-4" /> Alerta preditivo
            </p>
            <p className="mt-3 text-[11px] leading-[1.55] text-[var(--ink)]">Atenção: aumento de sinais de irritabilidade nos últimos 2 dias. Recomenda-se ajuste na rotina.</p>
            <button className="mt-4 text-[11px] font-semibold text-[var(--clay)]" type="button">
              Ver recomendações
            </button>
          </div>
          <div className="rounded-[10px] border border-[var(--line)] bg-white p-4">
            <p className="mb-3 text-[10px] font-semibold text-[var(--muted-strong)]">Próximas atividades</p>
            {["Terapia Fonoaudiologia", "Consulta com Pediatra"].map((item) => (
              <div key={item} className="mb-3 flex gap-2 text-[11px] text-[var(--muted)]">
                <Icon name="calendar" className="mt-0.5 h-3.5 w-3.5" />
                <span>
                  <strong className="block text-[var(--ink)]">{item}</strong>
                  Amanhã, 13:30
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        <div className="rounded-[10px] border border-[var(--line)] bg-white p-4">
          <p className="text-[10px] font-semibold text-[var(--muted-strong)]">Comunicação recente</p>
          <div className="mt-3 flex gap-3">
            <img src={avatarTerapeuta} alt="" className="h-8 w-8 rounded-full object-cover" loading="lazy" />
            <p className="text-[11px] leading-[1.5] text-[var(--muted)]">
              <strong className="block text-[var(--ink)]">Terapeuta</strong>
              Vamos reforçar as estratégias de regulação emocional.
            </p>
          </div>
        </div>
        <div className="rounded-[10px] border border-[var(--line)] bg-white p-4">
          <p className="text-[10px] font-semibold text-[var(--muted-strong)]">Mensagens</p>
          <div className="mt-3 flex gap-3">
            <img src={avatarEscola} alt="" className="h-8 w-8 rounded-full object-cover" loading="lazy" />
            <p className="text-[11px] leading-[1.5] text-[var(--muted)]">
              <strong className="block text-[var(--ink)]">Escola</strong>
              Pedro teve uma boa participação nas atividades de hoje.
            </p>
          </div>
        </div>
        <div className="rounded-[10px] border border-[var(--line)] bg-white p-4">
          <p className="text-[10px] font-semibold text-[var(--muted-strong)]">Agenda completa</p>
          <button className="mt-4 text-[11px] font-semibold text-[var(--blue-dark)]" type="button">
            Ver agenda completa
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function BraceletVisual({ reduceMotion }) {
  return (
    <div className="relative min-h-[325px] overflow-hidden bg-[#f7f6f1]">
      <img
        src={braceletImage}
        alt="Pulseira SincroCare em silicone verde"
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_74%_24%,rgba(255,255,255,.34),transparent_34%),linear-gradient(90deg,rgba(247,246,241,.08),rgba(247,246,241,.42))]" />
      <motion.div
        animate={reduceMotion ? {} : { y: [0, -8, 0], rotateX: [0, 2, 0] }}
        transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#f7f6f1] via-[#f7f6f1]/60 to-transparent"
      >
        <div className="sincro-shimmer h-full w-full" />
      </motion.div>
    </div>
  );
}

function BotanicalMark() {
  return (
    <svg viewBox="0 0 190 110" className="h-full w-full" aria-hidden="true">
      <path d="M78 55C55 37 45 18 48 2c18 5 29 21 30 53Z" fill="#86a194" opacity=".42" />
      <path d="M81 55c-28-1-48 8-61 28 21 7 43-3 61-28Z" fill="#e7b98e" opacity=".32" />
      <path d="M88 59c-21 8-34 22-39 43 22-2 36-17 39-43Z" fill="#7e9b8e" opacity=".30" />
      <path d="M86 52c-18-20-23-39-14-52 16 10 21 28 14 52Z" fill="#d4a682" opacity=".28" />
      <path d="M92 56c24-8 44-4 60 12-18 14-41 10-60-12Z" fill="#86a194" opacity=".38" />
      <path d="M90 55C126 35 149 29 174 31" fill="none" stroke="#6f8e82" strokeWidth="4" strokeLinecap="round" opacity=".48" />
      <circle cx="23" cy="31" r="8" fill="#e3b384" opacity=".35" />
      <circle cx="19" cy="79" r="7" fill="#e7b98e" opacity=".42" />
      <circle cx="138" cy="29" r="5" fill="#86a194" opacity=".35" />
    </svg>
  );
}

function ChildVisual() {
  return (
    <div className="relative h-full min-h-[220px] overflow-hidden rounded-l-[12px] bg-[#efe9df]">
      <img
        src={childImage}
        alt="Criança sorrindo abraçando um brinquedo de pelúcia"
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-white/18" />
    </div>
  );
}

function SincroStyles() {
  return (
    <style>{`
      .sincro-landing {
        --paper: #F2F0ED;
        --screen: #F7F5F2;
        --surface: #FFFFFF;
        --ink: #2B2B2B;
        --ink-soft: #3F3F3D;
        --muted: #6E6B65;
        --muted-strong: #54524D;
        --muted-light: #9A968F;
        --line: #E6E1D9;
        --line-strong: #D8D1C5;
        --sage: #8DA399;
        --sage-dark: #5C7268;
        --sage-wash: #E4ECE7;
        --sage-line: #C8D6CE;
        --clay: #D4956A;
        --clay-wash: #F6E6D8;
        --clay-line: #EBD5C4;
        --peach: #EBD5C4;
        --blue: #8DA399;
        --blue-dark: #5C7268;
        --blue-wash: #E4ECE7;
        --blue-line: #C8D6CE;
        --gold: #D4956A;
        --gold-wash: #F6E6D8;
        --gold-line: #EBD5C4;
        --shadow-soft: 0 22px 70px rgba(41, 47, 44, 0.08);
        color: var(--ink);
        background: var(--paper);
        font-family: "Avenir Next", "Segoe UI", system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
      }

      .sincro-landing * {
        box-sizing: border-box;
      }

      .sincro-display {
        font-family: Georgia, "Times New Roman", serif;
        letter-spacing: 0;
      }

      .sincro-aurora {
        background:
          linear-gradient(115deg, rgba(135,151,140,.18), transparent 34%),
          linear-gradient(245deg, rgba(210,141,98,.14), transparent 42%),
          radial-gradient(ellipse at 62% 40%, rgba(142,167,194,.16), transparent 54%);
        filter: blur(28px);
        transform: translate3d(0,0,0);
        animation: sincroAurora 6s cubic-bezier(.45,0,.2,1) infinite alternate;
      }

      .sincro-shimmer {
        background: linear-gradient(108deg, transparent 0%, rgba(255,255,255,.22) 44%, transparent 56%);
        background-size: 230% 100%;
        mix-blend-mode: screen;
        animation: sincroShimmer 4s ease-in-out infinite;
      }

      .sincro-field:before {
        content: "";
        position: absolute;
        inset: 0;
        pointer-events: none;
        opacity: .42;
        background-image:
          radial-gradient(circle at 8% 26%, rgba(135,151,140,.16) 0 1px, transparent 1px),
          radial-gradient(circle at 76% 22%, rgba(210,141,98,.16) 0 1px, transparent 1px),
          radial-gradient(circle at 88% 72%, rgba(142,167,194,.14) 0 1px, transparent 1px);
        background-size: 160px 160px, 210px 210px, 190px 190px;
        animation: sincroConstellation 11s linear infinite;
      }

      @keyframes sincroAurora {
        0% { transform: translate3d(-14px, 8px, 0) scale(1); opacity: .55; }
        100% { transform: translate3d(18px, -10px, 0) scale(1.04); opacity: .82; }
      }

      @keyframes sincroShimmer {
        0%, 40% { background-position: 160% 0; opacity: .1; }
        62% { opacity: .5; }
        100% { background-position: -80% 0; opacity: .12; }
      }

      @keyframes sincroConstellation {
        from { background-position: 0 0, 0 0, 0 0; }
        to { background-position: 160px -160px, -210px 210px, 190px 190px; }
      }

      .sincro-brain { color: var(--ink); }
      .sincro-brain-pulse { animation: sincroBrainPulse linear infinite; }
      .sincro-brain-neuron {
        transform-box: fill-box;
        animation: sincroBrainNeuron 3.4s ease-in-out infinite;
      }
      .sincro-brain-core {
        transform-box: fill-box;
        animation: sincroBrainCore 2.6s ease-in-out infinite;
      }
      @keyframes sincroBrainPulse {
        0%   { stroke-dashoffset: 0;   opacity: 0; }
        12%  { opacity: 0.95; }
        85%  { opacity: 0.7; }
        100% { stroke-dashoffset: -63; opacity: 0; }
      }
      @keyframes sincroBrainNeuron {
        0%, 100% { transform: scale(1);    opacity: 0.85; }
        50%      { transform: scale(1.18); opacity: 1; }
      }
      @keyframes sincroBrainCore {
        0%, 100% { transform: scale(1);    opacity: 0.95; }
        50%      { transform: scale(1.14); opacity: 1; }
      }

      @media (prefers-reduced-motion: reduce) {
        .sincro-brain-pulse { opacity: 0.45 !important; stroke-dasharray: none !important; }
        .sincro-landing *,
        .sincro-landing *:before,
        .sincro-landing *:after {
          animation-duration: .001ms !important;
          animation-iteration-count: 1 !important;
          scroll-behavior: auto !important;
          transition-duration: .001ms !important;
        }
      }
    `}</style>
  );
}

export default function SincroCareLanding({ ctaLabel = "Começar Agora" } = {}) {
  const reduceMotion = useReducedMotion();
  const [isReady, setIsReady] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const pointerFrame = useRef(0);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setIsReady(true));
    return () => {
      window.cancelAnimationFrame(id);
      window.cancelAnimationFrame(pointerFrame.current);
    };
  }, []);

  const cosmicStyle = useMemo(
    () => ({
      "--mx": `${pointer.x}px`,
      "--my": `${pointer.y}px`,
    }),
    [pointer],
  );

  const handlePointerMove = (event) => {
    if (reduceMotion || event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    window.cancelAnimationFrame(pointerFrame.current);
    pointerFrame.current = window.requestAnimationFrame(() => {
      setPointer({
        x: Math.round(event.clientX - rect.left),
        y: Math.round(event.clientY - rect.top),
      });
    });
  };

  const initial = reduceMotion ? false : "hidden";
  const animate = isReady || reduceMotion ? "show" : "hidden";

  return (
    <main
      className="sincro-landing sincro-field relative min-h-screen w-full overflow-x-hidden bg-[var(--paper)]"
      style={cosmicStyle}
      onPointerMove={handlePointerMove}
    >
      <SincroStyles />
      <a
        href="#inicio"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[var(--ink)] focus:px-4 focus:py-2 focus:text-[12px] focus:font-semibold focus:text-white"
      >
        Pular para o conteúdo
      </a>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 opacity-[0.28] [background:radial-gradient(420px_circle_at_var(--mx)_var(--my),rgba(141,163,153,.12),transparent_64%)]" />
      <div className="relative z-10 mx-auto w-full max-w-[1440px] overflow-hidden rounded-[10px] border border-[var(--line)] bg-[var(--paper)] pb-24 shadow-[0_18px_90px_rgba(30,36,33,0.06)] md:pb-0">
        <header className="mx-auto flex w-full max-w-[1248px] items-center justify-between gap-4 px-5 py-5 md:px-10 md:py-8 lg:px-0">
          <Logo />
          <nav className="hidden items-center gap-9 lg:flex" aria-label="Navegação principal">
            {navItems.map((item, index) => (
              <a
                key={item}
                href={`#${item.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "-")}`}
                aria-current={index === 0 ? "page" : undefined}
                className={`relative text-[12px] font-medium text-[var(--ink-soft)] transition hover:text-[var(--sage-dark)] focus-visible:text-[var(--sage-dark)] focus-visible:outline-none ${
                  index === 0 ? "after:absolute after:-bottom-3 after:left-0 after:h-px after:w-full after:bg-[var(--sage)]" : ""
                }`}
              >
                {item}
              </a>
            ))}
          </nav>
          <Button className="hidden h-10 px-4 text-[11px] sm:inline-flex md:hidden" href="#contato">
            Começar
          </Button>
          <Button className="hidden h-11 px-6 text-[12px] md:inline-flex" href="#contato">{ctaLabel}</Button>
        </header>

        <motion.section
          id="inicio"
          variants={revealContainer}
          initial={initial}
          animate={animate}
          className="relative border-b border-[var(--line)] px-5 pb-9 pt-2 md:px-10 md:pb-10 lg:px-0"
        >
          <div className="mx-auto grid max-w-[1248px] items-center gap-10 lg:grid-cols-[0.96fr_1.04fr]">
            <div className="relative z-10">
              <motion.h1 variants={revealItem} className="sincro-display max-w-[640px] text-[31px] font-normal leading-[1.12] text-[var(--ink)] min-[390px]:text-[34px] sm:text-[43px] md:text-[52px] md:leading-[1.08] xl:text-[54px]">
                Sincronize o cuidado.
                <br />
                Antecipe necessidades.
                <br />
                Acolha com mais clareza.
              </motion.h1>
              <motion.p variants={revealItem} className="mt-5 max-w-[520px] text-[15px] leading-[1.7] text-[var(--ink-soft)] md:mt-6 md:text-[17px]">
                A SincroCare conecta família, escola e terapeutas em uma jornada de cuidado integrado, transformando registros diários em insights para prevenir crises e apoiar o desenvolvimento da criança.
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
              <HeroDevices reduceMotion={reduceMotion} />
            </motion.div>
          </div>
          <div className="mx-auto max-w-[1248px]">
            <RoutineStrip />
          </div>
        </motion.section>

        <section id="insights" className="border-b border-[var(--line)] px-5 py-10 md:px-10 md:py-12 lg:px-0">
          <motion.div
            variants={revealContainer}
            initial={initial}
            whileInView="show"
            viewport={{ once: true, amount: 0.22 }}
            className="mx-auto grid max-w-[1248px] items-center gap-8 lg:grid-cols-[0.78fr_1.56fr_.78fr]"
          >
            <motion.div variants={revealItem}>
              <SectionIntro
                eyebrow="O problema"
                title="Quando o cuidado fica fragmentado, informações importantes se perdem."
                copy="Registros espalhados em conversas, cadernos e aplicativos diferentes geram ruído, decisões reativas e dificultam a prevenção de crises."
                align="left"
              />
            </motion.div>
            <ProblemOrbit reduceMotion={reduceMotion} />
            <motion.div variants={revealItem} className="rounded-[12px] border border-[var(--clay-line)] bg-[var(--peach)] p-6 md:p-7">
              <h3 className="mb-5 text-[15px] font-semibold text-[var(--ink)]">Consequências</h3>
              <div className="space-y-5">
                {[
                  ["trend", "Decisões baseadas em informações incompletas"],
                  ["folder", "Dificuldade para identificar padrões comportamentais"],
                  ["alert", "Mais crises e menos prevenção"],
                  ["family", "Sobrecarga para famílias e profissionais"],
                ].map(([icon, text]) => (
                  <div key={text} className="flex gap-3 text-[12px] leading-[1.45] text-[var(--ink-soft)]">
                    <Icon name={icon} className="mt-0.5 h-4 w-4 shrink-0 text-[var(--sage-dark)]" />
                    <span>{text}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </section>

        <section id="como-funciona" className="border-b border-[var(--line)] px-5 py-10 md:px-10 md:py-12 lg:px-0">
          <SectionIntro eyebrow="Como funciona" copy="Uma plataforma simples. Um cuidado completo." />
          <motion.div
            variants={revealContainer}
            initial={initial}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="mx-auto grid max-w-[1248px] gap-7 md:grid-cols-2 lg:grid-cols-4"
          >
            {steps.map((step, index) => (
              <MetricCard key={step.title} {...step} delay={index * 60} />
            ))}
          </motion.div>
        </section>

        <section id="beneficios" className="border-b border-[var(--line)] px-5 py-10 md:px-10 md:py-12 lg:px-0">
          <SectionIntro eyebrow="Benefícios" />
          <motion.div
            variants={revealContainer}
            initial={initial}
            whileInView="show"
            viewport={{ once: true, amount: 0.18 }}
            className="mx-auto grid max-w-[1248px] gap-6 sm:grid-cols-2 lg:grid-cols-6"
          >
            {benefits.map(([icon, title, body]) => (
              <SmallCard key={title} icon={icon} title={title} body={body} />
            ))}
          </motion.div>
        </section>

        <section id="para-quem-e" className="border-b border-[var(--line)] px-5 py-10 md:px-10 md:py-12 lg:px-0">
          <SectionIntro eyebrow="Para quem é" copy="Cada perfil tem acesso ao que realmente importa." />
          <motion.div
            variants={revealContainer}
            initial={initial}
            whileInView="show"
            viewport={{ once: true, amount: 0.18 }}
            className="mx-auto grid max-w-[1248px] gap-7 md:grid-cols-2 lg:grid-cols-4"
          >
            {audiences.map((item) => (
              <motion.div
                key={item.name}
                variants={revealItem}
                whileHover={{ y: -3, transition: { duration: 0.22 } }}
                className="rounded-[10px] border border-[var(--line)] bg-white px-6 py-7 text-center shadow-[0_16px_40px_rgba(41,47,44,0.045)] md:px-7"
              >
                <div className="relative mx-auto mb-4 h-[86px] w-[86px] overflow-visible rounded-full shadow-[0_12px_34px_rgba(41,47,44,0.14)]">
                  <img
                    src={item.avatar}
                    alt={`Avatar de ${item.name}`}
                    className="h-full w-full rounded-full object-cover"
                    loading="lazy"
                  />
                  <span className={`absolute -bottom-1 -right-1 grid h-8 w-8 place-items-center rounded-full border-[3px] border-white ${toneClass[item.badge]}`}>
                    <Icon name={item.name === "Familiares" ? "family" : item.name === "Terapeutas" ? "clipboard" : item.name.includes("Escola") ? "school" : "message"} className="h-3.5 w-3.5" />
                  </span>
                </div>
                <h3 className="text-[15px] font-semibold text-[var(--ink)]">{item.name}</h3>
                <p className="mx-auto mt-3 max-w-[210px] text-[12px] leading-[1.55] text-[var(--muted)]">{item.copy}</p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        <section className="border-b border-[var(--line)] px-5 py-10 md:px-10 md:py-12 lg:px-0">
          <motion.div
            variants={revealContainer}
            initial={initial}
            whileInView="show"
            viewport={{ once: true, amount: 0.16 }}
            className="mx-auto grid max-w-[1248px] items-start gap-9 lg:grid-cols-[.55fr_1.45fr]"
          >
            <motion.div variants={revealItem} className="lg:pt-12">
              <SectionIntro
                eyebrow="Plataforma SincroCare"
                title="Visualize o que importa. Decida com mais segurança."
                copy="Dashboards inteligentes que mostram o panorama completo do bem-estar da criança e apoiam decisões mais assertivas."
                align="left"
              />
              <ul className="mt-7 space-y-3">
                {[
                  "Gráficos de humor e crises",
                  "Resumo do dia em tempo real",
                  "Insights automáticos e alertas preditivos",
                  "Linha do tempo completa",
                  "Comunicação integrada",
                  "Relatórios para todos os envolvidos",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[13px] text-[var(--ink-soft)]">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-[var(--sage)] text-white">
                      <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden="true">
                        <path d="m2.3 6.2 2.2 2.1 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <Button className="mt-8 w-full sm:w-auto" href="#contato">Conhecer a plataforma</Button>
            </motion.div>
            <DashboardPreview />
          </motion.div>
        </section>

        <section className="grid border-b border-[var(--line)] lg:grid-cols-[1.08fr_.92fr]" style={{ display: 'none' }}>
          <BraceletVisual reduceMotion={reduceMotion} />
          <motion.div
            variants={revealContainer}
            initial={initial}
            whileInView="show"
            viewport={{ once: true, amount: 0.26 }}
            className="flex items-center px-5 py-10 md:px-10 md:py-14 lg:px-14"
          >
            <div className="max-w-[470px]">
              <motion.div variants={revealItem}>
                <SectionIntro
                  eyebrow="Pulseira SincroCare"
                  title="Identificação segura e conforto para o dia a dia."
                  copy="A Pulseira SincroCare oferece identificação segura, resistente e confortável para crianças, com design discreto e material premium."
                  align="left"
                />
              </motion.div>
              <motion.div variants={revealItem} className="mt-7 grid grid-cols-3 gap-4">
                {[
                  ["lock", "Identificação segura"],
                  ["droplet", "Resistente à água"],
                  ["leaf", "Silicone premium"],
                ].map(([icon, text]) => (
                  <div key={text} className="text-center">
                    <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full border border-[var(--line)] bg-white text-[var(--sage-dark)]">
                      <Icon name={icon} className="h-5 w-5" />
                    </div>
                    <p className="text-[11px] leading-[1.35] text-[var(--muted)]">{text}</p>
                  </div>
                ))}
              </motion.div>
              <motion.div variants={revealItem}>
                <Button className="mt-8 w-full sm:w-auto" href="#contato">Saiba mais sobre a pulseira</Button>
              </motion.div>
            </div>
          </motion.div>
        </section>

        <section className="px-5 py-7 md:px-10 md:py-8 lg:px-12">
          <motion.div
            initial={initial}
            whileInView="show"
            viewport={{ once: true, amount: 0.28 }}
            variants={revealContainer}
            className="relative mx-auto flex max-w-[1328px] items-center justify-center overflow-hidden rounded-[14px] bg-[linear-gradient(90deg,#f9eadf_0%,#fff7ef_52%,#f5e1d0_100%)] px-6 py-9 text-center md:px-8 md:py-10"
          >
            <img
              src={botanicalCosmicImage}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover opacity-45 mix-blend-multiply"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-white/38" />
            <div className="absolute -left-2 top-0 h-full w-56 opacity-80">
              <BotanicalMark />
            </div>
            <div className="absolute -right-5 top-1/2 h-28 w-28 -translate-y-1/2 opacity-80">
              <Logo compact />
            </div>
            <motion.p variants={revealItem} className="sincro-display relative z-10 max-w-[720px] text-[22px] leading-[1.38] text-[var(--ink)] md:text-[30px]">
              SincroCare sincroniza o cuidado para prevenir crises, fortalecer vínculos e apoiar o desenvolvimento da criança com mais clareza e acolhimento.
            </motion.p>
          </motion.div>
        </section>

        <section className="px-5 pb-10 md:px-10 lg:px-12">
          <motion.div
            variants={revealContainer}
            initial={initial}
            whileInView="show"
            viewport={{ once: true, amount: 0.24 }}
            className="mx-auto grid max-w-[1328px] overflow-hidden rounded-[14px] border border-[var(--line)] bg-white shadow-[0_18px_60px_rgba(41,47,44,0.045)] lg:grid-cols-[.55fr_1fr_.44fr]"
          >
            <ChildVisual />
            <motion.div variants={revealItem} className="flex items-center px-6 py-8 md:px-14 md:py-9">
              <div>
                <h2 className="sincro-display max-w-[470px] text-[28px] leading-[1.2] text-[var(--ink)] md:text-[36px]">
                  Transforme registros diários em inteligência prática para o cuidado.
                </h2>
                <p className="mt-4 max-w-[520px] text-[13px] leading-[1.72] text-[var(--muted)]">
                  Solicite uma demonstração e descubra como a SincroCare pode apoiar sua família ou instituição.
                </p>
              </div>
            </motion.div>
            <motion.div variants={revealItem} className="flex flex-col items-start justify-center gap-4 px-6 py-8 md:px-8 lg:items-center">
              <Button className="w-full sm:w-auto" href="#contato">{ctaLabel}</Button>
              <p className="flex items-center gap-2 text-[11px] text-[var(--muted)]">
                <Icon name="heartHand" className="h-4 w-4 text-[var(--sage)]" /> Atendimento humanizado e acolhedor
              </p>
            </motion.div>
          </motion.div>
        </section>

        <footer id="contato" className="border-t border-[var(--line)] px-5 py-10 md:px-10 lg:px-0">
          <div className="mx-auto grid max-w-[1248px] gap-10 lg:grid-cols-[1.1fr_3fr]">
            <div>
              <Logo />
              <div className="mt-7 flex gap-3 text-[var(--muted)]">
                {["ig", "in"].map((item) => (
                  <a key={item} href="#inicio" className="grid h-8 w-8 place-items-center rounded-full border border-[var(--line)] text-[10px] font-semibold transition hover:border-[var(--sage-line)] hover:text-[var(--sage-dark)]">
                    {item}
                  </a>
                ))}
              </div>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {footerColumns.map(([title, ...links]) => (
                <div key={title}>
                  <h3 className="mb-4 text-[12px] font-semibold text-[var(--ink)]">{title}</h3>
                  <ul className="space-y-3">
                    {links.map((link, index) => (
                      <li key={link} className="flex items-center gap-2 text-[11px] text-[var(--muted)]">
                        {title === "Contato" && index === 0 && <Icon name="mail" className="h-3.5 w-3.5 text-[var(--sage)]" />}
                        {title === "Contato" && index === 1 && <Icon name="phone" className="h-3.5 w-3.5 text-[var(--sage)]" />}
                        {title === "Contato" && index === 2 && <Icon name="location" className="h-3.5 w-3.5 text-[var(--sage)]" />}
                        <a href="#inicio" className="transition hover:text-[var(--sage-dark)]">
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <p className="mx-auto mt-9 max-w-[1248px] text-center text-[10px] text-[var(--muted-light)]">
            © 2024 SincroCare. Todos os direitos reservados.
          </p>
        </footer>
      </div>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--line)] bg-[var(--paper)]/92 px-4 pb-[calc(env(safe-area-inset-bottom)+12px)] pt-3 shadow-[0_-16px_44px_rgba(31,36,33,0.10)] backdrop-blur md:hidden">
        <div className="mx-auto flex max-w-[430px] items-center gap-3">
          <a
            href="#como-funciona"
            className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-[var(--line-strong)] bg-white text-[var(--sage-dark)] shadow-[0_8px_24px_rgba(41,47,44,0.07)]"
            aria-label="Conhecer a plataforma"
          >
            <Icon name="activity" className="h-5 w-5" />
          </a>
          <Button className="h-12 flex-1 px-5" href="#contato">
            {ctaLabel}
          </Button>
        </div>
      </div>
    </main>
  );
}
