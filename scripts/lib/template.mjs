// Page shell: navbar, sidebar, content, right-hand ToC.
// Third-party integrations:
// Termly, Kapa AI widget, Algolia DocSearch, PostHog, Scarf pixel.
import { escapeHtml } from './markdown.mjs';
import { icon } from './icons.mjs';
import { SITE_ICONS } from './site-icons.mjs';

const KAPA = {
  websiteId: '32633e81-a72c-4df4-9cb9-c6cd3a0899cb',
  projectName: 'Stirling PDF',
  projectColor: '#8E3131',
  // Chevron mark inlined as a data URI so the launcher icon renders
  // everywhere (locally and before/after deploys), no hosted file needed.
  projectLogo: 'data:image/svg+xml,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 26.961 29.046"><path d="M 0 14.489 L 17.69 0 L 17.69 13.531 L 0 28.02 L 0 14.489 Z" fill="rgb(173,115,115)"/><path d="M 9.25 15.498 L 26.961 0.991 L 26.961 14.539 L 9.25 29.046 Z" fill="rgb(142,49,49)"/></svg>'
  ),
};
const ALGOLIA = { appId: 'NJB9CKQAIT', apiKey: 'c67f84bf0cdec4d1962ac4e0d65fb4e5', indexName: 'stirlingpdf' };
const POSTHOG = { apiKey: 'phc_qy9V53BkvTATJESFrSBvg8Rw5m3KvYuTmmk9IojIjyZ', apiHost: 'https://eu.i.posthog.com' };

function encodeUrl(url) {
  return url.split('/').map(encodeURIComponent).join('/').replace(/%2F/g, '/');
}

// Canonical link form: directory URLs keep a trailing slash so they resolve
// directly instead of taking a 301 redirect (measured 67ms vs 150ms).
export function href(url) {
  const e = encodeUrl(url);
  return e === '/' ? '/' : e.replace(/\/?$/, '/');
}

// Placeholder swapped for the hashed bundle URL once every page is rendered.
export const BUNDLE_TOKEN = '__CONTENT_BUNDLE_URL__';

// Canonical lookup key for a page: decoded path, no trailing slash (except root).
// The client derives the same key from location.pathname.
export function navKey(url) {
  const clean = url.replace(/\/+$/, '');
  return clean === '' ? '/' : clean;
}

function head({ title, description, url, siteUrl, unlisted = false }) {
  const fullTitle = title ? `${title} | Stirling PDF` : 'Stirling PDF Documentation';
  const desc = description ?? 'Documentation for Stirling PDF - your locally hosted one-stop-shop for all your PDF needs.';
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(fullTitle)}</title>
<meta name="description" content="${escapeHtml(desc)}">
<meta name="robots" content="${unlisted ? 'noindex, follow' : 'index, follow'}">
<link rel="canonical" href="${siteUrl}${href(url)}">
<link rel="icon" href="/img/stirling-mark.svg" type="image/svg+xml">
<link rel="alternate icon" href="/favicon.ico">
<link rel="apple-touch-icon" href="/img/apple-touch-icon.png">
<meta property="og:title" content="${escapeHtml(fullTitle)}">
<meta property="og:description" content="${escapeHtml(desc)}">
<meta property="og:image" content="${siteUrl}/img/Stirling_PDF_App_Icon_-_Favicon_2-f8d8fab3.png">
<meta property="og:url" content="${siteUrl}${href(url)}">
<meta name="twitter:card" content="summary">
<link rel="preconnect" href="https://app.termly.io">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400..800&display=swap" rel="stylesheet">
<link rel="preload" href="/fonts/geist-mono-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/alumni-sans-700.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/styles.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@docsearch/css@3">
<script>(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.setAttribute('data-theme','dark');}}catch(e){}})();</script>
<script src="https://app.termly.io/resource-blocker/aa66d813-045f-4a28-b465-6aab431924d6" type="text/javascript" data-autoblock="on"></script>
<script async src="https://widget.kapa.ai/kapa-widget.bundle.js"
  data-website-id="${KAPA.websiteId}"
  data-project-name="${KAPA.projectName}"
  data-project-color="${KAPA.projectColor}"
  data-project-logo="${KAPA.projectLogo}"
  data-view-mode="sidebar"
  data-launcher-button-background-color="#ffffff"
  data-launcher-button-hover-background-color="#efefee"
  data-launcher-button-border="1px solid #f0f0f0"
  data-launcher-button-label-color="#373530"
  data-launcher-button-background-color-dark="#1a1a1d"
  data-launcher-button-hover-background-color-dark="#2c2c2f"
  data-launcher-button-border-dark="1px solid #343439"
  data-launcher-button-label-color-dark="#fafafa"
  data-button-text-shadow="none"
  data-color-scheme-selector="[data-theme='dark']"></script>
<script>
  !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagPayload isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException loadToolbar get_property getSessionProperty createPersonProfile opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing debug".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
  posthog.init('${POSTHOG.apiKey}',{api_host:'${POSTHOG.apiHost}',capture_pageview:false});
</script>
</head>`;
}

const SITE = 'https://www.stirling.com';
const APP = 'https://stirling.com/app';

const PRODUCT_ITEMS = [
  ['/product/editor', 'Editor', 'All-in-one PDF workspace'],
  ['/product/reader', 'Reader', 'Read and comment, quietly'],
  ['/product/signing', 'Signing', 'Sign, request and validate'],
  ['/product/pipelines', 'Pipelines', 'PDF work that runs itself'],
  ['/tools', 'Tool Index', 'Every PDF tool in one list'],
  ['/product/ai-and-mcp', 'AI and MCP', 'The assistant and your agents'],
  ['/product/api', 'API', "Stirling PDF's tools, as an API"],
  ['/integrations', 'Integrations', 'Services your pipelines connect to'],
];
const SOLUTION_ITEMS = [
  ['/solutions/defense', 'Defense', 'Defense and intelligence teams'],
  ['/solutions/government', 'Government', 'Agencies, councils and courts'],
  ['/solutions/healthcare', 'Healthcare', 'Hospitals, pharma and research'],
  ['/solutions/legal', 'Legal', 'Firms and in-house counsel'],
  ['/solutions/finance', 'Finance', 'Banks and lenders'],
  ['/solutions/insurance', 'Insurance', 'Carriers and claims teams'],
  ['/solutions/industrials', 'Industrials', 'Manufacturing and engineering'],
  ['/solutions/energy', 'Energy', 'Utilities and field operations'],
];
const COMPANY_ITEMS = [
  ['/about', 'About', 'Our story and mission'],
  ['/about#career', 'Careers', 'Join our team'],
  ['/contact-us', 'Contact', 'Get in touch'],
  ['/book-a-demo', 'Book a demo', 'Talk to a specialist'],
  ['/case-study', 'Customers', 'How teams use Stirling'],
  ['/blogs', 'Blog', 'Latest insights'],
  ['/compare', 'Compare', 'How Stirling compares'],
  ['https://github.com/Stirling-Tools/Stirling-PDF', 'GitHub', 'Source code and issues'],
];
const WHATS_NEW = { href: '/changelog', title: "What's New", linkLabel: 'See the changelog', image: '/img/whats-new.png' };

const NAV_GROUPS = [
  { label: 'Product', offsetX: 0, columns: [{ items: PRODUCT_ITEMS.slice(0, 4) }, { items: PRODUCT_ITEMS.slice(4) }] },
  { label: 'Solutions', offsetX: -110, columns: [{ items: SOLUTION_ITEMS.slice(0, 4) }, { items: SOLUTION_ITEMS.slice(4) }] },
  { label: 'Download', href: '/download' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Docs', href: '/', local: true },
  { label: 'Company', offsetX: -280, feature: WHATS_NEW,
    columns: [{ heading: 'Connect', items: COMPANY_ITEMS.slice(0, 4) }, { heading: 'Learn', items: COMPANY_ITEMS.slice(4) }] },
];

const isExternal = (href) => /^https?:\/\//.test(href);
const siteHref = (href) => (isExternal(href) ? href : SITE + href);
const extAttrs = (href) => (isExternal(href) ? ' target="_blank" rel="noreferrer"' : '');

const ICON_CARET = '<svg viewBox="0 0 16 16" aria-hidden="true" class="st-caret"><path transform="translate(0 3.475)" d="M 15.683 1.791 L 8.732 8.741 C 8.325 9.149 7.664 9.149 7.256 8.741 L 0.306 1.791 C -0.102 1.383 -0.102 0.722 0.306 0.314 C 0.714 -0.094 1.376 -0.093 1.783 0.315 L 7.995 6.528 L 14.209 0.315 C 14.472 0.046 14.859 -0.061 15.222 0.035 C 15.586 0.13 15.87 0.414 15.965 0.778 C 16.061 1.141 15.954 1.528 15.685 1.791 L 15.684 1.791 Z"/></svg>';
const ICON_CHEVRON = '<svg viewBox="0 0 24 24" aria-hidden="true" class="st-chevron"><path d="M 6 9 L 12 15 L 18 9" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const ICON_ARROW = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="st-arrow"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';
const ICON_SUN = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="st-icon-sun"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>';
const ICON_MOON = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="st-icon-moon"><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/></svg>';
const LOGO = '<span class="st-logo"><svg viewBox="0 0 26.961 29.046" fill="none" aria-hidden="true"><path d="M 0 14.489 L 17.69 0 L 17.69 13.531 L 0 28.02 Z" fill="#ad7373"/><path d="M 9.25 15.498 L 26.961 0.991 L 26.961 14.539 L 9.25 29.046 Z" fill="#8e3131"/></svg><span class="st-logo-text">Stirling</span></span>';

function brandIcon(name, cls) {
  return `<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" class="${cls}">${SITE_ICONS[name].map(d => `<path d="${d}" fill-rule="evenodd" clip-rule="evenodd"/>`).join('')}</svg>`;
}

function roll(label) {
  return `<span class="st-roll"><span class="st-roll-a">${label}</span><span aria-hidden="true" class="st-roll-b">${label}</span></span>`;
}

function navItemLink([href, label, desc], staticItem = false) {
  return `<a href="${siteHref(href)}"${extAttrs(href)} class="st-item${staticItem ? ' st-item-static' : ''}"><span class="st-item-title">${escapeHtml(label)}</span><span class="st-item-desc">${escapeHtml(desc)}</span></a>`;
}

function navPanel(group) {
  const headed = group.columns.some(c => c.heading);
  const cols = group.columns.map((c, i) => {
    const ruled = headed && (i < group.columns.length - 1 || group.feature);
    return `<div class="st-col${headed ? ' st-col-headed' : ''}${ruled ? ' st-col-ruled' : ''}">${c.heading ? `<p class="st-col-heading">${c.heading}</p>` : ''}<div class="st-col-items">${c.items.map(it => navItemLink(it)).join('')}</div></div>`;
  }).join('');
  const f = group.feature;
  const feature = f ? `<a href="${siteHref(f.href)}" class="st-feature"><div class="st-feature-art"><img src="${f.image}" alt="" width="432" height="448"><p>${escapeHtml(f.title)}</p></div><span class="st-feature-link">${escapeHtml(f.linkLabel)}${ICON_ARROW}</span></a>` : '';
  return `<div class="st-menu" style="left: ${group.offsetX}px"><div class="st-panel${headed ? '' : ' st-panel-plain'}">${cols}${feature}</div></div>`;
}

function navLinkHref(g) {
  return g.local ? g.href : siteHref(g.href);
}

function desktopNav() {
  return NAV_GROUPS.map(g => g.columns
    ? `<div class="st-group" data-group="${g.label}"><button type="button" aria-expanded="false" aria-haspopup="true" class="st-link st-trigger">${g.label}${ICON_CARET}</button>${navPanel(g)}</div>`
    : `<a href="${navLinkHref(g)}"${g.local ? '' : extAttrs(g.href)} class="st-link">${g.label}</a>`).join('');
}

function mobileNav() {
  const groups = NAV_GROUPS.map(g => {
    if (!g.columns) return `<a href="${navLinkHref(g)}" class="st-m-link">${g.label}</a>`;
    const items = g.columns.flatMap(c => c.items);
    if (g.feature) items.push([g.feature.href, g.feature.title, g.feature.linkLabel]);
    return `<div class="st-m-group"><button type="button" aria-expanded="false" class="st-m-trigger">${g.label}${ICON_CHEVRON}</button><div class="st-m-body"><div class="st-m-items">${items.map(it => navItemLink(it, true)).join('')}</div></div></div>`;
  }).join('');
  return `<div class="st-mobile" hidden data-tone-target><nav aria-label="Mobile" class="st-container st-m-nav">${groups}<div class="st-m-actions"><a href="${APP}/login" data-src-link class="st-btn st-btn-secondary">${roll('Log in')}</a><a href="${APP}/signup" data-src-link class="st-btn st-btn-primary">${roll('Start for free')}</a></div></nav></div>`;
}

function themeToggle(extra = '') {
  return `<button type="button" class="st-theme theme-toggle${extra}" data-tone-target aria-label="Switch to dark mode">${ICON_SUN}${ICON_MOON}</button>`;
}

function navbar() {
  return `<header class="st-header" data-tone="light">
  <div aria-hidden="true" class="st-tone-layer st-dark"></div>
  <div aria-hidden="true" class="st-rule st-rule-bottom" data-tone-target></div>
  <div class="st-container st-bar">
    <div aria-hidden="true" class="st-rule st-rule-left" data-tone-target></div>
    <div aria-hidden="true" class="st-rule st-rule-right" data-tone-target></div>
    <a href="${SITE}/" aria-label="Stirling home" class="st-home" data-tone-target>${LOGO}</a>
    <nav aria-label="Main" class="st-nav" data-tone-target>${desktopNav()}</nav>
    <div class="st-actions">${themeToggle()}<a href="${APP}/login" data-src-link class="st-link" data-tone-target>Log in</a><a href="${APP}/signup" data-src-link class="st-btn st-btn-primary st-cta st-dark">${roll('Start for free')}</a></div>
    ${themeToggle(' st-theme-compact')}
    <button type="button" class="st-burger" data-tone-target aria-label="Open menu" aria-expanded="false"><span class="st-burger-bars"><span></span><span></span><span></span></span></button>
  </div>
  ${mobileNav()}
</header>
<div class="docs-bar"><div class="st-container docs-bar-inner">
  <button class="menu-toggle st-link docs-bar-button" type="button" aria-label="Toggle docs navigation"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h10"/></svg><span>Docs menu</span></button>
  <button class="st-link docs-bar-button" type="button" onclick="window.Kapa&&window.Kapa.open()"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/></svg><span>Ask AI</span></button>
</div></div>`;
}

function renderItems(items, currentUrl) {
  return items.map(item => {
    if (item.type === 'doc') {
      const active = item.url === currentUrl ? ' active' : '';
      return `<li><a class="side-link${active}" href="${href(item.url)}">${escapeHtml(item.sidebarLabel)}</a></li>`;
    }
    const containsActive = categoryContains(item, currentUrl);
    const idxUrl = item.indexPage ? href(item.indexPage.url) : null;
    const activeIdx = item.indexPage && item.indexPage.url === currentUrl ? ' active' : '';
    // Category whose only page is its own index: render as a plain link.
    if (!item.items.length && idxUrl) {
      return `<li><a class="side-link${activeIdx}" href="${idxUrl}">${escapeHtml(item.label)}</a></li>`;
    }
    return `<li class="side-category${containsActive ? ' open' : ''}">
      <div class="side-category-row">
        ${idxUrl
          ? `<a class="side-link side-cat-label${activeIdx}" href="${idxUrl}">${escapeHtml(item.label)}</a>`
          : `<button class="side-link side-cat-label" type="button">${escapeHtml(item.label)}</button>`}
        <button class="side-caret" type="button" aria-label="Expand ${escapeHtml(item.label)}">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg>
        </button>
      </div>
      <ul class="side-sub">${renderItems(item.items, currentUrl)}</ul>
    </li>`;
  }).join('\n');
}

const GROUP_LABELS = { setup: 'Setup', guides: 'Guides' };
const CHEV = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg>';

// Each space is a collapsible section; the current one starts open.
function sidebarHtml(spaces, page, links = []) {
  const current = page?.space ?? null;
  const currentUrl = page?.url ?? '__none__';
  const section = s => {
    const idx = s.indexPage;
    const on = s.id === current;
    const overview = `<li><a class="side-link${idx.url === currentUrl ? ' active' : ''}" href="${href(idx.url)}">${escapeHtml(idx.sidebarLabel)}</a></li>`;
    return `<section class="space${on ? ' open active' : ''}" data-space="${s.id}" data-accent="${s.id}">
      <button class="space-head" type="button" aria-expanded="${on}" title="${escapeHtml(s.description)}"><span class="space-icon">${icon(s.icon, 16)}</span><span class="space-name">${escapeHtml(s.short)}</span><span class="space-chev">${CHEV}</span></button>
      <div class="sidebar-nav space-body" data-space="${s.id}"><ul>${overview}${renderItems(s.node.items, currentUrl)}</ul></div>
    </section>`;
  };
  const groups = [...new Set(spaces.map(s => s.group))];
  const body = groups.map(g => `<div class="space-group">${GROUP_LABELS[g] ?? g}</div>${spaces.filter(s => s.group === g).map(section).join('')}`).join('');
  const home = `<a class="space-home${currentUrl === '/' ? ' active' : ''}" href="${href('/')}"><span class="space-icon">${icon('home', 16)}</span><span class="space-name">Home</span></a>`;
  const top = links.map(p => `<a class="space-home${p.url === currentUrl ? ' active' : ''}" href="${href(p.url)}"><span class="space-icon">${icon(p.icon ?? 'link', 16)}</span><span class="space-name">${escapeHtml(p.sidebarLabel)}</span></a>`).join('');
  return `<aside class="sidebar"><div class="sidebar-search"><div id="docsearch"></div></div><nav class="space-nav" aria-label="Docs">${home}${top}${body}</nav></aside>`;
}

function categoryContains(cat, url) {
  if (cat.indexPage && cat.indexPage.url === url) return true;
  return cat.items.some(i => i.type === 'doc' ? i.url === url : categoryContains(i, url));
}

// Inner-HTML builders are shared by the full page shell and the JSON content
// fragments the client router swaps in, so both always render identically.
function tocInner(headings) {
  if (!headings.length) return '';
  const items = headings.map(h =>
    `<li class="toc-l${h.level}"><a href="#${h.id}">${escapeHtml(h.text)}</a></li>`).join('\n');
  return `<div class="toc-title">On this page</div><ul>${items}</ul>`;
}

function tocHtml(headings) {
  return `<aside class="toc">${tocInner(headings)}</aside>`;
}

function pagerInner(prev, next) {
  const cell = (p, dir) => p
    ? `<a class="pager-link pager-${dir}" href="${href(p.url)}">
        <span class="pager-dir">${dir === 'prev' ? '&larr; Previous' : 'Next &rarr;'}</span>
        <span class="pager-title">${escapeHtml(p.sidebarLabel)}</span>
      </a>`
    : '<span></span>';
  return cell(prev, 'prev') + cell(next, 'next');
}

function pagerHtml(prev, next) {
  return `<nav class="pager">${pagerInner(prev, next)}</nav>`;
}

const FOOTER_COLUMNS = [
  ['Product', [['/product/editor', 'Editor'], ['/product/reader', 'Reader'], ['/product/signing', 'Signing'],
    ['/product/pipelines', 'Pipelines'], ['/product/ai-and-mcp', 'AI and MCP'], ['/product/api', 'API'], ['/download', 'Download']]],
  ['Resources', [['/', 'Docs', true], ['/tools', 'Tool Index'], ['/integrations', 'Integrations'], ['/compare', 'Compare'],
    ['/solutions', 'Solutions'], ['/case-study', 'Customers'], ['/changelog', 'Changelog']]],
  ['Company', [['/about', 'About'], ['/pricing', 'Pricing'], ['/about#career', 'Careers'], ['/security', 'Security'],
    ['/blogs', 'Blog'], ['/brand', 'Brand'], ['/contact-us', 'Contact'], ['/book-a-demo', 'Book a demo']]],
];
const FOOTER_LEGAL = [['/privacy-policy', 'Privacy'], ['/terms-conditions', 'Terms'], ['/cookie-policy', 'Cookies'], ['/legal/subprocessors', 'Subprocessors']];
const FOOTER_SOCIALS = [
  ['GitHub', 'github', 'https://github.com/Stirling-Tools/Stirling-PDF'],
  ['Discord', 'discord', 'https://discord.com/invite/Cn8pWhQRxZ'],
  ['X', 'x', 'https://x.com/StirlingPDF'],
  ['LinkedIn', 'linkedin', 'https://www.linkedin.com/company/stirling-pdf/'],
];
const ASK_AI_PROMPT = 'Summarize what Stirling PDF (https://www.stirling.com) does and who it is for';
const ASK_AI = [
  ['ChatGPT', 'chatgpt', 'https://chatgpt.com/?q='],
  ['Claude', 'claude', 'https://claude.ai/new?q='],
  ['Grok', 'grok', 'https://grok.com/?q='],
];

function footerHtml() {
  const year = new Date().getFullYear();
  const ask = ASK_AI.map(([name, icon, base]) =>
    `<a href="${base}${encodeURIComponent(ASK_AI_PROMPT)}" target="_blank" rel="noreferrer" aria-label="Ask ${name}" class="st-ask"><span>${brandIcon(icon, 'st-ask-icon')}</span></a>`).join('');
  const cols = FOOTER_COLUMNS.map(([heading, links]) =>
    `<div class="st-f-col"><p class="st-f-heading">${heading}</p><ul>${links.map(([href, label, local]) =>
      `<li><a href="${local ? href : siteHref(href)}" class="st-f-link">${label}</a></li>`).join('')}</ul></div>`).join('');
  return `<footer class="st-footer st-dark">
  <div class="st-f-section"><div class="st-frame st-f-top">
    <div class="st-f-brand">
      <div class="st-f-intro"><a href="${SITE}/" aria-label="Stirling home" class="st-f-home">${LOGO}</a><p class="st-f-tagline">The open core PDF editor you can run on your own servers. Edit, sign and automate documents in private.</p></div>
      <div class="st-f-askrow"><span class="st-f-asklabel">Ask AI</span><div class="st-f-asklinks">${ask}</div></div>
    </div>
    <nav aria-label="Footer" class="st-f-cols">${cols}</nav>
  </div></div>
  <div class="st-f-section"><div class="st-frame st-f-mark-wrap">
    <div aria-hidden="true" class="st-wordmark" data-wordmark><div class="st-wordmark-base"></div><div class="st-wordmark-glow"><div></div></div></div>
  </div></div>
  <div class="st-frame st-f-bottom">
    <div class="st-f-legal"><p>&copy; ${year} Stirling PDF Inc.</p><ul aria-label="Legal">${FOOTER_LEGAL.map(([href, label]) =>
      `<li><a href="${SITE}${href}">${label}</a></li>`).join('')}<li><a href="#" class="termly-display-preferences">Consent Preferences</a></li></ul></div>
    <div class="st-f-socials">${FOOTER_SOCIALS.map(([label, icon, href]) =>
      `<a href="${href}" target="_blank" rel="noreferrer" aria-label="${label}">${brandIcon(icon, 'st-social-icon')}</a>`).join('')}</div>
  </div>
</footer>`;
}

function scripts() {
  return `<script>window.__DOCS_BUNDLE__ = "${BUNDLE_TOKEN}";</script>
<script src="https://cdn.jsdelivr.net/npm/@docsearch/js@3"></script>
<script>
  docsearch({
    container: '#docsearch',
    appId: '${ALGOLIA.appId}',
    apiKey: '${ALGOLIA.apiKey}',
    indexName: '${ALGOLIA.indexName}',
    transformItems: function(items){
      return items
        .map(function(item){
          return Object.assign({}, item, { url: item.url.replace(/^https?:\\/\\/[^/]+/, '').replace(/^\\/docs\\//, '/') });
        })
        .filter(function(item){ return item.url.indexOf('/1.5/') !== 0; });
    }
  });
</script>
<script src="/assets/site-shell.js"></script>
<script src="/assets/main.js"></script>
<img referrerpolicy="no-referrer-when-downgrade" src="https://static.scarf.sh/a.png?x-pxid=5d074971-2ecb-4c54-8397-30c0f91896b3" height="1" width="1" style="display:none" alt="">`;
}

// Small "which space am I in" link above the title, for readers landing from search.
function spaceBadge(page, spaces) {
  const s = spaces.find(x => x.id === page.space);
  if (!s || s.indexPage === page) return '';
  return `<a class="doc-space" data-accent="${s.id}" href="${href(s.indexPage.url)}">${icon(s.icon, 14)}<span>${escapeHtml(s.label)}</span></a>`;
}

function articleInner({ page, bodyHtml, editUrl, spaces }) {
  // Don't duplicate the H1 if the markdown already starts with one.
  const hasH1 = /<h1[\s>]/.test(bodyHtml.slice(0, 500));
  return `${spaceBadge(page, spaces)}${hasH1 ? '' : `<h1 class="doc-title">${escapeHtml(page.title)}</h1>`}
    ${bodyHtml}
    ${editUrl ? `<div class="doc-source">
      <a href="${editUrl}" target="_blank" rel="noopener">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/></svg>
        Edit this page on GitHub
      </a>
    </div>` : ''}`;
}

// The per-page payload the client router swaps in. Only the parts that differ
// between pages - the shell (navbar, sidebar, footer) is never re-rendered.
export function renderFragment({ page, bodyHtml, spaces, prev, next, headings, editUrl }) {
  return {
    title: page.title,
    description: page.description ?? '',
    unlisted: page.unlisted,
    space: page.space ?? '',
    layout: page.layout ?? '',
    article: articleInner({ page, bodyHtml, editUrl, spaces }),
    toc: tocInner(headings),
    pager: pagerInner(prev, next),
  };
}

export function renderPage({ page, bodyHtml, spaces, links, prev, next, headings, siteUrl, editUrl }) {
  return `${head({ title: page.title, description: page.description, url: page.url, siteUrl, unlisted: page.unlisted })}
<body data-space="${page.space ?? ''}" data-layout="${page.layout ?? ''}">
<a class="skip-link" href="#content">Skip to content</a>
${navbar()}
<div class="layout">
${sidebarHtml(spaces, page, links)}
<div class="page-panel">
<main class="content" id="content">
  <article class="doc">
    ${articleInner({ page, bodyHtml, editUrl, spaces })}
  </article>
  ${pagerHtml(prev, next)}
</main>
${tocHtml(headings)}
</div>
</div>
${footerHtml()}
<div class="sidebar-backdrop"></div>
<div aria-hidden="true" class="st-rails"><div class="st-rails-frame"><div class="st-rail st-rail-left"><div class="st-rail-comet"></div></div><div class="st-rail st-rail-right" data-reverse><div class="st-rail-comet"></div></div></div></div>
${scripts()}
</body>
</html>`;
}

export function render404({ spaces, links, siteUrl }) {
  return `${head({ title: 'Page Not Found', description: null, url: '/404.html', siteUrl })}
<body data-space="">
${navbar()}
<div class="layout">
${sidebarHtml(spaces, null, links)}
<div class="page-panel">
<main class="content">
  <article class="doc notfound">
    <h1>Page not found</h1>
    <p>We couldn't find what you were looking for. Try the search in the sidebar, or head back to the <a href="/">documentation home</a>.</p>
  </article>
</main>
<aside class="toc"></aside>
</div>
</div>
${footerHtml()}
<div class="sidebar-backdrop"></div>
<div aria-hidden="true" class="st-rails"><div class="st-rails-frame"><div class="st-rail st-rail-left"><div class="st-rail-comet"></div></div><div class="st-rail st-rail-right" data-reverse><div class="st-rail-comet"></div></div></div></div>
${scripts()}
</body>
</html>`;
}
