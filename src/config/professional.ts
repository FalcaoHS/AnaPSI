type Status = "confirmado" | "pendente" | "demo";
function campo<T>(valor: T, status: Status) {
  return { valor, status };
}
export function approved<T>(field: { valor: T; status: Status }): T | null {
  return field.status === "confirmado" ? field.valor : null;
}
export const professional = {
  nome: campo("Ana Paula Santos", "pendente"),
  crp: campo("05/79600", "pendente"),
  titulo: campo("Psicóloga clínica", "pendente"),
  modalidades: campo("Atendimento online e presencial", "confirmado"),
  bio: campo<string | null>(null, "pendente"),
  graduacao: campo<string | null>(null, "pendente"),
  complementar: campo<string | null>(null, "pendente"),
  especializacoes: campo<string | null>(null, "pendente"),
  experiencia: campo<string | null>(null, "pendente"),
  eventos: campo<string | null>(null, "pendente"),
  galeria: campo<{ arquivo: string; legenda: string; alt: string }[] | null>(
    null,
    "pendente",
  ),
  encontro: campo(
    "Escutar uma história exige respeito por sua singularidade. A ética orienta o cuidado com o que cada pessoa escolhe compartilhar.",
    "demo",
  ),
  trajetoria: campo<string | null>(null, "pendente"),
  principios: campo<string | null>(null, "pendente"),
  apresentacao: campo<{
    arquivo: string;
    legendas: string;
    transcricao: string;
  } | null>(null, "pendente"),
  formacao: campo(
    "Graduação em Psicologia e formação complementar em ABA",
    "demo",
  ),
  abordagem: campo("Clínica, centrada na escuta", "demo"),
  areas: campo<string | null>(null, "pendente"),
  publico: campo("Adultos e jovens; orientação a famílias", "demo"),
  horarios: campo(
    "Consultório em horário comercial; online à noite e sábados pela manhã",
    "demo",
  ),
  cidade: campo(null, "pendente"),
  endereco: campo(null, "demo"),
  whatsapp: campo<string | null>("+5521992841630", "confirmado"),
  mensagem: campo(
    "Oi, Ana Paula! Tudo bem? Gostaria de saber como funciona o atendimento e quais horários estão disponíveis.",
    "confirmado",
  ),
  email: campo("anapaulasantospsi8@gmail.com", "pendente"),
  instagram: campo("https://www.instagram.com/anapaulasantospsi8/", "pendente"),
  linkedin: campo(
    "https://linkedin.com/in/ana-paula-santos-529758374",
    "pendente",
  ),
  duracaoSessao: campo("Cerca de 50 minutos", "demo"),
  valores: campo("Informados no primeiro contato", "demo"),
  cancelamento: campo("Avisar com pelo menos 24 horas de antecedência", "demo"),
  plataforma: campo("Chamada de vídeo por plataforma segura", "demo"),
  dominio: campo(null, "pendente"),
  fotos: campo("assets/instagram/", "pendente"),
  textos: campo("conteudo/", "demo"),
  reflexoes: campo("conteudo/reflexoes/", "demo"),
};
