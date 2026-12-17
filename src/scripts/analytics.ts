// Analytics loader. GrokBotHQ does not ship anyone else's tracking key: the script only loads
// when PUBLIC_ANALYTICS_SRC is set at build time (for example the Minilytics snippet's src),
// with PUBLIC_ANALYTICS_SITE passed as data-site. With neither set, nothing is loaded.
type TrackProps = Record<string, string>;
declare global {
  interface Window { grokbotTrack?: (event: string, props?: TrackProps) => void }
}
const src = import.meta.env.PUBLIC_ANALYTICS_SRC as string | undefined;
const site = import.meta.env.PUBLIC_ANALYTICS_SITE as string | undefined;
window.grokbotTrack = () => {};
if (src && !location.hostname.match(/^(localhost|127\.)/)) {
  const s = document.createElement('script');
  s.src = src;
  s.defer = true;
  if (site) s.dataset.site = site;
  document.head.appendChild(s);
}
export {};
