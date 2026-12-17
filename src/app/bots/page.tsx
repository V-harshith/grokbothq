import type { Metadata } from "next";
import { BotsDirectory, botsDirectoryMetadata } from "@/components/bots-directory";

export const metadata: Metadata = botsDirectoryMetadata(1);

export default function BotsPage() {
  return <BotsDirectory page={1} />;
}
