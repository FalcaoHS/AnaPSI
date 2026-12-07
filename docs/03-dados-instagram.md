# Dados do Instagram e itens de demonstração

Atualizado em 07/12/2026. Este arquivo junta o que veio do perfil público @anapaulasantospsi8 e o que foi confirmado pelo Hudson, e mostra em qual parte do kit cada informação entra.

Legenda de status:
- **confirmado (Hudson)**: o Hudson confirmou.
- **pendente**: veio do Instagram público e ainda precisa da aprovação da Ana Paula.
- **[DEMO]**: inventado só para demonstração, a pedido do Hudson ("é só pra demonstrar"). Trocar ou remover antes de publicar.

## Itens [DEMO] para trocar antes do lançamento
1. Formação: "graduação em Psicologia" e "formação complementar em Análise do Comportamento Aplicada (ABA)", sem instituição nem ano. Está em `conteudo/01-copy.md` (Sobre).
2. Abordagem: o texto descreve um trabalho de base clínica com escuta e não cita escola teórica. Está em `conteudo/01-copy.md` e `conteudo/02-paginas.md`. A TCC aparece só como hashtag no Instagram e não foi confirmada como abordagem.
3. Horários: consultório "de segunda a sexta, em horário comercial" e online "à noite, após o expediente, e aos sábados pela manhã". Está em `conteudo/01-copy.md` (Modalidades) e no FAQ.
4. Endereço do consultório: nenhum endereço foi criado. O texto diz "endereço informado no agendamento" [DEMO]. Está em Contato.
5. WhatsApp: nenhum número foi criado, para não usar o número de outra pessoa. O botão fica como "WhatsApp [DEMO: número a inserir]".
6. Valores: "informados no primeiro contato" [DEMO]. Está no FAQ e em Contato.
7. Duração da sessão: cerca de 50 minutos [DEMO]. Está no FAQ e em Primeira sessão.
8. Política de cancelamento e reagendamento: "avisar com pelo menos 24 horas de antecedência" [DEMO]. Está no FAQ.
9. Plataforma do atendimento online: "chamada de vídeo por plataforma segura" [DEMO], sem nome de ferramenta.
10. Público: "adultos e jovens" [DEMO]. O Hudson pediu amplitude, mas a faixa etária exata não foi confirmada. Atendimento infantil aparece só dentro de "desenvolvimento infantil e ABA (orientação a famílias)".
11. Os três artigos completos em `conteudo/reflexoes/` e as introduções curtas das outras pautas em `conteudo/03-editorial.md` são rascunhos [DEMO], com `approved: false`.
12. Textos de Privacidade e 404 em `conteudo/02-paginas.md` são propostas [DEMO] de redação, sem dados reais de hospedagem.
13. Fotos: todas as fotos reais em `assets/instagram/` estão pendentes de consentimento da Ana Paula (ver `design/03-fotos.md`).

Não foram criados depoimentos de pacientes nem promessas de resultado.

## Dados do perfil
| Dado | Valor | Status | Onde entra no kit |
|---|---|---|---|
| Nome | Ana Paula Santos | pendente | Header, Sobre, rodapé, `professional.ts` (nome) |
| Instagram | @anapaulasantospsi8, https://www.instagram.com/anapaulasantospsi8/ | pendente | Contato, rodapé, `professional.ts` (Instagram) |
| Bio | 🎓Psicóloga Clínica \| ABA \| CRP 05/79600. Escuta qualificada, empatia e compromisso | pendente | Sobre, identificação profissional abaixo do hero |
| CRP | CRP 05/79600 | pendente | Sobre, rodapé, `professional.ts` (CRP) |
| E-mail | anapaulasantospsi8@gmail.com | pendente | Contato, Privacidade (canal), `professional.ts` (email) |
| LinkedIn | https://linkedin.com/in/ana-paula-santos-529758374 | pendente | Contato (opcional), rodapé |
| Modalidade presencial | Atende em consultório | confirmado (Hudson) | Modalidades, FAQ, Contato |
| Modalidade online | Atende online após o expediente | confirmado (Hudson) | Modalidades, FAQ, hero (linha de identificação) |
| Horários exatos | não informados | [DEMO] | Modalidades |
| Cidade | Posts marcados em Niterói, RJ | não confirmado como local do consultório; não usar no site | nenhum |
| Abordagem | TCC aparece só como hashtag | não confirmado; não usar como abordagem | nenhum |

## Temas dos posts e onde aproveitar
As datas dos posts não foram informadas, exceto quando indicado.
| Tema | Frases dos posts | Data | Onde entra | Status |
|---|---|---|---|---|
| Limites / dizer não | "Você não precisa se justificar por dizer não"; "Você pode ser gentil sem estar sempre disponível" | não informada | Artigo "Dizer não sem culpa"; área "Limites e relacionamentos" | pendente |
| Identidade | "Não é sua responsabilidade corrigir todas as versões de você que existem na cabeça dos outros" | não informada | Pauta 3 ("Quem somos além das expectativas dos outros?") | pendente |
| Mudança | "mudar de rota também é uma forma de cuidar de si"; "Não se cobre por ainda estar no processo" | não informada | Artigo "Mudar de rota também é uma forma de cuidar de si"; área "Mudanças e transições" | pendente |
| Padrões familiares / autonomia | "Isso não significa que estamos condenados a repetir nossa história" | não informada | Artigo "Não estamos condenados a repetir nossa história"; área "Padrões familiares" | pendente |
| Escuta | "A escuta do psicólogo é algo muito particular" | não informada | Psicoterapia (seção "Como eu trabalho") | pendente |
| Papel do paciente | "Terapia sozinha não faz milagre" | não informada | Pauta nova "O papel de quem faz terapia"; Primeira sessão | pendente |
| Inteligência emocional | Palestra com Mateus Levi, Teatro Gaylussac, Realengo | 14/08/2026 | Pauta nova "Inteligência emocional no dia a dia"; área "Inteligência emocional" | pendente |
| Mitomania | Post de psicoeducação | não informada | Pauta nova "Mitomania: entender sem rotular" | pendente |
| Inclusão PcD | Post sobre inclusão | 21/09/2026 (data pelo nome do arquivo da foto) | Pauta nova "Inclusão começa no jeito de olhar" | pendente |
| Propósito no trabalho | Post sobre propósito | não informada | Pauta nova "Propósito no trabalho" | pendente |
| ABA / autismo / hiperatividade | Posts sobre ABA, autismo e hiperatividade | não informada | Área "Desenvolvimento infantil e ABA (orientação a famílias)", como uma área entre outras | pendente |

## Posicionamento
O Hudson pediu que o site não pareça um atendimento de nicho. Por isso, o texto apresenta psicologia clínica ampla para adultos e jovens, e "Desenvolvimento infantil e ABA" aparece como uma das áreas, com foco em orientação a famílias. Isso é uma decisão de projeto do Hudson. A forma final depende da aprovação da Ana Paula.
