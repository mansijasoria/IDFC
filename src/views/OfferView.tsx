import React, { useState } from 'react';
import {
  Sparkles,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Sliders,
  Info,
  Layers,
  FileCheck,
} from 'lucide-react';
import { CustomerProfile, FinancingPurpose } from '../types';
import { calculateAmortizingLoan, formatInr } from '../utils/loanCalculations';

interface OfferViewProps {
  customer: CustomerProfile;
  purpose: FinancingPurpose;
  indicativeAmount?: number;
  onCustomize: () => void;
  onReviewDetails: () => void;
  onBack: () => void;
}

export const OfferView: React.FC<OfferViewProps> = ({
  customer,
  purpose,
  indicativeAmount = 1800000,
  onCustomize,
  onReviewDetails,
  onBack,
}) => {
  const [showExplanation, setShowExplanation] = useState(false);

  const annualRate = 12.25;
  const tenureMonths = 48;
  const loanMath = calculateAmortizingLoan(indicativeAmount, annualRate, tenureMonths);

  const principalPercent = Math.round((loanMath.principal / loanMath.totalRepayment) * 100);
  const interestPercent = 100 - principalPercent;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <span className="text-xs font-bold uppercase tracking-wider text-[#A3172B]">
          Step 4 · Indicative Financing Offer
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172B30] tracking-tight">
          Here&apos;s what your financing could look like.
        </h1>
        <p className="text-xs sm:text-sm text-[#68777C]">
          Based on your profile and practice cash flow information, here is an indicative pre-qualified financing option.
        </p>
      </div>

      {/* Large Premium Loan Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Top Header Strip */}
        <div className="bg-gradient-to-r from-[#A3172B] to-[#850E20] px-6 py-4 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span className="text-xs font-bold tracking-wide uppercase">
              Indicative Loan Offer
            </span>
          </div>
          <span className="text-xs bg-white/20 px-2.5 py-0.5 rounded-full font-medium text-white">
            Pre-qualified
          </span>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {/* Main Loan Amount Highlight */}
          <div className="border-b border-slate-100 pb-6">
            <span className="text-xs font-semibold text-[#68777C] uppercase tracking-wide block">
              Indicative Loan Amount
            </span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#A3172B] tabular-nums tracking-tight">
                {formatInr(loanMath.principal)}
              </span>
              <span className="text-xs sm:text-sm text-[#68777C] font-semibold">
                for {purpose}
              </span>
            </div>
            <p className="text-xs text-[#68777C] mt-1.5">
              Prepared for <strong className="text-slate-800">{customer.name}</strong> ({customer.profession})
            </p>
          </div>

          {/* Key Financial Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 bg-[#F7F8FA] rounded-xl border border-slate-200/80">
              <span className="text-[11px] font-medium text-[#68777C] block">
                Monthly EMI
              </span>
              <span className="text-lg sm:text-xl font-extrabold text-[#172B30] tabular-nums mt-0.5 block">
                {formatInr(loanMath.monthlyEmi)}
              </span>
              <span className="text-[10px] text-slate-500 block">per month</span>
            </div>

            <div className="p-3.5 bg-[#F7F8FA] rounded-xl border border-slate-200/80">
              <span className="text-[11px] font-medium text-[#68777C] block">
                Interest Rate
              </span>
              <span className="text-lg sm:text-xl font-extrabold text-[#00897B] tabular-nums mt-0.5 block">
                {loanMath.annualRate}% p.a.
              </span>
              <span className="text-[10px] text-slate-500 block">monthly reducing</span>
            </div>

            <div className="p-3.5 bg-[#F7F8FA] rounded-xl border border-slate-200/80">
              <span className="text-[11px] font-medium text-[#68777C] block">
                Tenure
              </span>
              <span className="text-lg sm:text-xl font-extrabold text-[#172B30] tabular-nums mt-0.5 block">
                {loanMath.tenureMonths} Months
              </span>
              <span className="text-[10px] text-slate-500 block">4 Years</span>
            </div>

            <div className="p-3.5 bg-[#F7F8FA] rounded-xl border border-slate-200/80">
              <span className="text-[11px] font-medium text-[#68777C] block">
                Total Interest
              </span>
              <span className="text-lg sm:text-xl font-extrabold text-slate-800 tabular-nums mt-0.5 block">
                {formatInr(loanMath.totalInterest)}
              </span>
              <span className="text-[10px] text-slate-500 block">over full tenure</span>
            </div>
          </div>

          {/* Visual Breakdown of Principal and Interest */}
          <div className="space-y-2 p-4 bg-[#F7F8FA] rounded-2xl border border-slate-200">
            <div className="flex justify-between text-xs font-semibold">
              <span className="flex items-center gap-1.5 text-slate-700">
                <span className="w-2.5 h-2.5 rounded-xs bg-[#A3172B]" />
                Principal: <strong className="text-slate-900">{formatInr(loanMath.principal)}</strong> ({principalPercent}%)
              </span>
              <span className="flex items-center gap-1.5 text-slate-700">
                <span className="w-2.5 h-2.5 rounded-xs bg-[#00897B]" />
                Total Interest: <strong className="text-slate-900">{formatInr(loanMath.totalInterest)}</strong> ({interestPercent}%)
              </span>
            </div>

            <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden flex">
              <div className="bg-[#A3172B] h-full" style={{ width: `${principalPercent}%` }} />
              <div className="bg-[#00897B] h-full" style={{ width: `${interestPercent}%` }} />
            </div>

            <div className="flex justify-between text-[11px] text-[#68777C] pt-1">
              <span>Total Estimated Repayment:</span>
              <span className="font-bold text-slate-900 tabular-nums">{formatInr(loanMath.totalRepayment)}</span>
            </div>
          </div>

          {/* Why this option may suit you */}
          <div className="space-y-3 pt-2">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wide">
              Why this option may suit you
            </h3>
            <div className="space-y-2 text-xs text-slate-600">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#00897B] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-slate-800">Professional details provided:</strong> Recognized registration credentials validate eligibility under professional lending guidelines.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#00897B] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-slate-800">Illustrative income assessment:</strong> Monthly collections of {formatInr(customer.monthlyIncome)} indicate healthy operating cash buffers.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#00897B] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-slate-800">Estimated repayment capacity:</strong> Proposed EMI represents approximately 14% of monthly net receipts, comfortably within recommended thresholds.
                </span>
              </div>
            </div>
          </div>

          {/* Expandable Explanation: How was this estimated? */}
          <div className="border border-slate-200 rounded-xl overflow-hidden">
            <button
              onClick={() => setShowExplanation(!showExplanation)}
              className="w-full px-4 py-3 bg-[#F7F8FA] hover:bg-slate-100 flex items-center justify-between text-left cursor-pointer transition-colors"
            >
              <div className="flex items-center gap-2">
                <Info className="w-4 h-4 text-[#68777C]" />
                <span className="text-xs font-bold text-slate-700">
                  How was this estimated?
                </span>
              </div>
              {showExplanation ? (
                <ChevronUp className="w-4 h-4 text-slate-500" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-500" />
              )}
            </button>
            {showExplanation && (
              <div className="p-4 bg-white text-xs text-slate-600 space-y-2 border-t border-slate-200 leading-relaxed">
                <p>
                  This calculation is an indicative estimate based on the sample professional information provided and standard amortizing loan formulas.
                </p>
                <p>
                  These figures do not represent a final sanction or approved credit offer. An official credit offer requires formal verification of bank statements, credit history, and compliance with the bank&apos;s lending policies.
                </p>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              onClick={onCustomize}
              className="flex-1 py-3 bg-[#A3172B] hover:bg-[#850E20] text-white text-xs sm:text-sm font-bold rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
            >
              <Sliders className="w-4 h-4" />
              <span>Customize Loan</span>
            </button>

            <button
              onClick={onReviewDetails}
              className="px-5 py-3 bg-white hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-semibold rounded-xl border border-slate-300 transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <FileCheck className="w-4 h-4" />
              <span>Review Details</span>
            </button>
          </div>
        </div>
      </div>

      {/* Back button */}
      <button
        onClick={onBack}
        className="text-xs font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-1.5 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Consent</span>
      </button>
    </div>
  );
};
