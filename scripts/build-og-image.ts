// Gera public/og.jpg, a imagem de prévia de link (1200 × 630) usada por
// WhatsApp, LinkedIn e outros. Rode de novo se mudar o nome, o mascote ou a
// frase principal: node scripts/build-og-image.ts
import { readFileSync } from 'node:fs'
import { chromium } from '@playwright/test'

const dataUrl = (path: string, type: string) =>
  `data:${type};base64,${readFileSync(path).toString('base64')}`

const sans = dataUrl(
  'node_modules/@fontsource-variable/figtree/files/figtree-latin-wght-normal.woff2',
  'font/woff2',
)
const mono = dataUrl(
  'node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2',
  'font/woff2',
)
const logo = dataUrl('public/brand/logo.webp', 'image/webp')
const mascot = dataUrl('public/brand/mascote.webp', 'image/webp')

// Mesmas cores de src/styles/tokens.css. A graduação de 30 marcas repete a
// barra de progresso do teste, uma marca por pergunta.
const ticks = Array.from(
  { length: 30 },
  (_, i) => `<i style="height:${i % 5 === 0 ? 16 : 10}px"></i>`,
).join('')

const html = `<!doctype html>
<html lang="pt-BR"><head><style>
@font-face { font-family: Figtree; src: url(${sans}) format('woff2'); font-weight: 300 900; }
@font-face { font-family: Mono; src: url(${mono}) format('woff2'); font-weight: 100 800; }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; background: #faf8f4; color: #1f1b16;
  font-family: Figtree, sans-serif; display: grid;
  grid-template-columns: 1fr 440px; padding: 64px 72px; gap: 32px; }
.text { display: flex; flex-direction: column; }
.brand { display: flex; align-items: center; gap: 12px; font-size: 26px; font-weight: 500; }
.brand img { width: 52px; height: 52px; }
.brand span { font-family: Mono; font-size: 18px; color: #736a5f; font-weight: 400; }
h1 { margin-top: 56px; font-size: 64px; line-height: 1.08; font-weight: 500; letter-spacing: -0.02em; }
p { margin-top: 24px; font-size: 26px; line-height: 1.4; color: #5e554a; }
.foot { margin-top: auto; }
.ticks { display: flex; align-items: flex-end; gap: 10px; height: 16px; }
.ticks i { width: 2px; background: #8a8174; }
.ticks i:first-child { background: #6d28d9; }
.url { margin-top: 16px; font-family: Mono; font-size: 22px; color: #6d28d9; }
.mascot { align-self: center; width: 440px; height: 440px; }
</style></head><body>
<div class="text">
  <div class="brand"><img src="${logo}" alt="">Bússola Bugada <span>Café Bugado</span></div>
  <h1>Por qual área da tecnologia começar</h1>
  <p>Teste de carreira com 30 perguntas e 9 áreas</p>
  <div class="foot"><div class="ticks">${ticks}</div>
  <div class="url">bussola.cafebugado.com.br</div></div>
</div>
<img class="mascot" src="${mascot}" alt="">
</body></html>`

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
await page.setContent(html)
await page.evaluate(() => document.fonts.ready)
await page.screenshot({ path: 'public/og.jpg', type: 'jpeg', quality: 88 })
await browser.close()
console.log('public/og.jpg gerada')
