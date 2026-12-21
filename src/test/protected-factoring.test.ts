import { describe, expect, it } from "vitest";
import { protectedFactoring, standardFactoring } from "@/lib/protected-factoring";

describe("Protected factoring investment rules", () => {
  it("requires a minimum of S/100 or $25", () => {
    expect(protectedFactoring.minimumPen).toBe(100);
    expect(protectedFactoring.minimumUsd).toBe(25);
  });
  it("offers up to 10% annual return", () => {
    expect(protectedFactoring.annualReturnPercent).toBe(10);
  });
  it("estimates up to 20% annual return for standard opportunities", () => {
    expect(standardFactoring.annualReturnPercent).toBe(20);
  });
  it("runs from 15 to 180 days", () => {
    expect(protectedFactoring.minTermDays).toBe(15);
    expect(protectedFactoring.maxTermDays).toBe(180);
  });
  it("guarantees 100% of capital", () => {
    expect(protectedFactoring.guaranteedCapitalPercent).toBe(100);
  });
});
