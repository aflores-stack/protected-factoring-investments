export const protectedFactoring = {
  minimumPen: 100,
  minimumUsd: 25,
  annualReturnPercent: 10,
  minTermDays: 15,
  maxTermDays: 180,
  guaranteedCapitalPercent: 100,
};

export const savingsAlternatives = {
  annualReturnPercent: 5.6,
  minDepositTermDays: 30,
  maxDepositTermDays: 360,
};

export const comparison = [
  ["Monto mínimo", "Variable pero con montos elevados para acceder a tasas preferenciales", `S/${protectedFactoring.minimumPen} o $${protectedFactoring.minimumUsd}`],
  ["Rentabilidad", `Hasta ${savingsAlternatives.annualReturnPercent}% anual`, `Hasta ${protectedFactoring.annualReturnPercent}% anual`],
  ["Plazos", `Disponibilidad inmediata para cuentas de ahorro y de ${savingsAlternatives.minDepositTermDays} a ${savingsAlternatives.maxDepositTermDays} días para depósitos a plazo fijo`, `${protectedFactoring.minTermDays} a ${protectedFactoring.maxTermDays} días`],
  ["Riesgo", "Bajo", "Bajo"],
  ["Respaldo", "Fondo de Seguro de Depósitos (FSD)", `Título valor está registrado en CAVALI y Prestamype garantiza el pago del ${protectedFactoring.guaranteedCapitalPercent}% de tu capital más ganancia`],
];