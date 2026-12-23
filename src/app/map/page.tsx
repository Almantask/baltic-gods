import { getMapLocations } from "@/lib/page-data";
import { MapContent } from "./MapContent";

export default function MapPage() {
  return <MapContent locations={getMapLocations()} />;
}
