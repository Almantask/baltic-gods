import { withBasePath } from "@/lib/deity-visuals";
import type { SearchIndex } from "@/lib/search";

let pending: Promise<SearchIndex> | undefined;

/** Fetches the search index once; a failed fetch is retried on the next call. */
export function loadSearchIndex(): Promise<SearchIndex> {
  pending ??= fetch(withBasePath("/search-index.json"))
    .then((response) => {
      if (!response.ok) throw new Error(`Search index: HTTP ${response.status}`);
      return response.json() as Promise<SearchIndex>;
    })
    .catch((error) => {
      pending = undefined;
      throw error;
    });
  return pending;
}
