// _worker.js — Pages 高级模式
//
// 两件事：
// 1) 未知路径不再回落成 200 + 1.79 MB 的 index.html（扫描器最爱）
// 2) 给首页加 ETag + 缓存头，让重复访问走 304 / 边缘缓存，而不是每次重下 1.79 MB
//
// 版本号由 CI 在部署前替换成 commit SHA（见 .github/workflows/deploy.yml），
// 这样每次部署 ETag 自动变化，浏览器不会拿到过期的缓存。
const VERSION = '__VERSION__'

const NOT_FOUND = () =>
  new Response('Not Found', {
    status: 404,
    headers: {
      'content-type': 'text/plain; charset=utf-8',
      'x-robots-tag': 'noindex',
      'cache-control': 'no-store',
    },
  })

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url)
    const p = url.pathname.toLowerCase()

    // 1) 扫描器特征：直接 404，别回 index.html
    const BAD =
      /(^|\/)\.(env|git|svn|hg|aws|npmrc|my\.cnf|htpasswd|htaccess|ds_store|claude|continue|docker|vscode)(\.|\/|$)|\.(php|asp|aspx|jsp|cgi|bak|old|sql|log|ini|cnf|yml|yaml)$|\/(wp-|xmlrpc|wlwmanifest|phpmyadmin|adminer|actuator|server-status)|(credentials|secrets|auth|service-account)\.json|recentservers\.xml|parameters\.yml|(litellm|openai-proxy|bedrock|dify|n8n)/
    if (BAD.test(p) || p.includes('%2e') || p.includes('%252e')) return NOT_FOUND()

    const res = await env.ASSETS.fetch(request)

    // 2) 兜底：未知路径若仍回落成 HTML，照样 404
    const ct = res.headers.get('content-type') || ''
    const isHome = p === '/' || p === '/index.html'
    if (res.ok && !isHome && ct.includes('text/html')) return NOT_FOUND()

    // 3) 首页：加 ETag + 缓存策略
    //    - 浏览器：max-age=300 内直接用本地缓存，之后带 If-None-Match 来问，命中就 304
    //    - 边缘：s-maxage=86400，站点在 CDN 上缓存一天，回源几乎为零
    if (isHome && res.ok) {
      const etag = `"${VERSION}"`
      const headers = new Headers(res.headers)
      headers.set('etag', etag)
      headers.set('cache-control', 'public, max-age=300, s-maxage=86400, must-revalidate')
      headers.delete('vary')
      headers.set('vary', 'accept-encoding')

      const inm = request.headers.get('if-none-match')
      if (inm && inm.split(',').map((s) => s.trim()).includes(etag)) {
        return new Response(null, { status: 304, headers })
      }
      return new Response(res.body, { status: res.status, headers })
    }

    // 4) 其余静态资源（favicon 等）：短缓存，够用
    if (res.ok) {
      const headers = new Headers(res.headers)
      headers.set('cache-control', 'public, max-age=3600')
      return new Response(res.body, { status: res.status, headers })
    }

    return res
  },
}