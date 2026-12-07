type Status = "confirmado" | "pendente" | "demo";
function campo<T>(valor: T, status: Status) {
  return { valor, status };
}
export const professional = {
  nome: campo("Ana Paula Santos", "pendente"),
  crp: campo("05/79600", "pendente"),
  titulo: campo("Psicóloga clínica", "pendente"),
  modalidades: campo(
    "Atendimento em consultório e online, após o expediente",
    "confirmado",
  ),
  bio: campo("conteudo/01-copy.md#sobre", "demo"),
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
  areas: campo("conteudo/01-copy.md#áreas-de-atendimento-demo", "demo"),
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
