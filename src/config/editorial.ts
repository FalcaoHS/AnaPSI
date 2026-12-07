import copy from "../../conteudo/01-copy.md?raw";
import pages from "../../conteudo/02-paginas.md?raw";
export function section(text: string, heading: string) {
  return text
    .replace(
      "Cada sessão dura cerca de 50 minutos.",
      "Você pode confirmar a duração da sessão no primeiro contato.",
    )
    .replace(
      "Peço que você avise com pelo menos 24 horas de antecedência, para que o horário possa ser oferecido a outra pessoa.",
      "Entre em contato para conversar sobre o reagendamento.",
    )
    .replace(" (cerca de 50 minutos)", "")
    .replaceAll(/\[DEMO(?:[^\]]*)\] */g, "")
    .replaceAll("\r", "")
    .split("## " + heading + "\n")[1]
    .split("\n## ")[0]
    .trim();
}
export const feelings = section(copy, "Identificação")
  .split("\n")
  .filter((l) => l.startsWith("- "))
  .map((l) => {
    const end = l.indexOf(". ");
    return { question: l.slice(2, end + 1), answer: l.slice(end + 2) };
  });
export const processSteps = section(copy, "Processo")
  .split("\n")
  .map((l) => l.split(": "));
export const first = section(pages, "Primeira sessão");
export const encounter = first
  .split("### No primeiro encontro\n")[1]
  .split("\n\n")[0];
export const faq = first
  .split("FAQ:\n")[1]
  .trim()
  .split("\n")
  .map((l) => {
    const [, question, answer] = l.split("**");
    return {
      question,
      answer: answer.trim().replaceAll(" (confirmado pelo Hudson)", ""),
    };
  });
export const psychotherapy = section(pages, "Psicoterapia")
  .split("### O que é psicoterapia\n")[1]
  .split("\n\n")[0];
export const privacy = section(pages, "Privacidade")
  .split("Esta página explica quais dados este site trata.")[1]
  .trim()
  .split("\n");
