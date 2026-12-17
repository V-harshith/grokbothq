import type { Metadata } from "next";
import { NewListing, newListingMetadata } from "@/components/new-listing";

export const metadata: Metadata = newListingMetadata(1);

export default function NewPage() {
  return <NewListing page={1} />;
}
