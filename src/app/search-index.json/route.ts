import { getSearchIndex } from "@/lib/page-data";

export const dynamic = "force-static";

export function GET() {
  return Response.json(getSearchIndex());
}
