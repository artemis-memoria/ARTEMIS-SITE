// Refaz public/licencas.html com as listas do programa, que precisa estar na pasta ao lado: node licencas.mjs
import { readFileSync, writeFileSync } from 'node:fs'

const program = new URL('../ARTEMIS%20-%20SISTEMA/', import.meta.url)
const read = path => readFileSync(new URL(path, program), 'utf8')
const safe = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const [rights] = read('LICENSE').split(/\r?\n/)
const author = rights.match(/^Copyright \d+ ([^.]+)\./)[1]
const groups = JSON.parse(read('artemis/templates/sobre/componentes.json'))
groups.push({ titulo: 'Extensão Peças 3D (só entra se for instalada)', itens: JSON.parse(read('artemis/templates/extensoes/pecas-3d/licencas.json')) })
// Sem números de versão, para a página não mudar a cada versão nova.
const list = items => [...new Map(items.map(item => [`${item.nome}|${item.licenca}`, item])).values()]
  .map(item => `<li><span>${safe(item.nome)}</span><span>${safe(item.licenca)}</span></li>`).join('\n          ')

writeFileSync(new URL('public/licencas.html', import.meta.url), `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Sobre e licenças da ARTEMIS</title>
<meta name="description" content="Quem criou a ARTEMIS, os direitos do programa e as licenças dos componentes de terceiros.">
<meta name="author" content="${author}">
<meta name="theme-color" content="#080d16">
<link rel="icon" href="simbolo-96.png">
<link rel="apple-touch-icon" href="icone-180.png">
<link rel="stylesheet" href="estilo.css">
</head>
<body>
<header class="top"><div class="wrap"><a class="brand" href="./"><img src="simbolo-96.png" alt="" width="32" height="32">ARTEMIS</a></div></header>
<main class="legal wrap">
  <h1>Sobre e licenças</h1>
  <dl>
    <div><dt>Criador</dt><dd>${author}</dd></div>
    <div><dt>Direitos</dt><dd>${safe(rights)}</dd></div>
    <div><dt>Uso</dt><dd>Por enquanto, é gratuito para baixar e usar.</dd></div>
  </dl>
  <h2>Componentes de terceiros</h2>
  <p>A ARTEMIS usa partes feitas por outras pessoas, que continuam com as licenças dos seus autores. Os textos completos estão no arquivo <b>LICENCAS-DE-TERCEIROS.txt</b>, dentro do instalador. A esfera animada desta página usa a biblioteca three.js, de licença MIT.</p>
  ${groups.map(group => `<details><summary>${safe(group.titulo)}</summary>
        <ul>
          ${list(group.itens)}
        </ul></details>`).join('\n  ')}
</main>
<footer class="wrap">
  <p><img src="simbolo-96.png" alt="" width="28" height="28">${safe(rights.replace(/^Copyright/, '©').replace(/ Proibido.*/, ''))}</p>
  <p><a href="./">Voltar para a página da ARTEMIS</a></p>
</footer>
</body>
</html>
`)
