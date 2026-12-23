import { notFound } from "next/navigation";
import { festivals, festivalBySlug } from "@/content/festivals";
import { FestivalDetailContent } from "./FestivalDetailContent";

export async function generateStaticParams() {
  return festivals.map((entry) => ({ slug: entry.meta.slug }));
}

export default async function FestivalDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (!festivalBySlug[slug]) {
    notFound();
  }

  return <FestivalDetailContent slug={slug} />;
}
