import { getStoryCards } from "@/lib/page-data";
import { StoriesContent } from "./StoriesContent";

export default function StoriesPage() {
  return <StoriesContent stories={getStoryCards()} />;
}
