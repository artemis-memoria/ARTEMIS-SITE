// The ARTEMIS core, the same object the app draws, turning at the top of the page.
// Built into public/esfera.js (see README). The still symbol stays in place until the first frame, and if there is no WebGL.
import { PerspectiveCamera, Scene, WebGLRenderer } from 'three'
import { buildCoreObject } from 'nucleo'

for (const host of document.querySelectorAll('[data-esfera]')) start(host)

function start(host) {
  let renderer
  try { renderer = new WebGLRenderer({ alpha: true, antialias: true }) } catch { return }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.setClearColor(0x000000, 0)
  const scene = new Scene()
  const camera = new PerspectiveCamera(35, 1, 1, 1000)
  camera.position.set(0, 14, 128)
  camera.lookAt(0, 0, 0)
  const core = buildCoreObject({}, { title: false })
  scene.add(core)

  const still = window.matchMedia('(prefers-reduced-motion: reduce)')
  let visible = true, last = 0, angle = 0, pull = 0, wanted = 0
  const draw = () => renderer.render(scene, camera)
  const fit = () => { const size = host.clientWidth; if (size) { renderer.setSize(size, size); draw() } }
  const turn = time => {
    requestAnimationFrame(turn)
    if (still.matches || document.hidden || !visible || time - last < 33) return // ~30 fps, and nothing while out of sight
    const step = Math.min((time - last) / 1000, .1)
    last = time
    pull += (wanted - pull) * Math.min(step * 3, 1)
    angle += step * .2
    core.rotation.y = angle + pull * .5
    core.rotation.x = Math.sin(time / 4000) * .12
    draw()
  }
  window.addEventListener('pointermove', event => { wanted = event.clientX / window.innerWidth - .5 }, { passive: true })
  new IntersectionObserver(entries => { visible = entries[0].isIntersecting }).observe(host)
  new ResizeObserver(fit).observe(host)
  host.append(renderer.domElement)
  fit()
  host.classList.add('is-live')
  requestAnimationFrame(turn)
}
