import { describe, expect, it } from "vitest";
import { GROUP_ORDER, layoutStack, slotX } from "@/lib/client/stackLayout";

function stack(counts: number[]) {
  return counts.flatMap((count, i) => Array.from({ length: count }, (_, j) => ({
    slotId: `${i}-${j}`, group: GROUP_ORDER[i],
  })));
}

describe("responsive stack", () => {
  it("keeps the nine-block result beside the controls with room for captions", () => {
    const area = { left: 623, top: 68, width: 518, height: 554 };
    const { rows, minHeight } = layoutStack(stack([2, 3, 1, 0, 0, 3]), area, 64);
    expect(minHeight).toBeLessThanOrEqual(area.height);
    expect(rows).toHaveLength(4);
    for (const [i, row] of rows.entries()) {
      expect(row.label?.align).toBe("right");
      expect(row.label!.x - 140).toBeGreaterThanOrEqual(area.left);
      expect(row.right).toBeLessThanOrEqual(area.left + area.width);
      expect(row.y - 64).toBeGreaterThan(i ? rows[i - 1].y : area.top);
      expect(row.y).toBeLessThan(area.top + area.height);
    }
  });

  it.each([320, 390, 480, 820])("wraps large groups without shrinking the rows at %i px", (width) => {
    const slots = stack([2, 8, 1, 1, 1, 3]);
    const area = { left: 0, top: 790, width, height: 24 };
    const size = width < 700 ? 44 : 54;
    const { rows, minHeight } = layoutStack(slots, area, size);
    expect(minHeight).toBeGreaterThan(area.height);
    expect(rows.flatMap((r) => r.slots)).toEqual(slots.map((s) => s.slotId));
    expect(rows.filter((r) => r.label)).toHaveLength(6);
    for (const [i, row] of rows.entries()) {
      const above = i ? rows[i - 1].y : area.top;
      expect(row.y - size).toBeGreaterThan(above);
      if (row.label?.align === "center") {
        expect(row.label.y - 8).toBeGreaterThan(above);
        expect(row.label.y + 8).toBeLessThan(row.y - size);
      }
      expect(row.y).toBeLessThan(area.top + minHeight);
      let right = 0;
      for (const id of row.slots) {
        const x = slotX(row, id, size);
        expect(x - size / 2).toBeGreaterThan(right);
        right = x + size / 2;
        expect(right).toBeLessThan(width);
      }
    }
    // An expanded brief only pushes the stack down by the added height.
    const expanded = layoutStack(slots, { ...area, top: area.top + 400, height: minHeight }, size);
    expect(expanded.rows.map((r) => r.y)).toEqual(rows.map((r) => r.y + 400));
  });
});
