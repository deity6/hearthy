// sw.js — 让单文件游戏秒开，并把"要不要更新"的决定权留在我们手里
//
// 策略：
//   1) 首次访问：把 index.html 存进 Cache Storage
//   2) 之后每次打开：直接从缓存返回（0 网络、秒开）
//   3) 后台拉 /version.json（CI 写入 commit SHA）；版本变了就悄悄换掉缓存副本，
//      用户下次打开就是新版——更新由我们控制，不依赖任何 HTTP 缓存猜谜。
//
// 注意：event.waitUntil 必须在事件回调里同步调用，不能塞进 respondWith 的异步链，
//      否则会抛 InvalidStateError，后台更新静默失效（第一版就踩了这个坑）。

const CACHE = 'lanternfall-cache'
const KEY_HTML = '/__cached_html'
const KEY_VER = '/__cached_version'
const VERSION_URL = '/version.json'

async function readRemoteVersion() {
  try {
    const r = await fetch(`${VERSION_URL}?ts=${Date.now()}`, { cache: 'no-store' })
    if (!r.ok) return null
    const j = await r.json()
    return j && j.v ? String(j.v) : null
  } catch {
    return null
  }
}

async function readLocalVersion(cache) {
  const r = await cache.match(KEY_VER)
  if (!r) return null
  try {
    const j = await r.json()
    return j && j.v ? String(j.v) : null
  } catch {
    return null
  }
}

async function storeVersion(cache, v) {
  await cache.put(KEY_VER, new Response(JSON.stringify({ v }), { headers: { 'content-type': 'application/json' } }))
}

async function refreshIfStale() {
  const cache = await caches.open(CACHE)
  const remote = await readRemoteVersion()
  if (!remote) return
  const local = await readLocalVersion(cache)
  if (local === remote) return
  const fresh = await fetch('/', { cache: 'reload' })
  if (!fresh || !fresh.ok) return
  await cache.put(KEY_HTML, fresh.clone())
  await storeVersion(cache, remote)
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      try {
        const cache = await caches.open(CACHE)
        const res = await fetch('/', { cache: 'reload' })
        if (res && res.ok) await cache.put(KEY_HTML, res.clone())
        const v = await readRemoteVersion()
        if (v) await storeVersion(cache, v)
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

self.addEventListener('fetch', (event) => {
  const req = event.request
  if (req.method !== 'GET') return
  const url = new URL(req.url)
  if (url.origin !== self.location.origin) return

  // 只有首页才走缓存；/zzz123 这种未知路径要保持 404（不能被 SW 兜成游戏）
  const isDoc = url.pathname === '/' || url.pathname === '/index.html'
  if (!isDoc) {
    event.respondWith(fetch(req).catch(() => caches.match(req)))
    return
  }

  // 同步注册后台更新（必须在这里，不能放进下面的 async 里）
  event.waitUntil(refreshIfStale())

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE)
      const cached = await cache.match(KEY_HTML)
      if (cached) return cached
      try {
        const res = await fetch(req)
        if (res && res.ok) await cache.put(KEY_HTML, res.clone())
        return res
      } catch {
        return new Response('offline', { status: 503 })
      }
    })(),
  )
})