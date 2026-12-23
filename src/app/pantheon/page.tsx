import { getDeityCards } from "@/lib/page-data";
import { PantheonContent } from "./PantheonContent";

export default function PantheonPage() {
  return <PantheonContent deities={getDeityCards()} />;
}
