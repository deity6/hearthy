// _worker.js — Pages 高级模式：只把首页交给 index.html，其余未知路径一律 404
//
// 背景：默认的 SPA 回落会把任意路径（/index.php、/.env、/zzz123）都返回 200 + 1.79 MB 的
//      index.html，扫描器据此认为"有货"，于是反复探测、每次吃满带宽。
//
// 这个文件放在部署目录根部即启用"高级模式"。高级模式下 Pages 不再自动回落，
// ASSETS.fetch 对不存在的文件会返回真正的 404；下面再加一层兜底，防止将来改回回落行为。
//
// 部署：npx wrangler pages deploy <输出目录> --project-name hearthy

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
  async fetch(request, env) {
    const url = new URL(request.url)
    const p = url.pathname.toLowerCase()

    // 1) 扫描器特征：直接 404，别回 index.html
    const BAD =
      /(^|\/)\.(env|git|svn|hg|aws|npmrc|my\.cnf|htpasswd|htaccess|ds_store|claude|continue|docker|vscode)(\.|\/|$)|\.(php|asp|aspx|jsp|cgi|bak|old|sql|log|ini|cnf|yml|yaml)$|\/(wp-|xmlrpc|wlwmanifest|phpmyadmin|adminer|actuator|server-status)|(credentials|secrets|auth|service-account)\.json|recentservers\.xml|parameters\.yml|(litellm|openai-proxy|bedrock|dify|n8n)/
    if (BAD.test(p) || p.includes('%2e') || p.includes('%252e')) return NOT_FOUND()

    // 2) 交给静态资源（高级模式下缺失文件是真 404）
    const res = await env.ASSETS.fetch(request)

    // 3) 兜底：如果哪天又出现"未知路径回落成 HTML"，照样判 404
    //    只有真正的首页（/ 或 /index.html）允许返回 HTML 文档。
    const ct = res.headers.get('content-type') || ''
    const isHome = p === '/' || p === '/index.html'
    if (res.ok && !isHome && ct.includes('text/html')) return NOT_FOUND()

    return res
  },
}