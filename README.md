# Ana Paula Santos — Entre Páginas, Human Edition

Site estático em Astro e TypeScript strict, com Reflexões em MDX. A branch de desenvolvimento é dev. O kit de especificação original permanece nas pastas de conteúdo, design, desenvolvimento e briefing.

## Rodar localmente

Com Node 24, execute `npm ci` e `npm run dev`. Para reproduzir a prévia entregue, use `npm run build:preview` e `npm run preview -- --host 127.0.0.1 --port 4321`. A rota inicial é http://127.0.0.1:4321/.

## Conferir uma alteração

Use `npm run lint` e `npm run check`. Com a prévia estática em execução e o Google Chrome instalado, `npm test` verifica navegação, acessibilidade, CSP e capturas em docs/preview. O CI usa o mesmo fluxo. Consulte o [aceite Human Edition](docs/preview/aceite-human-edition.md).

## Conteúdo e publicação

Os textos do kit ficam em conteudo/. A coleção usada pelo site fica em src/content/reflexoes/. Ao revisar um artigo, mantenha ambos alinhados, confirme autoria e referências, e registre revisão e status. Registre dados e aprovações em src/config/professional.ts. O domínio deve ser uma URL HTTPS completa. As seções profissionais condicionais exibem os valores de formação, abordagem e áreas quando confirmados. Substitua referências internas por redação profissional revisada antes de confirmar esses campos.

A prévia publicada fica em https://falcaohs.github.io/AnaPSI/. A branch gh-pages recebe a saída de `build:preview`, com `SITE` e `BASE_PATH` apontando para esse endereço. Os rascunhos continuam com noindex e o build de produção segue bloqueado até `npm run validate-production` passar.

A prévia inclui rascunhos com noindex. Para preparar produção, revise fotos, dados, conteúdo, privacidade e consentimentos com a profissional. Execute `npm run validate-production` e `npm run build`. O segundo comando verifica também o HTML final contra marcas de demonstração. Somente após autorização, o titular poderá publicar a saída dist/ em um host estático com HTTPS, resposta 404 apropriada e suporte às regras de dist/_headers ou equivalentes. Refaça o checklist no domínio final. Para reverter, restaure a versão estática anteriormente aprovada no histórico da hospedagem e reproduza-a a partir do commit correspondente.

## Ativos e licenças

- Retrato do café oriundo de assets/instagram/2026-12-01-cafe.jpg. Apenas recorte e otimização WebP. Origem e pendências em design/03-fotos.md e assets/instagram/urls.txt. As demais fotos do kit conservam as mesmas condições.
- A poltrona e o papel são ativos ilustrativos gerados para o estudo aprovado em docs/direcao-artistica/entre-paginas. A projeção de folhas deriva da luz do estudo. A sombra de caixilho e os desenhos do fio são composições locais. O ambiente não é identificado como consultório da profissional.
- Fontes Cormorant Garamond e DM Sans servidas localmente via Fontsource. Os termos OFL estão nos arquivos LICENSE dos dois pacotes e em public/licencas/.

A apresentação usa a foto real da Ana Paula com o notebook como pôster. Quando houver gravação aprovada, preencha apresentacao com os caminhos do MP4, legendas WebVTT e transcrição. O encerramento usa uma imagem ambiental de porta aberta gerada no ImageGen.
