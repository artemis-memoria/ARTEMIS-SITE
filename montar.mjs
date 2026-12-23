// Makes public/esfera.js from src/esfera.js and the sphere of the app. Run: node montar.mjs
import { createRequire } from 'node:module'
const app = new URL('../ARTEMIS - SISTEMA/desktop/ui/', import.meta.url)
const { build } = createRequire(new URL('package.json', app))('esbuild')
const path = name => decodeURIComponent(new URL(name, app).pathname).replace(/^\/(?=[A-Za-z]:)/, '')
await build({
  entryPoints: ['src/esfera.js'], outfile: 'public/esfera.js', bundle: true, minify: true, format: 'iife', target: 'es2020', legalComments: 'inline',
  alias: { nucleo: path('src/artemisCore3d.js'), three: path('node_modules/three') },
})