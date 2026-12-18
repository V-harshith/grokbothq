// Analytics loader: GrokBotHQ's own Minilytics site. PUBLIC_ANALYTICS_SRC and
// PUBLIC_ANALYTICS_SITE can override it at build time. It only loads on grokbothq.xyz,
// so local builds and workers.dev previews don't count as visits.
type TrackProps = Record<string, string>;
declare global {
  interface Window { grokbotTrack?: (event: string, props?: TrackProps) => void }
}
const src = (import.meta.env.PUBLIC_ANALYTICS_SRC as string | undefined) || 'https://analytics.harshithvelneni.com/js/script.js';
const site = (import.meta.env.PUBLIC_ANALYTICS_SITE as string | undefined) || '9m2kq6wq';
window.grokbotTrack = () => {};
if (src && /(^|\.)grokbothq\.xyz$/.test(location.hostname)) {
  const s = document.createElement('script');
  s.src = src;
  s.defer = true;
  if (site) s.dataset.websiteId = site;
  document.head.appendChild(s);
}
export {};
