import { motion } from "framer-motion";
import avatarEscola from "../../assets/avatar-escola.png";
import avatarTerapeuta from "../../assets/avatar-terapeuta.png";
import { dashboardRows, records } from "../../data/landing-content";
import { revealItem } from "../../constants/motion";
import { Icon } from "../ui/Icon";

export function AppMockup() {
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
