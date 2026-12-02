import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  Sparkles,
  HelpCircle,
  Stethoscope,
  Building2,
  Briefcase,
  TrendingUp,
} from 'lucide-react';
import { CustomerProfile, FinancingPurpose } from '../types';
import { formatInr, formatLakh } from '../utils/loanCalculations';

interface EligibilityViewProps {
  customer: CustomerProfile;
  initialPurpose?: FinancingPurpose;
  onContinue: (assessmentData: {
    purpose: FinancingPurpose;
    borrowAmount: number;
    monthlyIncome: number;
    existingEmi: number;
    practiceTenure: number;
    operatingModel: string;
  }) => void;
  onBack: () => void;
}

const PURPOSES: FinancingPurpose[] = [
  'Medical Equipment',
  'Clinic Expansion',
  'Office Setup',
  'Working Capital',
  'Other Professional Needs',
];

export const EligibilityView: React.FC<EligibilityViewProps> = ({
  customer,
  initialPurpose,
  onContinue,
  onBack,
}) => {
  const [purpose, setPurpose] = useState<FinancingPurpose>(
    initialPurpose || 'Medical Equipment'
  );
  const [borrowAmount, setBorrowAmount] = useState<number>(1800000);
  const [monthlyIncome, setMonthlyIncome] = useState<number>(customer.monthlyIncome || 350000);
  const [existingEmi, setExistingEmi] = useState<number>(customer.existingEmi || 40000);
  const [practiceTenure, setPracticeTenure] = useState<number>(customer.experienceYears || 8);
  const [operatingModel, setOperatingModel] = useState<string>('Independent Practice');

  const handleProceed = (e: React.FormEvent) => {
    e.preventDefault();
    onContinue({
      purpose,
      borrowAmount,
      monthlyIncome,
      existingEmi,
      practiceTenure,
      operatingModel,
    });
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header & Progress Indicator */}
      <div className="space-y-1">
        <div className="flex items-center justify-between text-xs text-[#68777C] font-semibold mb-1">
          <span className="text-[#A3172B] font-bold">Step 2 · Financial Questionnaire</span>
          <span>Questionnaire</span>
        </div>
        <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
          <div className="w-1/2 h-full bg-[#A3172B] rounded-full" />
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172B30] tracking-tight pt-2">
          Let&apos;s find a suitable financing option.
        </h1>
        <p className="text-xs sm:text-sm text-[#68777C]">
          Answer a few quick questions about your practice cash flow to check your indicative eligibility.
        </p>
      </div>

      {/* Main Questionnaire Form */}
      <form onSubmit={handleProceed} className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-2xs space-y-6">
        {/* 1. What do you need the loan for? */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-2">
            1. What do you need the loan for?
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {PURPOSES.map((p) => {
              const isSelected = purpose === p;
              return (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPurpose(p)}
                  className={`p-3 rounded-xl border text-left text-xs font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-red-50/80 border-[#A3172B] text-[#A3172B] ring-1 ring-[#A3172B]'
                      : 'bg-[#F7F8FA] border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {p}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. How much do you want to borrow? (Slider) */}
        <div className="border-t border-slate-100 pt-5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">
              2. How much do you want to borrow?
            </label>
            <div className="text-right">
              <span className="text-2xl font-extrabold text-[#A3172B] tabular-nums">
                {formatInr(borrowAmount)}
              </span>
              <span className="text-xs text-[#68777C] ml-1 font-medium">
                ({formatLakh(borrowAmount)})
              </span>
            </div>
          </div>

          <div className="mt-3">
            <input
              type="range"
              min={500000}
              max={3000000}
              step={50000}
              value={borrowAmount}
              onChange={(e) => setBorrowAmount(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#A3172B]"
            />
            <div className="flex justify-between text-[11px] text-[#68777C] mt-1 font-mono">
              <span>₹5 Lakh (Min)</span>
              <span>₹18 Lakh</span>
              <span>₹30 Lakh (Max)</span>
            </div>
          </div>
        </div>

        {/* 3. Estimated Monthly Income & 4. Existing EMI commitments */}
        <div className="border-t border-slate-100 pt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
              3. Estimated Monthly Net Receipts / Income
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">
                ₹
              </span>
              <input
                type="number"
                min={50000}
                step={10000}
                value={monthlyIncome}
                onChange={(e) => setMonthlyIncome(Number(e.target.value))}
                className="w-full pl-8 pr-3 py-2 text-xs sm:text-sm font-mono font-bold bg-[#F7F8FA] border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#A3172B] focus:outline-none"
              />
            </div>
            <span className="text-[11px] text-[#68777C] mt-0.5 block">
              Average collections over last 6 months
            </span>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
              4. Current Monthly Loan EMIs
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">
                ₹
              </span>
              <input
                type="number"
                min={0}
                step={5000}
                value={existingEmi}
                onChange={(e) => setExistingEmi(Number(e.target.value))}
                className="w-full pl-8 pr-3 py-2 text-xs sm:text-sm font-mono font-bold bg-[#F7F8FA] border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#A3172B] focus:outline-none"
              />
            </div>
            <span className="text-[11px] text-[#68777C] mt-0.5 block">
              Enter 0 if you have no ongoing EMIs
            </span>
          </div>
        </div>

        {/* 5. How long practicing & 6. Operating model */}
        <div className="border-t border-slate-100 pt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
              5. Years in Active Practice
            </label>
            <input
              type="number"
              min={1}
              max={40}
              value={practiceTenure}
              onChange={(e) => setPracticeTenure(Number(e.target.value))}
              className="w-full px-3 py-2 text-xs sm:text-sm font-mono bg-[#F7F8FA] border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#A3172B] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
              6. Operating Structure
            </label>
            <select
              value={operatingModel}
              onChange={(e) => setOperatingModel(e.target.value)}
              className="w-full px-3 py-2 text-xs sm:text-sm bg-[#F7F8FA] border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#A3172B] focus:outline-none cursor-pointer"
            >
              <option value="Independent Practice">Operate an Independent Practice</option>
              <option value="Partnership Clinic / Firm">Partnership Clinic / Firm</option>
              <option value="Consultant / Receiving Professional Fees">Consultant / Receiving Professional Fees</option>
            </select>
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-2">
          <button
            type="submit"
            className="w-full py-3 bg-[#A3172B] hover:bg-[#850E20] text-white text-xs sm:text-sm font-bold rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs active:scale-[0.99]"
          >
            <span>Continue to Financial Assessment</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </form>

      {/* Back button */}
      <button
        onClick={onBack}
        className="text-xs font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-1.5 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Professional Details</span>
      </button>
    </div>
  );
};
