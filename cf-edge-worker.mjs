// Cloudflare Workers 双层边缘缓存包装层：L1 CDN 边缘缓存 (caches.default) + L2 Workers KV (EDGE_CACHE_KV)
// NOTE: 命中 L1 (<0.5ms CPU) 或 L2 KV (~2ms CPU) 时直接返回整页 HTML，跳过 OpenNext/Next.js SSR，
// 避免免费档 10ms CPU 超限导致的 Error 1102，并按 /BUILD_ID 自动随每次部署失效旧缓存。

const SITE_KEY = 'palmgrass-b2b';
const STRIP_PRODUCTS_CATEGORY = true;
const BYPASS_PREFIXES = ['/api/', '/admin', '/_next/', '/cdn-cgi/', '/login', '/signup'];
const STATIC_ASSET_RE =
  /\.(?:js|css|map|png|jpe?g|webp|avif|gif|svg|ico|woff2?|ttf|eot|mp4|webm|pdf|zip|json|glb|gltf)$/i;
const TRACKING_PARAMS = new Set([
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'fbclid',
  'gclid',
  'msclkid',
  '_ga',
  '_gl',
  'ref',
]);
const EDGE_CACHE_CONTROL = 'public, max-age=300, s-maxage=86400, stale-while-revalidate=604800';
const KV_TTL_SECONDS = 86400 * 7;

let cachedBuildId = null;
let cachedHandler = null;

async function getBuildId(env) {
  if (cachedBuildId) return cachedBuildId;
  try {
    if (env && env.ASSETS) {
      const res = await env.ASSETS.fetch(new Request('https://assets.local/BUILD_ID'));
      if (res.ok) {
        const id = (await res.text()).trim();
        if (id) {
          cachedBuildId = id;
          return id;
        }
      }
    }
  } catch {
    // 忽略读取失败，回退默认版本号
  }
  cachedBuildId = 'v1';
  return cachedBuildId;
}

async function getOpenNextHandler() {
  if (!cachedHandler) {
    const mod = await import('./.open-next/worker.js');
    cachedHandler = mod.default;
  }
  return cachedHandler;
}

function shouldCacheRequest(request, url) {
  if (request.method !== 'GET') return false;
  if (BYPASS_PREFIXES.some((p) => url.pathname.startsWith(p))) return false;
  if (STATIC_ASSET_RE.test(url.pathname)) return false;
  if (
    request.headers.has('RSC') ||
    request.headers.has('Next-Router-State-Tree') ||
    request.headers.has('Next-Router-Prefetch') ||
    request.headers.has('Next-Action')
  ) {
    return false;
  }
  const cookie = request.headers.get('cookie') || '';
  if (/(?:session|token|auth|admin)=/i.test(cookie)) return false;
  return true;
}

function normalizeCacheUrl(url) {
  const cleanUrl = new URL(url.toString());
  for (const key of Array.from(cleanUrl.searchParams.keys())) {
    if (TRACKING_PARAMS.has(key.toLowerCase())) {
      cleanUrl.searchParams.delete(key);
    }
  }
  if (
    STRIP_PRODUCTS_CATEGORY &&
    /\/products\/?$/.test(cleanUrl.pathname) &&
    cleanUrl.searchParams.has('category')
  ) {
    cleanUrl.searchParams.delete('category');
  }
  cleanUrl.searchParams.sort();
  return cleanUrl;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (!shouldCacheRequest(request, url)) {
      const handler = await getOpenNextHandler();
      return handler.fetch(request, env, ctx);
    }

    const buildId = await getBuildId(env);
    const cleanUrl = normalizeCacheUrl(url);
    const cache = caches.default;

    // L1 缓存键绑定 buildId，保证每次新部署自动失效旧边缘缓存
    const l1Url = new URL(cleanUrl.toString());
    l1Url.searchParams.set('__cb', buildId);
    const cacheKey = new Request(l1Url.toString(), { method: 'GET' });

    // 1) L1: Cloudflare CDN 边缘 POP 缓存 (<0.5ms CPU)
    const l1Hit = await cache.match(cacheKey);
    if (l1Hit) {
      const headers = new Headers(l1Hit.headers);
      headers.set('X-Edge-Cache', 'HIT-EDGE');
      return new Response(l1Hit.body, {
        status: l1Hit.status,
        statusText: l1Hit.statusText,
        headers,
      });
    }

    // 2) L2: Cloudflare Workers KV 全球共享缓存 (~2ms CPU，绕过 SSR)
    const kvPath = cleanUrl.pathname.replace(/\/+$/, '') || '/';
    const kvKey = `html:${SITE_KEY}:${buildId}:${kvPath}${cleanUrl.search}`;
    if (env && env.EDGE_CACHE_KV) {
      try {
        const kvHtml = await env.EDGE_CACHE_KV.get(kvKey, 'text');
        if (kvHtml) {
          const kvHeaders = new Headers({
            'Content-Type': 'text/html; charset=utf-8',
            'Cache-Control': EDGE_CACHE_CONTROL,
            'X-Edge-Cache': 'HIT-KV',
          });
          const resp = new Response(kvHtml, { status: 200, headers: kvHeaders });
          ctx.waitUntil(cache.put(cacheKey, resp.clone()));
          return resp;
        }
      } catch {
        // KV 读取异常时静默降级到源渲染
      }
    }

    // 3) L3: 首次冷未命中，回源 OpenNext 渲染并异步双写 L1 + L2
    const handler = await getOpenNextHandler();
    const response = await handler.fetch(request, env, ctx);
    const ct = (response.headers.get('content-type') || '').toLowerCase();
    const isHtml = ct.includes('text/html');
    const isPublicDoc =
      isHtml ||
      ct.includes('application/xml') ||
      ct.includes('text/xml') ||
      ct.includes('text/plain');

    if (response.status === 200 && isPublicDoc) {
      const cacheHeaders = new Headers(response.headers);
      cacheHeaders.delete('set-cookie');
      cacheHeaders.set('Cache-Control', EDGE_CACHE_CONTROL);
      cacheHeaders.set('X-Edge-Cache', 'HIT-EDGE');

      const bodyText = await response.text();
      ctx.waitUntil(
        cache.put(cacheKey, new Response(bodyText, { status: 200, headers: cacheHeaders }))
      );

      if (isHtml && env && env.EDGE_CACHE_KV && bodyText.length < 4_000_000) {
        ctx.waitUntil(
          env.EDGE_CACHE_KV.put(kvKey, bodyText, { expirationTtl: KV_TTL_SECONDS }).catch(() => {})
        );
      }

      const outHeaders = new Headers(response.headers);
      outHeaders.set('Cache-Control', EDGE_CACHE_CONTROL);
      outHeaders.set('X-Edge-Cache', 'MISS');
      return new Response(bodyText, {
        status: response.status,
        statusText: response.statusText,
        headers: outHeaders,
      });
    }

    return response;
  },
};
