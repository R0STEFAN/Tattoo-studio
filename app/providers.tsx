'use client';

/** @revyme-providers v11 — GENERATED from i18n/config.json (single locale: uk).
 *  The editor regenerates this file when locales change. Do not hand-edit. */

import { Suspense, useEffect, useLayoutEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { ThemeProvider, useTheme } from 'next-themes';
import { NextIntlClientProvider } from 'next-intl';

import ukMessages from '@/messages/uk.json';

const DEFAULT_LOCALE = 'uk';
const messages = ukMessages;

// Right-to-left languages: the TEXT follows its own script (this rule, matched
// through the wrapper's lang); the LAYOUT — rows, grids, alignment — never
// mirrors, so no `dir` is ever set.
const RTL_TEXT_CSS = ":where(p,h1,h2,h3,h4,h5,h6,li,blockquote,label,figcaption,caption,td,th,dt,dd,legend,pre,span,a,button,textarea,input):where(:lang(ar),:lang(arc),:lang(ckb),:lang(dv),:lang(fa),:lang(he),:lang(ku),:lang(ps),:lang(sd),:lang(syr),:lang(ug),:lang(ur),:lang(yi)){unicode-bidi:plaintext}";

// ── Link attributes runtime (data-smooth-scroll / data-keep-params) ──────────
const SMOOTH_KEY = 'revyme:smooth-target';
function revymeNavClick(e, nav) {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
  if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
  let url;
  try { url = new URL(a.getAttribute('href') || '', window.location.href); } catch { return; }
  if (url.origin !== window.location.origin) return;
  const smooth = a.dataset.smoothScroll === 'true';
  const keep = a.dataset.keepParams === 'true';
  if (smooth && url.hash) {
    const id = decodeURIComponent(url.hash.slice(1));
    if (url.pathname === window.location.pathname) {
      const el = id ? document.getElementById(id) : null;
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth' });
        try { window.history.pushState(null, '', url.pathname + url.search + url.hash); } catch {}
        return;
      }
    } else if (id) {
      // Cross-page: let the router navigate, scroll on arrival (see effect below).
      try { window.sessionStorage.setItem(SMOOTH_KEY, id); } catch {}
    }
  }
  if (keep && window.location.search) {
    const merged = new URL(url.href);
    new URLSearchParams(window.location.search).forEach((v, k) => { if (!merged.searchParams.has(k)) merged.searchParams.set(k, v); });
    if (merged.href !== url.href) {
      e.preventDefault();
      nav.push(merged.pathname + merged.search + merged.hash);
    }
  }
}
/** Scroll smoothly to the section a cross-page smooth link targeted, once
 *  the destination page has mounted it (polls up to 10s — SPA routers do no
 *  native hash scrolling). */
function revymeScrollOnArrival() {
  let id = null;
  try { id = window.sessionStorage.getItem(SMOOTH_KEY); } catch {}
  if (!id) return () => {};
  try { window.sessionStorage.removeItem(SMOOTH_KEY); } catch {}
  let n = 0;
  const t = window.setInterval(() => {
    const el = document.getElementById(id);
    if (el) { window.clearInterval(t); el.scrollIntoView({ behavior: 'smooth' }); }
    else if (++n > 100) window.clearInterval(t);
  }, 100);
  return () => window.clearInterval(t);
}

const REVYME_ROUTE_MANIFEST: Record<string, any> = {};

function revymeGetEffectivePrefetch(a: Element) {
  if (typeof window === 'undefined') return 'auto';
  const w = window.innerWidth;
  if (w < 810) {
    const mob = a.getAttribute('data-prefetch-mobile');
    if (mob) return mob;
  }
  if (w < 1200) {
    const tab = a.getAttribute('data-prefetch-tablet');
    if (tab) return tab;
  }
  return a.getAttribute('data-prefetch') || 'auto';
}

function revymePreloadImageSpec(src?: string, srcset?: string, sizes?: string) {
  if (typeof document === 'undefined' || !document.head) return;
  const s = (src || '').trim();
  const ss = (srcset || '').trim();
  if (!ss && (!s || s.startsWith('data:'))) return;
  const win: any = window;
  const cache: Set<string> = (win.__revymePreloadedImgs = win.__revymePreloadedImgs || new Set());
  const sz = (sizes || '').trim() || '100vw';
  const key = ss ? 'srcset:' + ss + '|sizes:' + sz : 'src:' + s;
  if (cache.has(key)) return;
  cache.add(key);
  try {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    (link as any).fetchPriority = 'low';
    if (ss) {
      link.imageSrcset = ss;
      link.imageSizes = sz;
    } else {
      link.href = s;
    }
    document.head.appendChild(link);
  } catch {}
}

function revymePreloadAnchorImages(a: Element | null) {
  if (!a || typeof document === 'undefined' || !document.head) return;
  const imgs = a.querySelectorAll('img');
  for (let i = 0; i < imgs.length && i < 6; i++) {
    const img = imgs[i];
    const srcset = img.getAttribute('srcset') || '';
    const src = img.getAttribute('src') || (img as any).currentSrc || '';
    const sizes = img.getAttribute('sizes') || '100vw';
    revymePreloadImageSpec(src, srcset, sizes);
  }
}

function revymeNormalizeTargetUrl(rawHref: string): { pathname: string; hash: string } | null {
  if (!rawHref || typeof window === 'undefined') return null;
  try {
    const u = new URL(rawHref, window.location.href);
    if (u.origin !== window.location.origin) return null;
    let p = u.pathname || '/';
    if (p.length > 1 && p.endsWith('/')) p = p.slice(0, -1);
    let hash = '';
    if (u.hash && u.hash.length > 1) {
      try { hash = decodeURIComponent(u.hash.slice(1)); } catch { hash = u.hash.slice(1); }
    }
    return { pathname: p, hash };
  } catch {
    return null;
  }
}

function revymeMatchRouteManifest(pathname: string): any {
  const m = REVYME_ROUTE_MANIFEST;
  if (!m || typeof m !== 'object') return null;
  const tryMatch = (path: string): any => {
    if (m[path]) return m[path];
    const segs = path === '/' ? [] : path.slice(1).split('/');
    let best: any = null;
    let bestScore = -1;
    const keys = Object.keys(m);
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      if (!k.startsWith('/') || k.indexOf('[') === -1) continue;
      const pSegs = k === '/' ? [] : k.slice(1).split('/');
      const last = pSegs[pSegs.length - 1] || '';
      const hasCatchAll = last.startsWith('[...');
      if (!hasCatchAll && pSegs.length !== segs.length) continue;
      if (hasCatchAll && segs.length < pSegs.length - 1) continue;
      let ok = true;
      let score = 0;
      for (let j = 0; j < pSegs.length; j++) {
        const ps = pSegs[j];
        if (ps.startsWith('[...')) { score += 1; break; }
        if (ps.startsWith('[') && ps.endsWith(']')) { score += 2; continue; }
        if (ps === segs[j]) { score += 10; continue; }
        ok = false;
        break;
      }
      if (ok && score > bestScore) { bestScore = score; best = m[k]; }
    }
    return best;
  };
  const direct = tryMatch(pathname);
  if (direct) return direct;
  const parts = pathname.slice(1).split('/');
  if (parts.length >= 1 && /^[a-z]{2,3}(?:-[A-Za-z0-9]+)?$/.test(parts[0])) {
    const rest = parts.length > 1 ? '/' + parts.slice(1).join('/') : '/';
    return tryMatch('/[locale]' + (rest === '/' ? '' : rest)) || tryMatch(rest);
  }
  return null;
}

function revymePreloadForHref(href: string) {
  const parsed = revymeNormalizeTargetUrl(href);
  if (!parsed) return;
  const entry = revymeMatchRouteManifest(parsed.pathname);
  if (!entry) return;
  const anchorImgs = parsed.hash && entry.anchors ? entry.anchors[parsed.hash] : null;
  const list = Array.isArray(anchorImgs) && anchorImgs.length > 0 ? anchorImgs : entry.images;
  if (!Array.isArray(list) || list.length === 0) return;
  for (let i = 0; i < list.length && i < 6; i++) {
    const item = list[i];
    if (item) revymePreloadImageSpec(item.src, item.srcset, item.sizes || entry.sizes);
  }
}

function revymeBuildSrcSetForUrl(url: string): string {
  if (!url) return '';
  if (url.startsWith('/uploads/') || url.startsWith('/api/uploads/')) {
    const clean = url.split('?')[0].split('#')[0];
    const dot = clean.lastIndexOf('.');
    if (dot !== -1) {
      const ext = clean.slice(dot).toLowerCase();
      if (ext !== '.jpg' && ext !== '.jpeg' && ext !== '.png' && ext !== '.webp') return '';
      const base = clean.slice(0, dot);
      const ws = [320, 640, 768, 1024, 1280, 1920];
      return ws.map((w) => base + '-' + w + 'w.webp ' + w + 'w').join(', ');
    }
  }
  const directus = REVYME_ROUTE_MANIFEST.__directus;
  if (Array.isArray(directus)) {
    for (let i = 0; i < directus.length; i++) {
      const d = directus[i];
      if (!d || !d.origin || !url.startsWith(d.origin) || !d.opt || !d.opt.enabled) continue;
      const ws = Array.isArray(d.opt.widths) && d.opt.widths.length ? d.opt.widths : [320, 640, 768, 1024, 1280];
      const q = d.opt.quality || 82;
      const fmt = d.opt.format || 'webp';
      return ws.map((w: number) => {
        try {
          const u = new URL(url);
          u.searchParams.set('width', String(w));
          u.searchParams.set('quality', String(q));
          u.searchParams.set('format', fmt);
          return u.toString() + ' ' + w + 'w';
        } catch { return ''; }
      }).filter(Boolean).join(', ');
    }
  }
  return '';
}

function revymePreloadRscImages(reqUrl: string, rscText: string) {
  if (!rscText || typeof window === 'undefined') return;
  const parsed = revymeNormalizeTargetUrl(reqUrl);
  if (!parsed) return;
  const entry = revymeMatchRouteManifest(parsed.pathname);
  const sizes = (entry && entry.sizes) || '100vw';
  const normalized = rscText.split('\\/').join('/');
  const candidates: string[] = [];
  const seen = new Set<string>();
  const addUrl = (u: string) => {
    if (!u || seen.has(u) || candidates.length >= 6) return;
    if (u.indexOf('/_next/') !== -1) return;
    seen.add(u);
    candidates.push(u);
  };

  const urlRe = /(?:https?:\/\/[^\s"'\\<>]+?(?:\.(?:webp|avif|png|jpe?g|gif)(?:\?[^\s"'\\<>]*)?|\/assets\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}(?:\?[^\s"'\\<>]*)?)|\/(?:api\/)?uploads\/[^\s"'\\<>]+?\.(?:webp|avif|png|jpe?g|gif))/gi;
  let m: RegExpExecArray | null;
  while (candidates.length < 6 && (m = urlRe.exec(normalized)) !== null) {
    addUrl(m[0]);
  }

  const directus = REVYME_ROUTE_MANIFEST.__directus;
  const primaryOrigin = Array.isArray(directus) && directus[0] ? directus[0].origin : '';
  if (primaryOrigin && candidates.length < 6) {
    const dirRe = /"id"\s*:\s*"([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})"[^}]{0,260}"filename_disk"\s*:/gi;
    while (candidates.length < 6 && (m = dirRe.exec(normalized)) !== null) {
      addUrl(primaryOrigin + '/assets/' + m[1]);
    }
    const dirRevRe = /"filename_disk"\s*:\s*"[^"]*"[^}]{0,260}"id"\s*:\s*"([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})"/gi;
    while (candidates.length < 6 && (m = dirRevRe.exec(normalized)) !== null) {
      addUrl(primaryOrigin + '/assets/' + m[1]);
    }
  }

  for (let i = 0; i < candidates.length; i++) {
    const url = candidates[i];
    const srcset = revymeBuildSrcSetForUrl(url);
    revymePreloadImageSpec(url, srcset, sizes);
  }
}

function revymeInstallPrefetchRuntime(router: any) {
  if (typeof window === 'undefined' || typeof document === 'undefined') return () => {};
  const win: any = window;
  win.__revyme_router = router;
  win.__revymePreloadAnchorImages = revymePreloadAnchorImages;
  win.__revymePreloadForHref = revymePreloadForHref;
  if (!win.__revyme_fetch_wrapped && typeof win.fetch === 'function') {
    win.__revyme_fetch_wrapped = true;
    const origFetch = win.fetch.bind(win);
    win.fetch = function revymeWrappedFetch(input: any, init?: RequestInit) {
      const p = origFetch(input, init);
      try {
        const urlStr = typeof input === 'string'
          ? input
          : (input && typeof input.href === 'string'
            ? input.href
            : (input && typeof input.url === 'string' ? input.url : ''));
        const hdrs = init && init.headers;
        let isRsc = urlStr.indexOf('_rsc=') !== -1;
        if (!isRsc && hdrs) {
          if (typeof (hdrs as Headers).get === 'function') {
            const h = hdrs as Headers;
            isRsc = Boolean(h.get('RSC') || h.get('rsc') || h.get('Next-Router-Prefetch') || h.get('next-router-prefetch'));
          } else if (typeof hdrs === 'object') {
            const rec = hdrs as Record<string, string>;
            isRsc = Boolean(rec['RSC'] || rec['rsc'] || rec['Next-Router-Prefetch'] || rec['next-router-prefetch']);
          }
        }
        if (!isRsc && typeof Request !== 'undefined' && input instanceof Request && input.headers) {
          isRsc = Boolean(input.headers.get('RSC') || input.headers.get('Next-Router-Prefetch'));
        }
        if (p && typeof p.then === 'function') {
          p.then((res: any) => {
            try {
              if (!res || !res.ok || typeof res.clone !== 'function') return;
              const ct = res.headers && typeof res.headers.get === 'function' ? (res.headers.get('content-type') || '') : '';
              if (!isRsc && ct.indexOf('text/x-component') === -1) return;
              const targetUrl = urlStr || (typeof res.url === 'string' ? res.url : '');
              if (!targetUrl) return;
              res.clone().text().then((txt: string) => {
                if (txt) revymePreloadRscImages(targetUrl, txt);
              }).catch(() => {});
            } catch {}
          }, () => {});
        }
      } catch {}
      return p;
    };
  }
  if (win.__revyme_prefetch_installed) {
    return () => {
      if (win.__revyme_router === router) delete win.__revyme_router;
    };
  }
  win.__revyme_prefetch_installed = true;

  let hoverTimer: any = null;
  function getValidAnchor(target: EventTarget | null) {
    const el = target as Element | null;
    const a = el && typeof (el as any).closest === 'function' ? el.closest('a[href]') as HTMLAnchorElement | null : null;
    if (!a) return null;
    if (a.target && a.target !== '_self') return null;
    const href = a.getAttribute('href') || '';
    if (!href || href.startsWith('http://') || href.startsWith('https://') || href.startsWith('//') ||
        href.startsWith('mailto:') || href.startsWith('tel:')) return null;
    if (revymeGetEffectivePrefetch(a) === 'off') return null;
    return { a, href, isHashOnly: href.startsWith('#') };
  }
  function triggerAnchorPrefetch(item: { a: HTMLAnchorElement; href: string; isHashOnly: boolean }) {
    if (!item.isHashOnly) {
      try { router.prefetch(item.href, { kind: 'full' }); } catch {}
    }
    revymePreloadAnchorImages(item.a);
    revymePreloadForHref(item.href);
  }
  function onPointerOver(e: PointerEvent) {
    if (e.pointerType === 'touch') return;
    const item = getValidAnchor(e.target);
    if (!item) return;
    if (hoverTimer) clearTimeout(hoverTimer);
    hoverTimer = setTimeout(() => triggerAnchorPrefetch(item), 35);
  }
  function onPointerOut() {
    if (hoverTimer) { clearTimeout(hoverTimer); hoverTimer = null; }
  }
  function onPointerDown(e: PointerEvent) {
    const item = getValidAnchor(e.target);
    if (!item) return;
    triggerAnchorPrefetch(item);
  }
  function onFocusIn(e: FocusEvent) {
    const item = getValidAnchor(e.target);
    if (!item) return;
    triggerAnchorPrefetch(item);
  }
  document.addEventListener('pointerover', onPointerOver, { capture: true, passive: true });
  document.addEventListener('pointerout', onPointerOut, { capture: true, passive: true });
  document.addEventListener('pointerdown', onPointerDown, { capture: true, passive: true });
  document.addEventListener('focusin', onFocusIn, { capture: true, passive: true });

  let io: IntersectionObserver | null = null;
  let mo: MutationObserver | null = null;
  if ('IntersectionObserver' in window) {
    const prefetched = new Set<string>();
    io = new IntersectionObserver((entries) => {
      for (let i = 0; i < entries.length; i++) {
        const entry = entries[i];
        if (!entry.isIntersecting) continue;
        const a = entry.target as HTMLAnchorElement;
        io?.unobserve(a);
        const href = a.getAttribute('href');
        if (href && !prefetched.has(href)) {
          prefetched.add(href);
          if (!href.startsWith('#')) {
            try { router.prefetch(href, { kind: 'full' }); } catch {}
          }
          revymePreloadAnchorImages(a);
          revymePreloadForHref(href);
        }
      }
    }, { rootMargin: '200px 0px' });
    const observeViewport = () => {
      const links = document.querySelectorAll('a[href]');
      for (let i = 0; i < links.length; i++) {
        const a = links[i] as HTMLAnchorElement;
        if (a.target && a.target !== '_self') continue;
        const href = a.getAttribute('href') || '';
        if (!href || href.startsWith('http://') || href.startsWith('https://') || href.startsWith('//') ||
            href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('#')) continue;
        if (prefetched.has(href)) continue;
        if (revymeGetEffectivePrefetch(a) === 'viewport') io?.observe(a);
      }
    };
    observeViewport();
    if ('MutationObserver' in window) {
      mo = new MutationObserver(observeViewport);
      mo.observe(document.body, { childList: true, subtree: true });
    }
  }

  return () => {
    if (hoverTimer) clearTimeout(hoverTimer);
    document.removeEventListener('pointerover', onPointerOver, true);
    document.removeEventListener('pointerout', onPointerOut, true);
    document.removeEventListener('pointerdown', onPointerDown, true);
    document.removeEventListener('focusin', onFocusIn, true);
    if (io) io.disconnect();
    if (mo) mo.disconnect();
    delete win.__revyme_prefetch_installed;
    if (win.__revyme_router === router) delete win.__revyme_router;
  };
}

function ProvidersNavRuntime() {
  const pathname = usePathname();
  const router = useRouter();

  // Link attributes runtime — see revymeNavClick above.
  useEffect(() => {
    const onClick = (e: MouseEvent) => revymeNavClick(e, router);
    document.addEventListener('click', onClick);
    const cleanupPrefetch = revymeInstallPrefetchRuntime(router);
    return () => {
      document.removeEventListener('click', onClick);
      cleanupPrefetch();
    };
  }, [router]);
  useEffect(() => revymeScrollOnArrival(), [pathname]);

  return null;
}

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

function ThemeClassSync({ locale }: { locale: string }) {
  const pathname = usePathname();
  const { resolvedTheme } = useTheme();
  const mountedRef = useRef(false);

  useIsoLayoutEffect(() => {
    if (typeof document === 'undefined') return;
    if (!mountedRef.current) {
      mountedRef.current = true;
      return;
    }
    if (resolvedTheme !== 'dark' && resolvedTheme !== 'light') return;
    const root = document.documentElement;
    if (resolvedTheme === 'dark') {
      root.classList.remove('light');
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
      root.style.colorScheme = 'light';
    }
  }, [resolvedTheme, locale, pathname]);

  return null;
}

export function Providers({ children, locale: propLocale }: { children: React.ReactNode; locale?: string }) {
  const locale = propLocale || DEFAULT_LOCALE;

  // Mirror the ACTIVE locale to <html lang> so :lang() CSS fires
  useEffect(() => {
    if (typeof document !== 'undefined') {
      if (document.documentElement.lang !== locale) document.documentElement.lang = locale;
    }
  }, [locale]);

  return (
    <NextIntlClientProvider locale={locale} messages={messages} timeZone="UTC">
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
        {/* lang on a wrapper (display:contents = no box) so :lang() styles —
            the RTL text rule among them — match in the SERVER-rendered HTML
            too; <html lang> is only patched client-side. */}
        <div lang={locale} style={{ display: 'contents' }}>
          <style dangerouslySetInnerHTML={{ __html: RTL_TEXT_CSS }} />
          <Suspense fallback={null}>
            <ProvidersNavRuntime />
            <ThemeClassSync locale={locale} />
          </Suspense>
          {children}
        </div>
      </ThemeProvider>
    </NextIntlClientProvider>
  );
}
