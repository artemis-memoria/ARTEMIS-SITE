# Página da ARTEMIS

Página estática: o que vai para a Vercel é a pasta `public`. Não carrega nada de outros sites.

- O botão **Baixar** aponta para `/baixar`, e o `vercel.json` leva ao instalador da versão mais nova no repositório público.
- A página não cita número de versão, então não muda a cada versão nova.
- Para ver neste PC, servir a pasta `public` com qualquer servidor local.
- Nada pessoal entra aqui: nem caminhos, nem textos da memória. O único nome é o do criador, nos direitos (pedido dele em 23/12/2026).
- `node licencas.mjs` refaz `public/licencas.html` com as listas do programa.
- A esfera animada é a mesma do aplicativo. `node montar.mjs` refaz `public/esfera.js` a partir de `src/esfera.js` e do código do programa, que precisa estar na pasta ao lado.
- As telas são do programa de verdade, com uma memória de exemplo inventada.
