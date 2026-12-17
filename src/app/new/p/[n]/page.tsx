import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NewListing, newListingMetadata, TOTAL_PAGES } from "@/components/new-listing";
import { laterPages, pageNumber } from "@/lib/pagination";

type Props = { params: Promise<{ n: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return laterPages(TOTAL_PAGES);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return newListingMetadata(pageNumber((await params).n, TOTAL_PAGES));
}

export default async function Page({ params }: Props) {
  const page = pageNumber((await params).n, TOTAL_PAGES);
  if (page < 2) notFound();
  return <NewListing page={page} />;
}
