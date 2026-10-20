import { describe, expect, it } from "vitest";
import { comparison, comparisonDisclaimer, fixedDeposits, protectedFactoring, savingsAccounts } from "@/lib/protected-factoring";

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
  it("compares savings accounts from S/1 at up to 5.6% annually", () => {
    expect(savingsAccounts.minimumPen).toBe(1);
    expect(savingsAccounts.annualReturnPercent).toBe(5.6);
  });
  it("compares fixed deposits from S/500 at up to 5.5% annually for 360 days", () => {
    expect(fixedDeposits.minimumPen).toBe(500);
    expect(fixedDeposits.annualReturnPercent).toBe(5.5);
    expect(fixedDeposits.termDays).toBe(360);
  });
  it("shows one savings, one deposit and one protected value per row", () => {
    expect(comparison.every(row => row.length === 4)).toBe(true);
    expect(comparison.map(row => row[0])).toEqual(["Monto mínimo", "Rentabilidad", "Plazos", "Riesgo", "Respaldo"]);
  });
  it("marks only the protected backing with an asterisk", () => {
    const respaldo = comparison.find(row => row[0] === "Respaldo");
    expect(respaldo?.[1]).toBe("Fondo de Seguro de Depósitos (FSD)");
    expect(respaldo?.[2]).toBe("Fondo de Seguro de Depósitos (FSD)");
    expect(respaldo?.[3]?.endsWith("*")).toBe(true);
    expect(comparisonDisclaimer).toBe("El pago 100% garantizado solo es en oportunidades protegidas.");
  });
});
