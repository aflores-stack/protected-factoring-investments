export const protectedFactoring = {
  minimumPen: 100,
  minimumUsd: 25,
  annualReturnPercent: 10,
  minTermDays: 15,
  maxTermDays: 180,
  guaranteedCapitalPercent: 100,
};

export const savingsAccounts = {
  minimumPen: 1,
  annualReturnPercent: 5.6,
};

export const fixedDeposits = {
  minimumPen: 500,
  annualReturnPercent: 5.5,
  termDays: 360,
};

export const comparison = [
  ["Monto mínimo", `S/${savingsAccounts.minimumPen}`, `S/${fixedDeposits.minimumPen}`, `S/${protectedFactoring.minimumPen} o $${protectedFactoring.minimumUsd}`],
  ["Rentabilidad", `Hasta ${savingsAccounts.annualReturnPercent}% anual`, `Hasta ${fixedDeposits.annualReturnPercent}% anual`, `Hasta ${protectedFactoring.annualReturnPercent}% anual`],
  ["Plazos", "Disponibilidad inmediata", `${fixedDeposits.termDays} días`, `${protectedFactoring.minTermDays} a ${protectedFactoring.maxTermDays} días`],
  ["Riesgo", "Bajo", "Bajo", "Bajo"],
  ["Respaldo", "Fondo de Seguro de Depósitos (FSD)", "Fondo de Seguro de Depósitos (FSD)", `Título valor está registrado en CAVALI y Prestamype garantiza el pago del ${protectedFactoring.guaranteedCapitalPercent}% de tu capital más ganancia*`],
];

export const comparisonDisclaimer = "El pago 100% garantizado solo es en oportunidades protegidas.";
