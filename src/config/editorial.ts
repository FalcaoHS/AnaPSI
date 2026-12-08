import copy from "../../conteudo/01-copy.md?raw";
import pages from "../../conteudo/02-paginas.md?raw";
export function section(text: string, heading: string) {
  return text
    .replaceAll("\r", "")
    .split("## " + heading + "\n")[1]
    .split("\n## ")[0]
    .split("\n")
    .filter((line) => !line.includes("[DEMO") && !line.includes("(pendente)"))
    .join("\n")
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
  .map((l) =>
    l
      .replace(
        "você me chama pelo WhatsApp, e-mail ou Instagram",
        "o contato pode ser feito pelo WhatsApp",
      )
      .split(": "),
  );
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
