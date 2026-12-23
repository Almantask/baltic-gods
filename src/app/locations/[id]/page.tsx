import { notFound } from "next/navigation";
import { getLocationDetail, getMapLocations } from "@/lib/page-data";
import { LocationDetailContent } from "./LocationDetailContent";

export async function generateStaticParams() {
  return getMapLocations().map(({ id }) => ({ id }));
}

export default async function LocationDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const detail = getLocationDetail(id);

  if (!detail) {
    notFound();
  }

  return <LocationDetailContent {...detail} />;
}
