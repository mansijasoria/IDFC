import React, { useState } from 'react';
import {
  Layers,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Stethoscope,
  Building2,
  Briefcase,
  Calendar,
  AlertCircle,
  HelpCircle,
  CheckCircle2,
  RefreshCw,
} from 'lucide-react';
import { CustomerProfile, PracticeLineAccount } from '../types';
import { INITIAL_PRACTICE_LINES } from '../data/sampleCustomers';
import { formatInr, formatLakh } from '../utils/loanCalculations';

interface PracticeLineViewProps {
  customer: CustomerProfile;
}

export const PracticeLineView: React.FC<PracticeLineViewProps> = ({ customer }) => {
  const initialLine = INITIAL_PRACTICE_LINES[customer.id] || {
    totalLimit: 3000000,
    utilizedAmount: 750000,
    availableLimit: 2250000,
    interestRate: 12.5,
    monthlyInterestDue: 7812,
    nextBillingDate: '05 Dec 2026',
    minimumDue: 7812,
  };

  // Interactive draw & repayment simulator state
  const [simulatedUtilized, setSimulatedUtilized] = useState<number>(initialLine.utilizedAmount);

  const totalLimit = initialLine.totalLimit;
  const simulatedAvailable = Math.max(0, totalLimit - simulatedUtilized);
  const monthlyInterest = Math.round((simulatedUtilized * (initialLine.interestRate / 100)) / 12);
  const utilizationPercent = Math.round((simulatedUtilized / totalLimit) * 100);

  const handleResetSimulator = () => {
    setSimulatedUtilized(initialLine.utilizedAmount);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <span className="text-xs font-bold uppercase tracking-wider text-[#A3172B]">
          Flexible Working Credit
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172B30] tracking-tight">
          Financing that grows with your practice.
        </h1>
        <p className="text-xs sm:text-sm text-[#68777C]">
          As your professional needs change, explore financing options for your next stage of growth.
        </p>
      </div>

      {/* Main Credit Facility Overview Card */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-red-50 text-[#A3172B] flex items-center justify-center font-bold">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-[#A3172B] tracking-wider block">
                UDAAN Practice Line
              </span>
              <h2 className="text-lg font-bold text-[#172B30]">
                Pre-Approved Revolving Facility
              </h2>
            </div>
          </div>

          <div className="text-left sm:text-right">
            <span className="text-[11px] text-[#68777C] block">Total Approved Limit</span>
            <span className="text-2xl sm:text-3xl font-extrabold text-[#172B30] tabular-nums block">
              {formatInr(totalLimit)}
            </span>
            <span className="text-[10px] text-slate-500 font-mono">
              Annual renewal facility
            </span>
          </div>
        </div>

        {/* Utilization Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-semibold">
            <span className="text-slate-700">
              Utilized: <strong className="text-slate-900">{formatInr(simulatedUtilized)}</strong> ({utilizationPercent}%)
            </span>
            <span className="text-[#00897B]">
              Available to Draw: <strong className="text-[#00897B]">{formatInr(simulatedAvailable)}</strong>
            </span>
          </div>

          <div className="w-full h-3.5 bg-slate-200 rounded-full overflow-hidden flex">
            <div
              className="bg-[#A3172B] h-full transition-all duration-200"
              style={{ width: `${utilizationPercent}%` }}
            />
            <div
              className="bg-[#00897B] h-full transition-all duration-200"
              style={{ width: `${100 - utilizationPercent}%` }}
            />
          </div>
        </div>

        {/* Repayment and Interest Summary Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3.5 bg-[#F7F8FA] rounded-2xl border border-slate-200/80">
            <span className="text-[11px] font-medium text-[#68777C] block">
              Interest Rate
            </span>
            <span className="text-base sm:text-lg font-bold text-[#00897B] tabular-nums mt-0.5 block">
              {initialLine.interestRate}% p.a.
            </span>
            <span className="text-[10px] text-slate-500 block">only on drawn funds</span>
          </div>

          <div className="p-3.5 bg-[#F7F8FA] rounded-2xl border border-slate-200/80">
            <span className="text-[11px] font-medium text-[#68777C] block">
              Monthly Interest
            </span>
            <span className="text-base sm:text-lg font-bold text-[#172B30] tabular-nums mt-0.5 block">
              {formatInr(monthlyInterest)}
            </span>
            <span className="text-[10px] text-slate-500 block">serviceable monthly</span>
          </div>

          <div className="p-3.5 bg-[#F7F8FA] rounded-2xl border border-slate-200/80">
            <span className="text-[11px] font-medium text-[#68777C] block">
              Next Billing Date
            </span>
            <span className="text-base sm:text-lg font-bold text-slate-800 tabular-nums mt-0.5 block">
              {initialLine.nextBillingDate}
            </span>
            <span className="text-[10px] text-slate-500 block">automated debit</span>
          </div>

          <div className="p-3.5 bg-[#F7F8FA] rounded-2xl border border-slate-200/80">
            <span className="text-[11px] font-medium text-[#68777C] block">
              Minimum Due
            </span>
            <span className="text-base sm:text-lg font-bold text-[#A3172B] tabular-nums mt-0.5 block">
              {formatInr(monthlyInterest)}
            </span>
            <span className="text-[10px] text-slate-500 block">interest only</span>
          </div>
        </div>

        {/* Interactive Draw & Repayment Simulator */}
        <div className="p-5 bg-[#F7F8FA] rounded-2xl border border-slate-200 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#A3172B]" />
              <span className="text-xs font-bold text-[#172B30]">
                Interactive Drawdown Simulator
              </span>
            </div>
            <button
              onClick={handleResetSimulator}
              className="text-xs text-slate-500 hover:text-slate-800 flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>

          <p className="text-xs text-[#68777C]">
            Slide to simulate drawing additional funds or making repayments. See how your monthly interest changes in real time.
          </p>

          <div>
            <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>Simulated Drawdown:</span>
              <span className="font-mono text-[#A3172B] text-sm">
                {formatInr(simulatedUtilized)}
              </span>
            </div>

            <input
              type="range"
              min={0}
              max={totalLimit}
              step={50000}
              value={simulatedUtilized}
              onChange={(e) => setSimulatedUtilized(Number(e.target.value))}
              className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#A3172B]"
            />
            <div className="flex justify-between text-[11px] text-[#68777C] mt-1 font-mono">
              <span>₹0 (Zero drawn)</span>
              <span>{formatLakh(totalLimit / 2)}</span>
              <span>{formatLakh(totalLimit)} (Full limit)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Possible Growth Use Cases */}
      <div className="space-y-3">
        <span className="text-xs font-bold uppercase tracking-wide text-[#68777C] block">
          Designed for Your Practice Lifecycle
        </span>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-2xs space-y-1">
            <span className="text-xs font-bold text-[#172B30] block">New medical equipment</span>
            <p className="text-[11px] text-[#68777C]">
              Upgrade diagnostic modalities without fresh loan sanction paperwork.
            </p>
          </div>

          <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-2xs space-y-1">
            <span className="text-xs font-bold text-[#172B30] block">Clinic expansion</span>
            <p className="text-[11px] text-[#68777C]">
              Fund immediate fitouts, patient consultation cabins, and specialized operatory rooms.
            </p>
          </div>

          <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-2xs space-y-1">
            <span className="text-xs font-bold text-[#172B30] block">Office renovation</span>
            <p className="text-[11px] text-[#68777C]">
              Enhance ergonomics, patient reception, and professional practice prestige.
            </p>
          </div>

          <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-2xs space-y-1">
            <span className="text-xs font-bold text-[#172B30] block">Working capital</span>
            <p className="text-[11px] text-[#68777C]">
              Manage inventory and staff salaries during seasonal patient volume shifts.
            </p>
          </div>

          <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-2xs space-y-1 sm:col-span-2 md:col-span-2">
            <span className="text-xs font-bold text-[#172B30] block">Additional practice location</span>
            <p className="text-[11px] text-[#68777C]">
              Rapidly deploy capital when opening a satellite clinic or secondary branch.
            </p>
          </div>
        </div>
      </div>

      <div className="p-3.5 bg-slate-100 rounded-xl border border-slate-200 text-xs text-[#68777C]">
        <strong className="text-slate-800">Demonstration Notice:</strong> All Practice Line figures and limits shown are sample illustrations and do not constitute an approved credit facility.
      </div>
    </div>
  );
};
