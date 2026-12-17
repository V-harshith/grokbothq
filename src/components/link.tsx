import type { AnchorHTMLAttributes } from "react";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  /** Accepted for call-site compatibility with next/link; ignored. */
  prefetch?: boolean | null;
  scroll?: boolean;
  replace?: boolean;
};

/**
 * A plain anchor in place of next/link.
 *
 * The site is a static export of ~10,000 pages. next/link prefetches a React payload file for every
 * link in view and fetches one again on click; shipping those payloads would double the file count
 * past Cloudflare's free static-asset limit (20,000 files), and without them every prefetch is a 404.
 * Plain links load the next page as ordinary HTML, which on a static, edge-cached site is fast, costs
 * nothing to serve, and is exactly what crawlers follow anyway.
 */
export default function Link({ href, prefetch, scroll, replace, ...rest }: Props) {
  void prefetch;
  void scroll;
  void replace;
  return <a href={href} {...rest} />;
}
