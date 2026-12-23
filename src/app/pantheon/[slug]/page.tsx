import { notFound } from "next/navigation";
import { HeroPreload } from "@/components/HeroPreload";
import { getDeityHeroImage } from "@/lib/deity-visuals";
import { getDeityCards, getDeityDetail } from "@/lib/page-data";
import { DeityDetailContent } from "./DeityDetailContent";

export async function generateStaticParams() {
  return getDeityCards().map(({ slug }) => ({ slug }));
}

export default async function DeityDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const detail = getDeityDetail(slug);

  if (!detail) {
    notFound();
  }

  return (
    <>
      <HeroPreload src={getDeityHeroImage(detail.deity)} />
      <DeityDetailContent {...detail} />
    </>
  );
}
