# Arquitetura proposta
Astro estático + TypeScript strict + content collections MDX; CSS custom properties e Tailwind opcional; React islands apenas se necessário. Sem banco, API, autenticação ou armazenamento clínico.
```
src/
  pages/index.astro, sobre.astro, psicoterapia.astro, primeira-sessao.astro
  pages/reflexoes/index.astro, reflexoes/[slug].astro, contato.astro, privacidade.astro, 404.astro
  layouts/Base.astro
  components/Header.astro, Hero.astro, StoryThread.astro, FeelingDisclosure.astro, ArticleCard.astro, Footer.astro
  content/reflexoes/
  config/professional.ts
  styles/tokens.css, global.css
public/images/
scripts/validate-production.mjs
```
Config: nome, CRP, bio, formação, abordagem, modalidades, público, cidade, endereço opcional, WhatsApp E.164, email, Instagram, domínio, flags de aprovação. Campos ausentes ficam null e seções não confirmadas não aparecem; build de produção falha se dados essenciais ou aprovação estiverem ausentes. Artigos: title, description, slug, author, publishedAt, reviewedAt, approved, tags, image, alt, references. Excluir rascunhos de sitemap e produção.
SEO: sitemap, robots, canonical, Open Graph, dados estruturados Person e WebSite com informações verificadas; sem review schema falso. Preview noindex. Hospedagem estática Cloudflare Pages ou equivalente, confirmar termos e custos atuais antes de contratar. HTTPS, headers de segurança, CSP testada, referrer-policy restritiva. Sem recursos externos desnecessários.
Contato: link wa.me com mensagem neutra, sem parâmetros clínicos. Sem embeds de terceiros por padrão. Não logar cliques individualizados. Search Console após verificação de domínio.

## Campos sugeridos para `src/config/professional.ts`
Atualizado em 07/12/2026 com os dados do Instagram e do Hudson. Cada campo tem valor e status: `confirmado` (pelo Hudson), `pendente` (Instagram público, falta aprovação dela) ou `demo` (inventado para demonstração). O `validate-production.mjs` deve falhar se algum campo essencial estiver com status diferente de `confirmado` ou `aprovado`.

| Campo | Valor atual | Status |
|---|---|---|
| nome | Ana Paula Santos | pendente |
| crp | 05/79600 | pendente |
| titulo | Psicóloga clínica | pendente |
| bio | texto em `conteudo/01-copy.md` (Sobre) | demo |
| formacao | graduação em Psicologia; formação complementar em ABA (sem instituição) | demo |
| abordagem | clínica, centrada na escuta, sem escola teórica citada | demo |
| areas | ansiedade; autoconhecimento; limites e relacionamentos; mudanças e transições; padrões familiares; inteligência emocional; desenvolvimento infantil e ABA (orientação a famílias) | demo (lista ampla pedida pelo Hudson) |
| modalidades | presencial em consultório; online após o expediente | confirmado |
| horarios | consultório em horário comercial; online à noite e sábados pela manhã | demo |
| publico | adultos e jovens; famílias (orientação) | demo |
| cidade | null (posts marcados em Niterói, RJ, não confirmam o consultório) | pendente |
| endereco | null ("endereço informado no agendamento") | demo |
| whatsapp | null | demo |
| email | anapaulasantospsi8@gmail.com | pendente |
| instagram | https://www.instagram.com/anapaulasantospsi8/ | pendente |
| linkedin | https://linkedin.com/in/ana-paula-santos-529758374 | pendente |
| duracaoSessao | cerca de 50 minutos | demo |
| valores | "informados no primeiro contato" | demo |
| dominio | null | pendente |
| fotos | `assets/instagram/` | pendente (consentimento) |

Exemplo de estrutura:
```ts
type Status = 'confirmado' | 'pendente' | 'demo' | 'aprovado';
interface Campo<T> { valor: T | null; status: Status; fonte?: string }

export const professional = {
  nome: { valor: 'Ana Paula Santos', status: 'pendente', fonte: 'bio do Instagram' },
  crp: { valor: '05/79600', status: 'pendente', fonte: 'bio do Instagram' },
  modalidades: {
    valor: ['presencial em consultório', 'online após o expediente'],
    status: 'confirmado',
    fonte: 'Hudson, 07/12/2026',
  },
  whatsapp: { valor: null, status: 'demo' },
  cidade: { valor: null, status: 'pendente' },
  // demais campos conforme a tabela
};
```
