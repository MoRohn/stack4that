import type { ArchitectureGroup } from "@/lib/types";

export const GROUP_ORDER: ArchitectureGroup[] = ["EXPERIENCE", "API", "DATA", "AI", "INGESTION", "INFRASTRUCTURE"];
const GAP = 14;
const SIDE_LABEL = 154; // Longest tracked caption plus its gutter

export interface StackRow {
  group: ArchitectureGroup;
  slots: string[];
  left: number;
  right: number;
  y: number;
  label?: { x: number; y: number; align: "center" | "right" };
}

export function slotX(row: StackRow, slotId: string, size: number) {
  return row.left + 20 + size / 2 + row.slots.indexOf(slotId) * (size + GAP);
}

/** Lay out from the size of the icons outwards. Extra height can spread the rows
 * apart, but a short viewport must scroll instead of compressing them. */
export function layoutStack(
  slots: { slotId: string; group: ArchitectureGroup }[],
  area: { left: number; top: number; width: number; height: number },
  size: number,
) {
  const capacity = Math.max(1, Math.floor((area.width - 40 + GAP) / (size + GAP)));
  const rows: StackRow[] = [];
  for (const group of GROUP_ORDER) {
    const ids = slots.filter((s) => s.group === group).map((s) => s.slotId);
    if (!ids.length) continue;
    // Balance wrapped rows so a single block isn't stranded on a long shelf.
    const columns = Math.ceil(ids.length / Math.ceil(ids.length / capacity));
    for (let i = 0; i < ids.length; i += columns) {
      rows.push({ group, slots: ids.slice(i, i + columns), left: 0, right: 0, y: 0 });
    }
  }

  const shelfWidth = (count: number) => count * (size + GAP) - GAP + 40;
  const widest = Math.max(0, ...rows.map((r) => shelfWidth(r.slots.length)));
  const side = area.width >= widest + SIDE_LABEL + 16;
  const cx = area.left + (area.width + (side ? SIDE_LABEL : 0)) / 2;
  const minPitch = size + (side ? 24 : 42);
  const minHeight = rows.length * minPitch;
  const pitch = Math.max(minPitch, Math.min(size + 54, area.height / Math.max(1, rows.length)));
  const start = area.top + Math.max(0, Math.min(80, (area.height - pitch * rows.length) / 2));

  rows.forEach((row, i) => {
    const halfWidth = shelfWidth(row.slots.length) / 2;
    row.left = cx - halfWidth;
    row.right = cx + halfWidth;
    row.y = start + pitch * (i + 1) - (side ? (pitch - size) / 2 : 8);
    if (row.group !== rows[i - 1]?.group) {
      row.label = side
        ? { x: cx - widest / 2 - 14, y: row.y - size / 2, align: "right" }
        : { x: cx, y: row.y - size - 16, align: "center" };
    }
  });
  return { minHeight, rows };
}
