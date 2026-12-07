# Fotos reais do Instagram

Atualizado em 07/12/2026. As fotos reais da Ana Paula ficam em `assets/instagram/`. São 14 fotos do perfil público @anapaulasantospsi8, sem as marcadas como IA. A origem de cada arquivo (URL do CDN do Instagram) está em `assets/instagram/urls.txt`.

**Todas as fotos estão pendentes de consentimento da Ana Paula.** Usar só em demonstração e preview até ela autorizar. Não usar IA para alterar a aparência dela. Fotos com outras pessoas também dependem do consentimento dessas pessoas.

## Inventário e uso sugerido
| Arquivo | Tamanho (px) | O que mostra | Uso sugerido | Observação |
|---|---|---|---|---|
| 2026-10-17-evento-macacao-bolinhas-1.jpg | 2618×3321 | Ana Paula em pé, sozinha, num teatro com poltronas azuis, macacão estampado. Vertical. | **Hero** (opção 1) | Sem texto. Boa luz, vertical 4:5 aproximado. |
| 2026-12-04-folhas-outono-reel-capa.jpg | 1320×2347 | Ana Paula de costas, caminhando por um caminho com folhas de outono. Vertical. | **Hero** (opção 2) | Sem texto. Capa de reel; conferir nitidez em telas grandes. |
| 2026-08-14-palestra-teatro-1.jpg | 2289×3052 | Ana Paula de macacão vermelho no corredor de um teatro com poltronas. | **Sobre** (opção 1) | Pessoas da plateia aparecem pequenas e desfocadas ao fundo; tela ao fundo com texto do evento. |
| 2026-08-14-palestra-teatro-2.jpg | 1998×2664 | Ana Paula de vermelho ao lado de Mateus Levi, na palestra de inteligência emocional (14/08/2026). | **Sobre** (opção 2) ou Reflexões (inteligência emocional) | Mostra outra pessoa: precisa do consentimento dele também. |
| 2026-09-21-inclusao-2.jpg | 3648×4096 | Ana Paula na rua, com camiseta branca, prédios ao fundo, numa corrida de inclusão (21/09). | Seção ou pauta de **inclusão** | A faixa de largada ao fundo diz "Niterói" e o nome da corrida. Outras pessoas aparecem pequenas ao fundo. |
| 2026-09-21-inclusao-1.jpg | 3648×4096 | Ana Paula com medalha diante do banner da corrida de inclusão. | Inclusão (alternativa) | Banner com a marca da Prefeitura de Niterói e de patrocinadores ao fundo. Evitar se não quiser associar o site a uma cidade. |
| 2026-04-12-praia.jpg | 1365×1820 | Ana Paula numa praia, ao lado de um coqueiro, com um texto grande sobreposto ("Nem tudo que é terapêutico é terapia..."). | Reserva, só depois de cortar o texto | |
| 2026-10-17-evento-macacao-bolinhas-2.jpg | 1823×2313 | Ana Paula ao lado de outra mulher, no teatro. | Reserva | Mostra outra pessoa. |
| 2026-12-01-cafe.jpg | 1104×1440 | Ana Paula sorrindo numa mesa de café. | Reflexões (limites / dizer não), depois de cortar | Tem texto sobreposto ("Você não precisa se justificar.") e assinatura: precisa cortar. |
| 2026-11-25-por-do-sol-mar.jpg | 1392×1120 | Silhueta de uma pessoa sentada diante do pôr do sol no mar. Horizontal. | Respiro ou artigo sobre mudanças, depois de cortar | Tem texto sobreposto: precisa cortar. Não dá para identificar quem é a pessoa. |
| 2025-06-02-notebook.jpg | 1324×1365 | Ana Paula sentada à mesa com um notebook Dell, olhando para a tela. | **Trabalho / atendimento online** | Quase quadrada (1324×1365), resolução menor. |
| perfil.jpg | 150×150 | Foto de perfil, Ana Paula de branco. | Só avatar ou favicon | Resolução baixa demais para outras áreas. |
| 2026-08-14-palestra-teatro-3.jpg | 3024×4032 | Tela de projeção com frase. | **Não usar** | Mostra principalmente o slide. |
| 2026-08-14-palestra-teatro-4.jpg | 3024×4032 | Palestrante no palco. | **Não usar** | Mostra principalmente o palestrante, não a Ana Paula. |

## Excluídas por serem marcadas como IA
Posts de 05/12/2026, 23/11/2026 e 03/08/2026. Não foram baixados e não devem ser usados para representar a profissional.

## Substituição dos ativos gerados
| Ativo previsto em `prompts/02-assets.md` | Passa a usar |
|---|---|
| hero-ambiente.webp (4:5, sala vazia gerada) | 2026-10-17-evento-macacao-bolinhas-1.jpg ou 2026-12-04-folhas-outono-reel-capa.jpg (hero com foto real) |
| artigo-descanso.webp | 2026-04-12-praia.jpg, depois de cortar o texto (ou manter o gerado) |
| artigo-limites.webp | 2026-12-01-cafe.jpg, depois de cortar o texto |
| artigo-identidade.webp | 2026-11-25-por-do-sol-mar.jpg, depois de cortar o texto (ou manter o gerado) |
| textura.webp | continua gerado (não há foto equivalente) |

Se a foto real não for autorizada, volta a valer a imagem ambiental gerada, sempre sem pessoas.

## Preparação
- Guardar os originais em `assets/instagram/` fora do bundle. Copiar para `public/images/` só as versões exportadas e aprovadas.
- Exportar WebP/AVIF em 480/800/1200/1600px, com largura e altura explícitas.
- Cortes: remover textos sobrepostos de cafe, pôr do sol e praia e o texto verde do notebook. Não cortar de um jeito que mude o sentido da foto.
- Fotos com outras pessoas (palestra-teatro-2, evento-macacao-bolinhas-2): usar só com consentimento de todos.
