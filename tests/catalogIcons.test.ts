import { describe, expect, it } from "vitest";
import "./setup";
import { GET } from "@/app/api/technologies/route";
import type { UniverseTech } from "@/lib/types";

async function catalog(query: string) {
  const response = await GET(new Request(`http://localhost/api/technologies?${query}`));
  return (await response.json()).items as (UniverseTech & { logoAssetId?: string; brandColor?: string })[];
}

describe("catalog icon data", () => {
  it("provides a vector or a domain, a stable color and fallback initials on the first page", async () => {
    const items = await catalog("limit=120");
    expect(items).toHaveLength(120);
    for (const item of items) {
      expect(item.iconPath || item.domain, item.slug).toBeTruthy();
      expect(item.color).toBe(item.brandColor);
      expect(item.monogram.trim(), item.slug).not.toBe("");
    }
    expect(items.find((item) => item.slug === "dotnet")?.iconPath).toMatch(/^M/i);
    expect(items.find((item) => item.slug === "ably")?.domain).toBe("ably.com");
  });

  it("preserves the brand path when searching and filtering", async () => {
    const items = await catalog("q=vector&category=vector-databases&limit=120");
    const qdrant = items.find((item) => item.slug === "qdrant");
    expect(qdrant?.logoAssetId).toBe("qdrant");
    expect(qdrant?.iconPath).toMatch(/^M/i);
  });
});
