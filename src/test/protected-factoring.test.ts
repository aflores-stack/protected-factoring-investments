import { describe, expect, it } from "vitest";
import { protectedFactoring, savingsAlternatives } from "@/lib/protected-factoring";

describe("Protected factoring investment rules", () => {
  it("requires a minimum of S/100 or $25", () => {
    expect(protectedFactoring.minimumPen).toBe(100);
    expect(protectedFactoring.minimumUsd).toBe(25);
  });
  it("offers up to 10% annual return", () => {
    expect(protectedFactoring.annualReturnPercent).toBe(10);
  });
  it("runs from 15 to 180 days", () => {
    expect(protectedFactoring.minTermDays).toBe(15);
    expect(protectedFactoring.maxTermDays).toBe(180);
  });
  it("guarantees 100% of capital", () => {
    expect(protectedFactoring.guaranteedCapitalPercent).toBe(100);
  });
  it("compares savings returns up to 5.6% annually", () => {
    expect(savingsAlternatives.annualReturnPercent).toBe(5.6);
  });
  it("compares fixed deposits from 30 to 360 days", () => {
    expect(savingsAlternatives.minDepositTermDays).toBe(30);
    expect(savingsAlternatives.maxDepositTermDays).toBe(360);
  });
});