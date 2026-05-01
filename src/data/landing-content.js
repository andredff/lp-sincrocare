import avatarEscola from "../assets/avatar-escola.png";
import avatarFamiliares from "../assets/avatar-familiares.png";
import avatarResponsavel from "../assets/avatar-responsavel.png";
import avatarTerapeuta from "../assets/avatar-terapeuta.png";

export const heroContent = {
  title: ["Sincronize o cuidado.", "Antecipe necessidades.", "Acolha com mais clareza."],
  copy: "A SincroCare conecta família, escola e terapeutas em uma jornada de cuidado integrado, transformando registros diários em insights para prevenir crises e apoiar o desenvolvimento da criança.",
};

export const problemConsequences = [
  { icon: "trend", text: "Decisões baseadas em informações incompletas" },
  { icon: "folder", text: "Dificuldade para identificar padrões comportamentais" },
  { icon: "alert", text: "Mais crises e menos prevenção" },
  { icon: "family", text: "Sobrecarga para famílias e profissionais" },
];

export const platformFeatures = [
  "Gráficos de humor e crises",
  "Resumo do dia em tempo real",
  "Insights automáticos e alertas preditivos",
  "Linha do tempo completa",
  "Comunicação integrada",
  "Relatórios para todos os envolvidos",
];

export const wearableFeatures = [
  { icon: "lock", text: "Identificação segura" },
  { icon: "droplet", text: "Resistente à água" },
  { icon: "leaf", text: "Silicone premium" },
];

export const benefits = [
  { icon: "family", title: "Cuidado mais sincronizado", body: "Todos alinhados na mesma jornada." },
  { icon: "brain", title: "Menos decisões reativas", body: "Mais prevenção, menos improviso." },
  { icon: "trend", title: "Mais clareza sobre padrões", body: "Entenda o que acontece e por quê." },
  { icon: "chat", title: "Melhor comunicação entre os envolvidos", body: "Informações no lugar certo, na hora certa." },
  { icon: "folder", title: "Histórico centralizado", body: "Tudo em um só lugar, seguro e acessível." },
  { icon: "heartHand", title: "Apoio preventivo e acolhedor", body: "Cuidado que respeita o ritmo da criança." },
];

export const routineItems = [
  { icon: "smile", label: "Humor", tone: "warm" },
  { icon: "moon", label: "Sono", tone: "warm" },
  { icon: "food", label: "Alimentação", tone: "sage" },
  { icon: "school", label: "Escola", tone: "blue" },
  { icon: "calendar", label: "Consultas", tone: "neutral" },
  { icon: "activity", label: "Atividades", tone: "blue" },
  { icon: "message", label: "Mensagens", tone: "neutral" },
];

export const steps = [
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

export const audiences = [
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

export const dashboardRows = [
  ["Sono", "Dormiu bem", "sage"],
  ["Alimentação", "Boa", "sage"],
  ["Atividades", "3 realizadas", "neutral"],
  ["Escola", "Dia positivo", "sage"],
  ["Humor geral", "Calmo", "sage"],
];

export const records = [
  ["Terapia Ocupacional", "Hoje, 14:30", "Recebida"],
  ["Aula de Música", "Hoje, 16:00", "Hoje"],
  ["Observação da Escola", "Hoje, 10:45", "Nova"],
];

export const problemActors = [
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
