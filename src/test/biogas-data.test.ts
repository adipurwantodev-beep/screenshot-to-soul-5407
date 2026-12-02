import { describe, expect, it } from "vitest";

import { getDailyFact } from "@/lib/biogas-data";

describe("daily biogas fact", () => {
  it("uses the UTC calendar day so server and browser show the same fact during hydration", () => {
    expect(getDailyFact(new Date("2026-12-01T22:00:00.000Z"))).toBe(
      "Water vapor can condense as a gas stream cools.",
    );
  });
});