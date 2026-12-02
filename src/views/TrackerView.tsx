import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  CircleDot,
  FastForward,
  RotateCcw,
  ShieldCheck,
  FileText,
  Building,
  ArrowRight,
  Layers,
  Sparkles,
} from 'lucide-react';
import { LoanApplication, CustomerProfile, ApplicationStage, AppRoute } from '../types';
import { formatInr } from '../utils/loanCalculations';

interface TrackerViewProps {
  application: LoanApplication;
  customer: CustomerProfile;
  onUpdateStage: (stage: ApplicationStage) => void;
  onNavigate: (route: AppRoute) => void;
}

const STAGES: { id: ApplicationStage; title: string; description: string; nextAction: string }[] = [
  {
    id: 'application_received',
    title: '1. Application Received',
    description: 'Your loan application and initial practice details have been successfully registered.',
    nextAction: 'Our operations team is queuing your documents for initial compliance review.',
  },
  {
    id: 'documents_reviewed',
    title: '2. Documents Reviewed',
    description: 'Professional licensure credentials, address proof, and equipment quotations verified.',
    nextAction: 'Proceeding to automated bank statement and financial assessment.',
  },
  {
    id: 'credit_assessment',
    title: '3. Credit Assessment',
    description: 'Underwriting desk is evaluating practice cash flows and eligibility criteria.',
    nextAction: 'Final credit committee review underway. Expected completion within 24 hours.',
  },
  {
    id: 'final_decision',
    title: '4. Final Decision',
    description: 'Formal credit sanction letter issued with approved loan limit and interest rate.',
    nextAction: 'Review and electronically accept the sanction letter and e-mandate terms.',
  },
  {
    id: 'agreement',
    title: '5. Agreement & Mandate',
    description: 'Electronic loan agreement executed and automated NACH repayment mandate registered.',
    nextAction: 'Final disbursement dispatch in queue with bank treasury.',
  },
  {
    id: 'disbursement',
    title: '6. Disbursement',
    description: 'Funds released directly to your practice operating account or equipment vendor.',
    nextAction: 'Loan active. Monthly repayment schedule and statement available in your dashboard.',
  },
];

export const TrackerView: React.FC<TrackerViewProps> = ({
  application,
  customer,
  onUpdateStage,
  onNavigate,
}) => {
  const currentStageIndex = STAGES.findIndex((s) => s.id === application.stage);
  const activeIndex = currentStageIndex >= 0 ? currentStageIndex : 2; // default to stage 3 if not found

  const handleAdvance = () => {
    if (activeIndex < STAGES.length - 1) {
      onUpdateStage(STAGES[activeIndex + 1].id);
    }
  };

  const handleDisburse = () => {
    onUpdateStage('disbursement');
  };

  const handleReset = () => {
    onUpdateStage('application_received');
  };

  const currentStageObj = STAGES[activeIndex] || STAGES[0];

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <span className="text-xs font-bold uppercase tracking-wider text-[#A3172B]">
          Application Tracker
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172B30] tracking-tight">
          Your application status
        </h1>
        <p className="text-xs sm:text-sm text-[#68777C]">
          Track each stage of your professional loan from submission to fund disbursement.
        </p>
      </div>

      {/* Main Status Summary Card */}
      <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <span className="text-[11px] font-medium text-[#68777C] uppercase tracking-wide block">
              Application Reference
            </span>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-lg sm:text-xl font-extrabold font-mono text-[#A3172B]">
                {application.id}
              </span>
              <span className="text-[10px] font-bold bg-slate-100 px-2 py-0.5 rounded text-slate-700">
                {application.purpose}
              </span>
            </div>
            <p className="text-xs text-slate-600 mt-1">
              Applicant: <strong className="text-slate-800">{customer.name}</strong> ({customer.profession})
            </p>
          </div>

          <div className="text-left sm:text-right">
            <span className="text-[11px] font-medium text-[#68777C] uppercase tracking-wide block">
              Requested Amount
            </span>
            <span className="text-2xl font-extrabold text-[#172B30] tabular-nums mt-0.5 block">
              {formatInr(application.requestedAmount)}
            </span>
            <span className="text-xs text-[#68777C]">
              Submitted: {application.submittedAt}
            </span>
          </div>
        </div>

        {/* Current Active Next Action Callout */}
        <div className="p-4 bg-[#F7F8FA] rounded-2xl border border-slate-200 space-y-1">
          <div className="flex items-center gap-2 text-xs font-bold text-[#172B30]">
            <Clock className="w-4 h-4 text-[#A3172B]" />
            <span>Next Required Action:</span>
          </div>
          <p className="text-xs text-[#68777C] leading-relaxed">
            {currentStageObj.nextAction}
          </p>
        </div>
      </div>

      {/* Vertical Tracking Timeline */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-2xs space-y-5">
        <div className="flex items-center justify-between pb-2 border-b border-slate-100">
          <span className="text-xs font-bold text-slate-800 uppercase tracking-wide">
            Application Progress Timeline
          </span>
          <span className="text-[11px] text-[#00897B] font-semibold">
            Stage {activeIndex + 1} of {STAGES.length}
          </span>
        </div>

        <div className="relative pl-7 space-y-6 before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
          {STAGES.map((stage, idx) => {
            const isCompleted = idx < activeIndex;
            const isCurrent = idx === activeIndex;
            const isPending = idx > activeIndex;

            return (
              <div key={stage.id} className="relative">
                {/* Node icon on line */}
                <div
                  className={`absolute -left-7 top-0.5 w-6 h-6 rounded-full flex items-center justify-center -translate-x-1/2 transition-all ${
                    isCompleted
                      ? 'bg-[#00897B] text-white ring-3 ring-white shadow-xs'
                      : isCurrent
                      ? 'bg-[#A3172B] text-white ring-4 ring-[#A3172B]/20 animate-pulse'
                      : 'bg-white border-2 border-slate-300 text-slate-400'
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="w-4 h-4 stroke-[2.5]" />
                  ) : isCurrent ? (
                    <CircleDot className="w-3.5 h-3.5" />
                  ) : (
                    <span className="text-[10px] font-bold">{idx + 1}</span>
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      className={`text-xs sm:text-sm font-bold ${
                        isCompleted
                          ? 'text-[#00897B]'
                          : isCurrent
                          ? 'text-[#A3172B]'
                          : 'text-slate-500'
                      }`}
                    >
                      {stage.title}
                    </h3>
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded ${
                        isCompleted
                          ? 'bg-[#E6F5F1] text-[#00897B]'
                          : isCurrent
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {isCompleted ? 'Complete' : isCurrent ? 'In Progress' : 'Pending'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                    {stage.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Sample Status Simulator Control */}
        <div className="pt-4 border-t border-slate-100 bg-[#F7F8FA] -mx-6 -mb-6 p-4 rounded-b-3xl space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#A3172B]" />
              Sample Status Controls (Simulate Future Stages)
            </span>
            <span className="text-[10px] text-[#68777C]">
              Demo Tool
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleAdvance}
              disabled={activeIndex >= STAGES.length - 1}
              className="px-3 py-1.5 bg-white hover:bg-slate-50 disabled:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg border border-slate-300 shadow-2xs transition-all flex items-center gap-1.5 cursor-pointer disabled:cursor-not-allowed"
            >
              <FastForward className="w-3.5 h-3.5 text-[#A3172B]" />
              <span>Simulate Next Stage</span>
            </button>

            <button
              onClick={handleDisburse}
              className="px-3 py-1.5 bg-[#E6F5F1] hover:bg-[#d0ebe4] text-[#00897B] text-xs font-semibold rounded-lg border border-[#00897B]/30 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Simulate Disbursement</span>
            </button>

            <button
              onClick={handleReset}
              className="px-3 py-1.5 bg-white hover:bg-slate-50 text-slate-600 text-xs font-semibold rounded-lg border border-slate-300 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
              <span>Reset to Start</span>
            </button>
          </div>
        </div>
      </div>

      {/* Return to Dashboard */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => onNavigate('dashboard')}
          className="text-xs font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowRight className="w-4 h-4 rotate-180" />
          <span>Return to Dashboard</span>
        </button>

        <button
          onClick={() => onNavigate('practice-line')}
          className="text-xs font-bold text-[#A3172B] hover:text-[#850E20] flex items-center gap-1 cursor-pointer"
        >
          <span>Explore Practice Line</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
