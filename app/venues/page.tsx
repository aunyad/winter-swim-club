import type { Metadata } from "next";
import VenueResults from "@/components/VenueResults";
import { findPlace } from "@/lib/search";

type Props = { searchParams: Promise<{ [key: string]: string | string[] | undefined }> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { place: text } = await searchParams;
  const place = typeof text === "string" ? findPlace(text) : undefined;
  return { title: `Managed swim venues near ${place?.name ?? "you"} | Winter Swim Club` };
}

// Reading searchParams makes this page render per request, so the results are
// in the first HTML. VenueResults reads the same URL on the client.
export default async function VenuesPage({ searchParams }: Props) {
  await searchParams;
  return (
    <main id="main">
      <VenueResults />
    </main>
  );
}
