// The example under "Como funciona": what each AI receives grows with the days. Without this script, Monday stays readable.
const days = [
  { ia: 'Claude Code', voce: 'Quero um site para a padaria. Tem que mostrar o cardápio e funcionar bem no celular.',
    resposta: 'Fiz a página inicial e o cardápio. Falta escolher como receber as encomendas.',
    notas: ['Página inicial e cardápio prontos', 'Precisa funcionar bem no celular', 'Falta decidir as encomendas'], antes: 0 },
  { ia: 'Codex', voce: 'Vamos continuar o site da padaria.',
    resposta: 'A página inicial e o cardápio já estão prontos, e falta decidir as encomendas. Prefere um formulário ou o WhatsApp?',
    notas: ['Página inicial e cardápio prontos', 'Precisa funcionar bem no celular', 'Encomendas pelo WhatsApp, escolha sua', 'Falta colocar as fotos dos bolos'], antes: 2 },
  { ia: 'Antigravity', voce: 'O que falta no site da padaria?',
    resposta: 'Só as fotos dos bolos. As encomendas já vão para o WhatsApp, como você escolheu na terça. Se me passar as fotos, eu coloco.',
    notas: ['Página inicial e cardápio prontos', 'Precisa funcionar bem no celular', 'Encomendas pelo WhatsApp, escolha sua', 'Fotos dos bolos pedidas a você'], antes: 3 },
]
const tabs = [...document.querySelectorAll('.days [role=tab]')]
const scene = document.getElementById('cena')
const put = (name, text) => { scene.querySelector(`[data-${name}]`).textContent = text }

function show(index) {
  const day = days[index]
  tabs.forEach((tab, position) => { tab.setAttribute('aria-selected', position === index); tab.tabIndex = position === index ? 0 : -1 })
  scene.setAttribute('aria-labelledby', tabs[index].id)
  put('voce', day.voce); put('ia', day.ia); put('resposta', day.resposta)
  scene.querySelector('[data-notas]').replaceChildren(...day.notas.map((text, position) => {
    const item = document.createElement('li')
    item.textContent = text
    if (position >= day.antes) item.className = 'new'
    return item
  }))
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => show(index))
  tab.addEventListener('keydown', event => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
    if (!step) return
    const next = (index + step + tabs.length) % tabs.length
    show(next); tabs[next].focus()
  })
})
