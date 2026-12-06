// sw.js — 让单文件游戏秒开，并把"要不要更新"的决定权留在我们手里
//
// 策略：
//   1) 首次访问：把 index.html 存进 Cache Storage
//   2) 之后每次打开：直接从缓存返回（0 网络、秒开），同时后台拉 /version.json
//   3) 版本号变了 → 后台悄悄换掉缓存副本，用户下次打开就是新版
//      （想更激进可以改成 clients.claim + postMessage 弹提示，见文件末尾注释）
//
// 版本来源：CI 在部署时把 git commit SHA 写进 /version.json

const CACHE = 'lanternfall-cache'
const KEY_HTML = '/__cached_html'
const KEY_VER = '/__cached_version'
const VERSION_URL = '/version.json?ts=' // 加 ts 绕开任何中间缓存

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE)
      try {
        const res = await fetch('/', { cache: 'reload' })
        if (res.ok) await cache.put(KEY_HTML, res.clone())
        await syncVersion(cache, res)
      } catch {}
      await self.skipWaiting()
    })(),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys()
      await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
      await self.clients.claim()
    })(),
  )
})

async function readVersion(res) {
  try {
    const r = await fetch(VERSION_URL + Date.now(), { cache: 'no-store' })
    if (r.ok) return (await r.json()).v
  } catch {}
  return null
}

async function syncVersion(cache, htmlRes) {
  const v = await readVersion(htmlRes)
  if (!v) return null
  await cache.put(KEY_VER, new Response(JSON.stringify({ v }), { headers: { 'content-type': 'application/json' } }))
  return v
}

async function currentVersion(cache) {
  const r = await cache.match(KEY_VER)
  if (!r) return null
  try {
    return (await r.json()).v
  } catch {
    return null
  }
}

self.addEventListener('fetch', (event) => {
  const req = event.request
  if (req.method !== 'GET') return
  const url = new URL(req.url)
  if (url.origin !== self.location.origin) return

  const isDoc = req.mode === 'navigate' || url.pathname === '/' || url.pathname === '/index.html'
  if (!isDoc) {
    // 其他同源资源（favicon 等）：网络优先，失败回落缓存
    event.respondWith(fetch(req).catch(() => caches.match(req)))
    return
  }

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE)
      const cached = await cache.match(KEY_HTML)

      // 后台：比对版本，变了就换缓存（不影响本次返回）
      event.waitUntil(
        (async () => {
          try {
            const remote = await readVersion()
            const local = await currentVersion(cache)
            if (!remote) return
            if (local === remote) return
            const fresh = await fetch('/', { cache: 'reload' })
            if (!fresh.ok) return
            await cache.put(KEY_HTML, fresh.clone())
            await cache.put(
              KEY_VER,
              new Response(JSON.stringify({ v: remote }), { headers: { 'content-type': 'application/json' } }),
            )
            // 想立刻提示用户刷新，可以打开下面这行：
            // const cs = await self.clients.matchAll(); cs.forEach(c => c.postMessage({type:'update', v: remote}))
          } catch {}
        })(),
      )

      if (cached) return cached
      try {
        const res = await fetch(req)
        if (res.ok) await cache.put(KEY_HTML, res.clone())
        return res
      } catch {
        return new Response('offline', { status: 503 })
      }
    })(),
  )
})