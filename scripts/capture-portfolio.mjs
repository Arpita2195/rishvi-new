/**
 * Takes the full-page screenshots of the websites on the Portfolio page.
 *
 *   node scripts/capture-portfolio.mjs                 all sites
 *   node scripts/capture-portfolio.mjs nkb-stays       one site
 *   node scripts/capture-portfolio.mjs --out=some/dir  somewhere else, to look first
 *
 * Needs Chrome (set CHROME to its path when it is elsewhere) and no packages. It writes the
 * pictures and their heights (data/screens.json), which the page reads.
 */
import { spawn } from 'node:child_process'
import { mkdtemp, readFile, rm, writeFile, mkdir } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'

const CHROME = process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const PORT = 9444
/** The window the site is seen in, and the width of the saved picture. */
const DEVICES = {
  desktop: { width: 1440, height: 900, saved: 1000, mobile: false },
  mobile: { width: 390, height: 844, saved: 360, mobile: true },
}
/** WebP cannot be taller than 16383 pixels. */
const MAX_SAVED_HEIGHT = 16000
const HEIGHTS = 'src/features/portfolio/data/screens.json'

const args = process.argv.slice(2)
const out = args.find(arg => arg.startsWith('--out='))?.slice(6) ?? 'public/portfolio/sites'
const wanted = args.filter(arg => !arg.startsWith('--'))

const content = await readFile('src/features/portfolio/data/content.ts', 'utf8')
const sites = [...content.matchAll(/website\(\s*'([\w-]+)',\s*'[^']*',\s*'(https:[^']+)'/g)]
  .map(([, slug, url]) => ({ slug, url }))
  .filter(({ slug }) => !wanted.length || wanted.includes(slug))

const wait = ms => new Promise(resolve => setTimeout(resolve, ms))
const profile = await mkdtemp(path.join(tmpdir(), 'capture-'))
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, '--hide-scrollbars', `--user-data-dir=${profile}`, 'about:blank'])

let page
for (let i = 0; i < 60 && !page; i++) {
  await wait(250)
  page = await fetch(`http://127.0.0.1:${PORT}/json`)
    .then(response => response.json())
    .then(list => list.find(target => target.type === 'page'))
    .catch(() => undefined)
}
if (!page) throw new Error('Chrome did not start')

const socket = new WebSocket(page.webSocketDebuggerUrl)
await new Promise(resolve => (socket.onopen = resolve))
let id = 0
const pending = new Map()
socket.onmessage = event => {
  const message = JSON.parse(event.data)
  pending.get(message.id)?.(message)
}
const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    pending.set(++id, ({ error, result }) => (error ? reject(new Error(error.message)) : resolve(result)))
    socket.send(JSON.stringify({ id, method, params }))
  })
const run = async expression => (await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result.value

/** Scrolls to the foot and back, so that pictures load and entrances happen. */
const scrollThrough = `(async () => {
  const pause = ms => new Promise(resolve => setTimeout(resolve, ms))
  document.querySelectorAll('img[loading="lazy"]').forEach(img => (img.loading = 'eager'))
  for (let y = 0; y < Math.min(document.documentElement.scrollHeight, 40000); y += innerHeight / 2) {
    scrollTo({ top: y, behavior: 'instant' })
    await pause(180)
  }
  await pause(800)
  scrollTo({ top: 0, behavior: 'instant' })
  await pause(3000)
})()`

/** Shows what waits for an animation and hides what floats over the page: chat, cookie notes, popups. */
const tidy = `(() => {
  const style = document.createElement('style')
  style.textContent = '.elementor-invisible{visibility:visible!important}[data-aos],.wow{opacity:1!important;visibility:visible!important;transform:none!important}*,*::before,*::after{scroll-behavior:auto!important;transition:none!important;animation-duration:1ms!important;animation-delay:0s!important}'
  document.head.append(style)
  for (const element of document.querySelectorAll('body *')) {
    const { position } = getComputedStyle(element)
    const box = element.getBoundingClientRect()
    const isHeader = box.top < 10 && box.height < innerHeight / 3 && box.width > innerWidth * 0.8
    const isNote = /cookie|consent|popup|whatsapp|tawk|chat/i.test(element.id + ' ' + element.getAttribute('class'))
    if ((position === 'fixed' && !isHeader) || (isNote && position !== 'static' && position !== 'relative')) {
      element.style.setProperty('display', 'none', 'important')
    }
  }
})()`

const heights = JSON.parse(await readFile(HEIGHTS, 'utf8').catch(() => '{}'))
await mkdir(out, { recursive: true })
await send('Page.enable')
// Most sites then show everything at once instead of revealing it while scrolling
await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] })

for (const { slug, url } of sites) {
  for (const [device, { width, height, saved, mobile }] of Object.entries(DEVICES)) {
    try {
      await send('Emulation.setDeviceMetricsOverride', { width, height, mobile, deviceScaleFactor: 1 })
      await send('Page.navigate', { url })
      await wait(5000)
      await run(scrollThrough)
      await run(tidy)
      await wait(500)
      const { cssContentSize } = await send('Page.getLayoutMetrics')
      const full = Math.ceil(cssContentSize.height)
      // A page too tall for the format is saved narrower, never cut off
      const scale = Math.min(saved / width, MAX_SAVED_HEIGHT / full)
      const { data } = await send('Page.captureScreenshot', {
        format: 'webp',
        quality: 72,
        // Beyond the window without making it taller, so full-height sections keep their size
        captureBeyondViewport: true,
        clip: { x: 0, y: 0, width, height: full, scale },
      })
      const picture = Buffer.from(data, 'base64')
      await writeFile(path.join(out, `${slug}-${device}.webp`), picture)
      // The card shows only the top, so it does not have to load the whole page
      if (device === 'desktop') {
        const top = await send('Page.captureScreenshot', {
          format: 'webp',
          quality: 80,
          captureBeyondViewport: true,
          clip: { x: 0, y: 0, width, height: width * 0.75, scale: saved / width },
        })
        await writeFile(path.join(out, `${slug}-card.webp`), Buffer.from(top.data, 'base64'))
      }
      // The height at the usual width, so the page keeps its shape
      heights[slug] = { ...heights[slug], [device]: Math.round((full * saved) / width) }
      console.log(`${slug} ${device}: ${saved} x ${heights[slug][device]}, ${Math.round(picture.length / 1024)} KB`)
    } catch (error) {
      console.error(`${slug} ${device}: ${error.message}`)
      process.exitCode = 1
    }
  }
}

if (out === 'public/portfolio/sites') await writeFile(HEIGHTS, JSON.stringify(heights, null, 2) + '\n')
else await writeFile(path.join(out, 'screens.json'), JSON.stringify(heights, null, 2) + '\n')

socket.close()
chrome.kill()
await wait(500)
await rm(profile, { recursive: true, force: true }).catch(() => {})
