export interface LoanCalculationResult {
  principal: number;
  annualRate: number;
  tenureMonths: number;
  monthlyEmi: number;
  totalInterest: number;
  totalRepayment: number;
  processingFee: number;
  processingFeeGst: number;
  totalProcessingFee: number;
  netDisbursal: number;
  apr: number;
}

/**
 * Standard amortizing loan formula:
 * EMI = P * r * (1 + r)^n / ((1 + r)^n - 1)
 */
export function calculateAmortizingLoan(
  principal: number,
  annualRate: number,
  tenureMonths: number,
  processingFeePercent: number = 1.0 // 1% processing fee standard
): LoanCalculationResult {
  const p = Math.max(0, principal);
  const n = Math.max(1, tenureMonths);
  const r = annualRate / 12 / 100;

  let monthlyEmi = 0;
  if (r > 0) {
    const factor = Math.pow(1 + r, n);
    monthlyEmi = Math.round((p * r * factor) / (factor - 1));
  } else {
    monthlyEmi = Math.round(p / n);
  }

  const totalRepayment = monthlyEmi * n;
  const totalInterest = Math.max(0, totalRepayment - p);

  // Processing fee calculation (1% + 18% GST)
  const processingFee = Math.round((p * processingFeePercent) / 100);
  const processingFeeGst = Math.round(processingFee * 0.18);
  const totalProcessingFee = processingFee + processingFeeGst;
  const netDisbursal = Math.max(0, p - totalProcessingFee);

  // Calculate true APR including processing fee
  const apr = calculateApr(netDisbursal, monthlyEmi, n, annualRate);

  return {
    principal: p,
    annualRate,
    tenureMonths: n,
    monthlyEmi,
    totalInterest,
    totalRepayment,
    processingFee,
    processingFeeGst,
    totalProcessingFee,
    netDisbursal,
    apr,
  };
}

/**
 * Newton-Raphson approximation for APR (Annual Percentage Rate)
 */
function calculateApr(
  netDisbursal: number,
  monthlyEmi: number,
  n: number,
  fallbackRate: number
): number {
  if (netDisbursal <= 0 || monthlyEmi <= 0 || n <= 0) return fallbackRate;

  let r = fallbackRate / 12 / 100;
  const tolerance = 1e-6;
  const maxIterations = 50;

  for (let iter = 0; iter < maxIterations; iter++) {
    if (Math.abs(r) < 1e-7) {
      r = 1e-5;
    }
    const invR = 1 / (1 + r);
    const powFactor = Math.pow(invR, n);
    const pv = (monthlyEmi * (1 - powFactor)) / r;
    const f = netDisbursal - pv;

    if (Math.abs(f) < tolerance) {
      break;
    }

    const dSum =
      monthlyEmi *
      ((n * r * Math.pow(invR, n + 1) - (1 - powFactor)) / (r * r));
    const df = -dSum;

    if (Math.abs(df) < 1e-9) break;

    const nextR = r - f / df;
    if (nextR <= 0 || isNaN(nextR)) {
      break;
    }
    r = nextR;
  }

  const annualizedApr = r * 12 * 100;
  return Number(annualizedApr.toFixed(2));
}

/**
 * Compare all standard loan tenures for a given principal
 */
export function getTenureComparisons(
  principal: number,
  annualRate: number = 12.25
) {
  const tenures = [12, 24, 36, 48, 60];
  return tenures.map((t) => {
    const calc = calculateAmortizingLoan(principal, annualRate, t);
    return {
      tenureMonths: t,
      tenureYears: t / 12,
      monthlyEmi: calc.monthlyEmi,
      totalInterest: calc.totalInterest,
      totalRepayment: calc.totalRepayment,
    };
  });
}

/**
 * Format numbers according to Indian numbering system (Lakhs / Crores)
 * e.g. 1800000 -> "₹18,00,000"
 */
export function formatInr(amount: number): string {
  const rounded = Math.round(amount);
  return '₹' + rounded.toLocaleString('en-IN');
}

/**
 * Format amount in Lakh shorthand (e.g. 1800000 -> "₹18 Lakh")
 */
export function formatLakh(amount: number): string {
  const lakhs = amount / 100000;
  if (Number.isInteger(lakhs)) {
    return `₹${lakhs} Lakh`;
  }
  return `₹${lakhs.toFixed(1)} Lakh`;
}
