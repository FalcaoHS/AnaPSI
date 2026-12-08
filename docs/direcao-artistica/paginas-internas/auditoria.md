# Auditoria das páginas internas

Estudo visual na branch `reconstrucao-paginas-internas`. A homepage, a experiência Um instante para você e as rotas do site não foram alteradas. Estes arquivos são mockups para aprovação. A implementação só começa depois do aceite.

## O que está reprovado hoje

Sobre, psicoterapia, primeira sessão, reflexões, artigo, contato, 404 e privacidade passam pelo mesmo layout `Reading`: folha, rótulo, título e parágrafos. A diferença em relação à homepage é de obra, não de um ajuste de margem.

## O que estes estudos propõem

Cada HTML em `docs/direcao-artistica/paginas-internas/` é uma composição própria, em 1440 e em 390, com a paleta, a Cormorant, a DM Sans, a marca e o fio já aprovados.

- `sobre.html` abre em verde profundo com o retrato real do café. Os capítulos de biografia, trajetória, formação, abordagem, princípios e eventos ficam desenhados e vazios.
- `psicoterapia.html` abre com uma fotografia ambiental nova, que não é consultório. O fio organiza o processo. Abordagem e áreas não são listadas.
- `primeira-sessao.html` narra antes, encontro, combinados e depois, e conserva as perguntas frequentes sem transformar duração, valores ou sigilo em regra publicada.
- `reflexoes.html` é a revista Entre Pensamentos, com capa principal, duas capas secundárias e filtro por tema. Os três textos seguem marcados como rascunho.
- `artigo.html` usa o rascunho Mudar de rota, sem mudar o sentido. A leitura estimada é de 3 minutos (682 palavras). Há capa, progresso, citação, as perguntas que já estavam no texto, compartilhamento, autora e relacionados.
- `contato.html` coloca o WhatsApp confirmado como ação principal. E-mail, Instagram e LinkedIn ficam secundários. Não há formulário.
- `404.html` usa o fio como um caminho que muda, com o texto pedido e o retorno à homepage. No site, a rota precisa continuar respondendo HTTP 404. Este arquivo estático não simula esse status.

## Confirmado e usado

- Atendimento em consultório e online, após o expediente.
- WhatsApp +55 21 99284-1630 e a mensagem de primeiro contato já gravada.
- Retratos e fotografias que já estão no acervo do site. Nenhum rosto foi gerado.

## Pendente, de propósito fora do texto final

- Nome, título e CRP aparecem na marca, como na homepage, mas seguem com status pendente em `src/config/professional.ts`.
- Biografia, trajetória, princípios, vídeo, formação, abordagem, áreas, público, horários detalhados, duração, valores, cancelamento, plataforma, cidade e endereço.
- E-mail, Instagram e LinkedIn estão no estudo como canais secundários, com o mesmo status pendente da configuração.
- As três reflexões estão com `approved: false` e `demo: true`. Não devem ir a produção.
- As fotos de auditório não recebem legenda de evento. A participação não está confirmada.
- Privacidade continua um texto em revisão. O responsável, o CRP, a hospedagem, os cookies e o e-mail dos direitos ainda não fecham uma política. Esta rodada não redesenha essa página e não a trata como pronta.

## Ativos novos

Em `ativos/`: luz da psicoterapia, limiar da primeira sessão e três capas da revista. São fotografias ambientais e naturezas-mortas. A otimização para WebP fica para a implementação, depois do aceite.
