import { HeroPreload } from "@/components/HeroPreload";
import { HERO_IMAGES, withBasePath } from "@/lib/deity-visuals";
import { getDeityOptions } from "@/lib/page-data";
import { FieldReportContent } from "./FieldReportContent";

export default function FieldReportPage() {
  return (
    <>
      <HeroPreload src={withBasePath(HERO_IMAGES.field)} />
      <FieldReportContent deities={getDeityOptions()} />
    </>
  );
}
