import React, { useState } from 'react';
import {
  Sliders,
  ArrowRight,
  ArrowLeft,
  Check,
  TrendingDown,
  Info,
} from 'lucide-react';
import {
  calculateAmortizingLoan,
  getTenureComparisons,
  formatInr,
  formatLakh,
} from '../utils/loanCalculations';

interface CustomizeViewProps {
  initialAmount?: number;
  initialTenure?: number;
  onContinue: (customized: { amount: number; tenureMonths: number; rate: number }) => void;
  onBack: () => void;
}

const TENURE_OPTIONS = [12, 24, 36, 48, 60];

export const CustomizeView: React.FC<CustomizeViewProps> = ({
  initialAmount = 1800000,
  initialTenure = 48,
  onContinue,
  onBack,
}) => {
  const [loanAmount, setLoanAmount] = useState<number>(initialAmount);
  const [tenureMonths, setTenureMonths] = useState<number>(initialTenure);

  // Interest rate varies slightly based on tenure (11.95% for <=24m, 12.25% for 36-60m)
  const annualRate = tenureMonths <= 24 ? 11.95 : 12.25;

  const loanMath = calculateAmortizingLoan(loanAmount, annualRate, tenureMonths);
  const comparisons = getTenureComparisons(loanAmount, annualRate);

  const principalPercent = Math.round((loanMath.principal / loanMath.totalRepayment) * 100);
  const interestPercent = 100 - principalPercent;

  const handleProceed = () => {
    onContinue({
      amount: loanAmount,
      tenureMonths,
      rate: annualRate,
    });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <span className="text-xs font-bold uppercase tracking-wider text-[#A3172B]">
          EMI Calculator & Customization
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172B30] tracking-tight">
          Make your loan work for you.
        </h1>
        <p className="text-xs sm:text-sm text-[#68777C]">
          Adjust the loan amount and repayment period to find an installment that fits comfortably into your practice cash flow.
        </p>
      </div>

      {/* Main Interactive Calculator Card */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        {/* Slider 1: Loan Amount */}
        <div>
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">
              Loan Amount
            </label>
            <div className="text-right">
              <span className="text-2xl sm:text-3xl font-extrabold text-[#A3172B] tabular-nums">
                {formatInr(loanAmount)}
              </span>
              <span className="text-xs text-[#68777C] ml-1.5 font-medium">
                ({formatLakh(loanAmount)})
              </span>
            </div>
          </div>

          <div className="mt-3">
            <input
              type="range"
              min={500000}
              max={3000000}
              step={50000}
              value={loanAmount}
              onChange={(e) => setLoanAmount(Number(e.target.value))}
              className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#A3172B]"
            />
            <div className="flex justify-between text-[11px] text-[#68777C] mt-1.5 font-mono">
              <span>₹5 Lakh (Min)</span>
              <span>₹18 Lakh</span>
              <span>₹30 Lakh (Max)</span>
            </div>
          </div>
        </div>

        {/* Tenure Selector */}
        <div className="border-t border-slate-100 pt-5">
          <div className="flex items-center justify-between mb-2.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">
              Repayment Tenure
            </label>
            <span className="text-xs font-bold text-[#00897B]">
              {tenureMonths} Months ({tenureMonths / 12} Years)
            </span>
          </div>

          <div className="grid grid-cols-5 gap-2 sm:gap-3">
            {TENURE_OPTIONS.map((months) => {
              const isSelected = tenureMonths === months;
              return (
                <button
                  key={months}
                  type="button"
                  onClick={() => setTenureMonths(months)}
                  className={`py-3 px-2 rounded-xl text-center transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#A3172B] text-white shadow-xs font-bold'
                      : 'bg-[#F7F8FA] hover:bg-slate-100 text-slate-700 border border-slate-200 font-semibold'
                  }`}
                >
                  <span className="text-xs sm:text-sm block">{months}m</span>
                  <span className="text-[10px] block opacity-80 font-normal">
                    {months / 12} yrs
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Calculation Highlight Box */}
        <div className="bg-[#F7F8FA] p-5 rounded-2xl border border-slate-200 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200/80 pb-4">
            <div>
              <span className="text-[11px] font-medium text-[#68777C] uppercase tracking-wide block">
                Calculated Monthly Installment (EMI)
              </span>
              <span className="text-3xl sm:text-4xl font-extrabold text-[#172B30] tabular-nums mt-0.5 block">
                {formatInr(loanMath.monthlyEmi)}
              </span>
            </div>

            <div className="text-left sm:text-right">
              <span className="text-xs font-bold text-[#00897B] block">
                {annualRate}% p.a. Reducing
              </span>
              <span className="text-[11px] text-[#68777C]">
                Calculated on monthly reducing balance
              </span>
            </div>
          </div>

          {/* Principal and Interest Breakdown Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold">
              <span className="flex items-center gap-1.5 text-slate-700">
                <span className="w-2.5 h-2.5 rounded-xs bg-[#A3172B]" />
                Principal: <strong className="text-slate-900">{formatInr(loanMath.principal)}</strong> ({principalPercent}%)
              </span>
              <span className="flex items-center gap-1.5 text-slate-700">
                <span className="w-2.5 h-2.5 rounded-xs bg-[#00897B]" />
                Interest: <strong className="text-slate-900">{formatInr(loanMath.totalInterest)}</strong> ({interestPercent}%)
              </span>
            </div>

            <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden flex">
              <div
                className="bg-[#A3172B] h-full transition-all duration-200"
                style={{ width: `${principalPercent}%` }}
              />
              <div
                className="bg-[#00897B] h-full transition-all duration-200"
                style={{ width: `${interestPercent}%` }}
              />
            </div>

            <div className="flex justify-between text-[11px] text-[#68777C] pt-0.5">
              <span>Total Repayment Over {tenureMonths} Months:</span>
              <span className="font-bold text-slate-900 tabular-nums">
                {formatInr(loanMath.totalRepayment)}
              </span>
            </div>
          </div>
        </div>

        {/* Side-by-Side Comparison of Available Tenure Options */}
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-800 uppercase tracking-wide">
              Tenure Comparison ({formatLakh(loanAmount)})
            </span>
            <span className="text-[11px] text-[#68777C]">
              Compare monthly commitments
            </span>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F7F8FA] border-b border-slate-200 text-slate-600 font-semibold">
                <tr>
                  <th className="py-2.5 px-3">Tenure</th>
                  <th className="py-2.5 px-3">Monthly EMI</th>
                  <th className="py-2.5 px-3">Total Interest</th>
                  <th className="py-2.5 px-3">Total Repayment</th>
                  <th className="py-2.5 px-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {comparisons.map((c) => {
                  const isCurrent = c.tenureMonths === tenureMonths;
                  return (
                    <tr
                      key={c.tenureMonths}
                      className={`transition-colors ${
                        isCurrent ? 'bg-red-50/60 font-semibold' : 'hover:bg-slate-50'
                      }`}
                    >
                      <td className="py-2.5 px-3">
                        <span className="font-bold text-slate-900">{c.tenureMonths} Months</span>
                        <span className="text-[10px] text-slate-500 block">({c.tenureYears} yrs)</span>
                      </td>
                      <td className="py-2.5 px-3 font-extrabold text-[#A3172B] tabular-nums">
                        {formatInr(c.monthlyEmi)}
                      </td>
                      <td className="py-2.5 px-3 text-slate-700 tabular-nums">
                        {formatInr(c.totalInterest)}
                      </td>
                      <td className="py-2.5 px-3 text-slate-900 tabular-nums font-medium">
                        {formatInr(c.totalRepayment)}
                      </td>
                      <td className="py-2.5 px-3 text-right">
                        {isCurrent ? (
                          <span className="text-[10px] font-bold text-[#A3172B] bg-white px-2 py-1 rounded border border-red-200">
                            Selected
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setTenureMonths(c.tenureMonths)}
                            className="text-[10px] font-semibold text-slate-600 hover:text-[#A3172B] hover:underline cursor-pointer"
                          >
                            Select
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Primary CTA */}
        <div className="pt-2">
          <button
            onClick={handleProceed}
            className="w-full py-3.5 bg-[#A3172B] hover:bg-[#850E20] text-white text-xs sm:text-sm font-bold rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
          >
            <span>Continue With This Option</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Back button */}
      <button
        onClick={onBack}
        className="text-xs font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-1.5 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Offer Overview</span>
      </button>
    </div>
  );
};
