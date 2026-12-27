# ARMAGEDON — ALERTA VIGILANTE: clique fantasma no PC

Data: 2026-12-27. Ordem do dono.

## O perigo
A versao de computador do KORVIL (`korvil-app/korvil-app`, `versoes/computador/korvil-kai-pc.pyw`) aceitava pedidos mesh `tipo:"toque"` e clicava de verdade no Windows (`mouse_event`). Sem coordenadas, clicava sempre no meio da tela (x/y padrao 0.5/0.5): clica-clica fantasma no mesmo lugar, travando o dono, sem ele conseguir desativar.

## Regra do dono (vale antes de acontecer de novo)
- O dono e quem tem permissao para tudo. Nenhum aparelho, app, config salva ou BOTAO MESTRE pode ativar funcao perigosa sozinho, nem com um toque sem perceber.
- Funcao perigosa nasce DESATIVADA, visivel mas ainda nao apta para ativar, ate o dono mandar reativar no codigo.
- Coisa de perigo vai primeiro para o ARMAGEDON, vigilante de alerta/aviso, para prevenir antes de acontecer.
- A ideia do clique fantasma (navegar/clicar sozinho pelo dono, como um browser) fica guardada para evoluir nas guias, com calma e seguranca. Nao apagar a ideia; nao deixar o bug louco ativo.

## Estado
Desativado no codigo do PC em 2026-12-27 (commit d68d6cf9ba606b9dba1585d5171fc40a7a8f5477 em korvil-app/korvil-app): toque/tecla remotos recusados, botao mestre nao reativa, config antiga nao reativa, sem coordenada nao clica.

## TV Box / plug inteligente
A TV Box no plug inteligente e a ponte/memoriazinha local do KORVIL (funciona localmente, 24h, leve/compactado via connector.kod, sem pesar). Ela recebe primeiro, refina/corrige rapido e manda ao repositorio; offline sincroniza quando voltar. Nao foi provado que o plug causou o clique; a causa encontrada foi a funcao de toque remoto no PC.
