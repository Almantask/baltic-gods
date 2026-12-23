import { getFestivalCards } from "@/lib/page-data";
import { FestivalsContent } from "./FestivalsContent";

export default function FestivalsPage() {
  return <FestivalsContent festivals={getFestivalCards()} />;
}
