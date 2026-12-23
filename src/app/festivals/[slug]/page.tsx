import { notFound } from "next/navigation";
import { getFestivalCards, getFestivalDetail } from "@/lib/page-data";
import { FestivalDetailContent } from "./FestivalDetailContent";

export async function generateStaticParams() {
  return getFestivalCards().map(({ slug }) => ({ slug }));
}

export default async function FestivalDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const detail = getFestivalDetail(slug);

  if (!detail) {
    notFound();
  }

  return <FestivalDetailContent {...detail} />;
}
