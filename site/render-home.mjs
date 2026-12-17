// Run after npm run build -- --static. Capture the opening frame without UI.
import { chromium } from 'playwright'
import { build } from 'esbuild'
import { writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'

const bundle = await build({entryPoints:['site/cinematic.js'], bundle:true, write:false})
const browser = await chromium.launch({channel:process.env.CHROME_CHANNEL})
try {
  const page = await browser.newPage({viewport:{width:1920, height:900}, reducedMotion:'reduce'})
  let requests = 0
  await page.route('https://preview.invalid/**', route => {
    const path = new URL(route.request().url()).pathname
    if (path === '/') return route.fulfill({path:'site/index.html'})
    if (path === '/style.css') return route.fulfill({path:'site/style.css'})
    if (path === '/cinematic.js') return route.fulfill({body:bundle.outputFiles[0].text, contentType:'text/javascript'})
    if (path === '/explore/shell.glb') {
      requests++
      return route.fulfill({path:'dist/form/shell.glb'})
    }
    return route.abort()
  })
  await page.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function(type, options) {
      return get.call(this, type, {...options, preserveDrawingBuffer:true})
    }
  })
  await page.goto('https://preview.invalid/')
  await page.addStyleTag({content:'.hero {height:900px}'})
  await page.getByText('Play motion').waitFor()
  assert.equal(requests, 0)
  await page.locator('.motion').click()
  await page.waitForSelector('canvas.ready')
  await page.locator('.motion').click()
  assert.equal(await page.locator('.motion').textContent(), 'Play motion')
  const image = await page.locator('canvas').evaluate(canvas => {
    if (canvas.width !== 1920 || canvas.height !== 900) throw Error('Unexpected poster dimensions')
    return canvas.toDataURL('image/webp', 0.95)
  })
  assert(image.startsWith('data:image/webp;base64,'))
  writeFileSync('site/titanic-aerial.webp', Buffer.from(image.split(',')[1], 'base64'))
} finally {
  await browser.close()
}
