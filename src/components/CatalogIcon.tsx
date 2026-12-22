import Image from "next/image";
import { useState } from "react";
import type { UniverseTech } from "@/lib/types";
import { productMarks, serviceTiles } from "./catalog-icons";

// Choose the higher-contrast ink for each brand color, including near-white ones.
function ink(color: string) {
  const channel = (offset: number) => {
    const c = parseInt(color.slice(offset, offset + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  const luminance = 0.2126 * channel(1) + 0.7152 * channel(3) + 0.0722 * channel(5);
  return luminance > 0.179 ? "#000" : "#fff";
}

// Use purpose-specific symbols for tools whose links point to documentation hosts.
const symbols = new Map([
  ["cron-jobs", "M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20 M12 6v6l4 2"],
  ["tesseract", "M3 8V3h5m8 0h5v5m0 8v5h-5m-8 0H3v-5M8 9V8h8v1m-4-1v8m-2 0h4"],
]);

export function CatalogIcon({ tech }: { tech: UniverseTech }) {
  const symbol = symbols.get(tech.slug);
  const tile = serviceTiles.get(tech.slug);
  const mark = productMarks.get(tech.slug);
  const src = tile?.src ?? mark?.src ?? (tech.domain && `/api/favicon?domain=${encodeURIComponent(tech.domain)}`);
  const style = tile ? "size-8" : mark ? "size-6 rounded-[5px] bg-white p-0.5" : "size-[22px] rounded-[4px] bg-white";
  const [loaded, setLoaded] = useState<string>();

  return (
    <span
      aria-hidden="true"
      className="relative mt-0.5 grid size-8 shrink-0 place-items-center overflow-hidden rounded-lg text-[11px] font-bold ring-1 ring-white/15"
      style={{ backgroundColor: tech.color, color: ink(tech.color) }}
    >
      {tech.iconPath ? (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
          <path d={tech.iconPath} />
        </svg>
      ) : symbol ? (
        <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d={symbol} />
        </svg>
      ) : (
        <>
          {(!src || loaded !== src) && tech.monogram}
          {src && (
            <Image
              unoptimized
              src={src}
              alt=""
              width={tile ? 32 : 24}
              height={tile ? 32 : 24}
              className={`absolute object-contain ${style} ${loaded === src ? "" : "opacity-0"}`}
              onLoad={() => setLoaded(src)}
            />
          )}
        </>
      )}
    </span>
  );
}
