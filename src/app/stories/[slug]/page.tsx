import { notFound } from "next/navigation";
import { getStoryCards, getStoryDetail } from "@/lib/page-data";
import { StoryDetailContent } from "./StoryDetailContent";

export async function generateStaticParams() {
  return getStoryCards().map(({ slug }) => ({ slug }));
}

export default async function StoryDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const detail = getStoryDetail(slug);

  if (!detail) {
    notFound();
  }

  return <StoryDetailContent {...detail} />;
}
