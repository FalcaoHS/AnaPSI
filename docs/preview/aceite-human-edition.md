# Aceite da prévia Human Edition

Verificação local em 07/12/2026 sobre o HTML estático gerado por Astro. A aprovação visual se refere ao estudo Entre Páginas. O consentimento para publicar fotografias e a revisão profissional do conteúdo continuam pendentes.

| Critério de dev/aceite.md | Resultado |
|---|---|
| 1. Direção editorial e fotografias | Human Edition implementada. Retrato real do café, recortado para retirar a tipografia original. Ambiente ilustrativo aprovado no estudo. Consentimento das fotos para publicação pendente. |
| 2. Responsividade | 320, 390, 768, 1024 e 1440 px sem overflow na homepage. Capturas completas em 390, 768 e 1440. As 11 páginas passaram também em 390 px. |
| 3. Acessibilidade | H1 único por página. Skip link, foco, sumários nativos, Enter e Espaço testados. Axe sem violações nos testes A/AA selecionados. |
| 4. Movimento | Preferência de movimento reduzido desliga as sombras, o desenho progressivo e o movimento da pausa. A pausa abre por escolha do visitante, pode ser encerrada e devolve foco ao controle. |
| 5. Identidade e dados | Registro e canais continuam pendentes no cadastro. Formação, abordagem e áreas em demonstração ficam fora da apresentação. Validação bloqueia o build de produção. |
| 6. Conteúdo | Três rascunhos MDX acessíveis para revisão local. Aprovação profissional pendente. Sitemap da prévia vazio. |
| 7. Contato | Links de e-mail, Instagram e LinkedIn. WhatsApp permanece em demonstração até a inserção de número real. Entrega de mensagens não testada. |
| 8. Rede, cookies e trackers | Teste de rede da homepage com imagens carregadas, sem requisições a outras origens. Sem integração analítica, formulário ou armazenamento de respostas. |
| 9. Privacidade | Página de revisão identifica os serviços externos. Confirmar fornecedor, retenção e redação final com o responsável. |
| 10. Lighthouse mobile | 13.7.0, Chrome headless, loopback, simulação móvel, CPU 4×, RTT 150 ms. Desempenho 100, acessibilidade 100, SEO 69. A indexação está bloqueada de propósito na prévia. Repetir SEO depois de autorizar a indexação. |
| 11. Core Web Vitals | LCP 1,4 s e CLS 0,033 em laboratório. INP de campo indisponível. |
| 12. Build e navegação | Build de prévia gerou 11 páginas. Lint, TypeScript e testes locais passaram. Rotas, links, metadados, filtro por tema e código HTTP 404 verificados. Workflow de CI preparado, execução remota pendente. |
| 13. Indexação e segurança | Preview noindex com robots bloqueado. CSP gerada com hashes dos scripts e aplicada aos testes de navegador das 11 páginas. HTTPS depende da hospedagem. |
| 14. Entrega operacional | Comandos, ativos e reversão descritos no README. Domínio e hospedagem aguardam definição do titular. |
