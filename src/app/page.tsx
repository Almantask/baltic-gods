import { getHomeData } from "@/lib/page-data";
import { HomeContent } from "./HomeContent";

export default function Home() {
  return <HomeContent {...getHomeData()} />;
}
