import React from 'react';
import {
  FileText,
  Calculator,
  Layers,
  Clock,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Stethoscope,
  Building2,
  Briefcase,
  TrendingUp,
  ChevronRight,
  CheckCircle2,
  Activity,
  AlertCircle,
} from 'lucide-react';
import { CustomerProfile, LoanApplication, FinancingPurpose, AppRoute } from '../types';
import { RECENT_ACTIVITIES } from '../data/sampleCustomers';
import { formatInr } from '../utils/loanCalculations';

interface DashboardViewProps {
  customer: CustomerProfile;
  application?: LoanApplication;
  onNavigate: (route: AppRoute) => void;
  onSelectFinancingPurpose: (purpose: FinancingPurpose) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  customer,
  application,
  onNavigate,
  onSelectFinancingPurpose,
}) => {
  const activities = RECENT_ACTIVITIES[customer.id] || [];

  const handlePurposeClick = (purpose: FinancingPurpose) => {
    onSelectFinancingPurpose(purpose);
    onNavigate('verify');
  };

  const stageLabels: Record<string, { label: string; color: string }> = {
    application_received: { label: 'Application Received', color: 'bg-blue-50 text-blue-800 border-blue-200' },
    documents_reviewed: { label: 'Documents Reviewed', color: 'bg-[#E6F5F1] text-[#00897B] border-[#00897B]/30' },
    credit_assessment: { label: 'Credit Assessment In Progress', color: 'bg-amber-50 text-amber-800 border-amber-200' },
    final_decision: { label: 'Final Sanction Approved', color: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
    agreement: { label: 'Mandate & Agreement', color: 'bg-purple-50 text-purple-800 border-purple-200' },
    disbursement: { label: 'Disbursement Scheduled', color: 'bg-[#E6F5F1] text-[#00897B] border-[#00897B]/40' },
  };

  const currentStageInfo = application
    ? stageLabels[application.stage] || { label: 'Under Review', color: 'bg-slate-100 text-slate-800' }
    : null;

  return (
    <div className="space-y-6">
      {/* 1. Personalized Greeting */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172B30] tracking-tight">
            Good morning, {customer.name.split(' ')[0]} {customer.name.split(' ')[1] || ''}.
          </h1>
          <p className="text-xs sm:text-sm text-[#68777C] mt-0.5">
            Here&apos;s what&apos;s happening with your finances.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-[#00897B] bg-[#E6F5F1] px-2.5 py-1 rounded-lg flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5" />
            Verified Professional Profile
          </span>
        </div>
      </div>

      {/* 2. Main Section: Your Financing */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-2xs space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#A3172B]">
              Your Financing
            </span>
          </div>
          <span className="text-[11px] text-[#68777C]">
            Active Facility Overview
          </span>
        </div>

        {application ? (
          /* Card for customer with an existing active application */
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div>
                <span className="text-[11px] font-medium text-[#68777C] uppercase tracking-wide">
                  Application Reference
                </span>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-lg font-extrabold font-mono text-[#172B30]">
                    {application.id}
                  </span>
                  <span className="text-[10px] font-bold bg-slate-100 px-2 py-0.5 rounded text-slate-700">
                    {application.purpose}
                  </span>
                </div>
                {application.equipmentCategory && (
                  <p className="text-xs text-slate-600 mt-1">
                    Asset: <strong className="text-slate-800">{application.equipmentCategory}</strong>
                  </p>
                )}
              </div>

              <div className="text-left sm:text-right">
                <span className="text-[11px] font-medium text-[#68777C] uppercase tracking-wide block">
                  Requested Amount
                </span>
                <span className="text-2xl sm:text-3xl font-extrabold text-[#A3172B] tabular-nums block">
                  {formatInr(application.requestedAmount)}
                </span>
                <span className="text-xs text-[#68777C]">
                  {application.tenureMonths} Months @ {application.annualInterestRate}% p.a.
                </span>
              </div>
            </div>

            {/* Status and Next Action Pill */}
            <div className="p-3.5 bg-[#F7F8FA] rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-700">Current Status:</span>
                  <span className={`text-[11px] font-bold px-2 py-0.5 rounded border ${currentStageInfo?.color}`}>
                    {currentStageInfo?.label}
                  </span>
                </div>
                <p className="text-xs text-[#68777C]">
                  Next action: Credit underwriting desk review underway. No pending action from your side.
                </p>
              </div>

              <button
                onClick={() => onNavigate('track')}
                className="px-4 py-2 bg-[#A3172B] hover:bg-[#850E20] text-white text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs shrink-0"
              >
                <span>Track Progress</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ) : (
          /* Card for customer without an application */
          <div className="py-4 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-red-50 text-[#A3172B] flex items-center justify-center mx-auto">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#172B30]">
                Planning your next big move?
              </h3>
              <p className="text-xs text-[#68777C] max-w-md mx-auto mt-1">
                Explore financing options tailored specifically for your medical or professional practice.
              </p>
            </div>
            <button
              onClick={() => onNavigate('eligibility')}
              className="px-5 py-2.5 bg-[#A3172B] hover:bg-[#850E20] text-white text-xs font-bold rounded-lg transition-colors inline-flex items-center gap-2 cursor-pointer shadow-2xs"
            >
              <span>Check My Eligibility</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* 3. Four Quick Action Cards */}
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-[#68777C] block mb-3">
          Quick Actions
        </span>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <button
            onClick={() => onNavigate('verify')}
            className="p-4 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl text-left transition-all cursor-pointer group shadow-2xs"
          >
            <div className="w-9 h-9 rounded-lg bg-red-50 text-[#A3172B] flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform">
              <FileText className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold text-[#172B30] block">Apply for Loan</span>
            <span className="text-[11px] text-[#68777C] mt-0.5 block">Start new request</span>
          </button>

          <button
            onClick={() => onNavigate('customize')}
            className="p-4 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl text-left transition-all cursor-pointer group shadow-2xs"
          >
            <div className="w-9 h-9 rounded-lg bg-[#E6F5F1] text-[#00897B] flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform">
              <Calculator className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold text-[#172B30] block">EMI Calculator</span>
            <span className="text-[11px] text-[#68777C] mt-0.5 block">Simulate tenures</span>
          </button>

          <button
            onClick={() => onNavigate('track')}
            className="p-4 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl text-left transition-all cursor-pointer group shadow-2xs"
          >
            <div className="w-9 h-9 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform">
              <Clock className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold text-[#172B30] block">Track Application</span>
            <span className="text-[11px] text-[#68777C] mt-0.5 block">Milestone updates</span>
          </button>

          <button
            onClick={() => onNavigate('practice-line')}
            className="p-4 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl text-left transition-all cursor-pointer group shadow-2xs"
          >
            <div className="w-9 h-9 rounded-lg bg-purple-50 text-purple-700 flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform">
              <Layers className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold text-[#172B30] block">Practice Line</span>
            <span className="text-[11px] text-[#68777C] mt-0.5 block">Revolving credit</span>
          </button>
        </div>
      </div>

      {/* 4. "What would you like to finance?" Purpose Cards */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-2xs space-y-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#A3172B] block">
            Product Catalog
          </span>
          <h2 className="text-base sm:text-lg font-bold text-[#172B30]">
            What would you like to finance?
          </h2>
          <p className="text-xs text-[#68777C]">
            Select a purpose to begin a customized loan application tailored to your practice.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <button
            onClick={() => handlePurposeClick('Medical Equipment')}
            className="p-4 rounded-xl border border-slate-200 hover:border-[#A3172B]/40 hover:bg-red-50/20 text-left transition-all cursor-pointer group"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="w-8 h-8 rounded-lg bg-[#E6F5F1] text-[#00897B] flex items-center justify-center">
                <Stethoscope className="w-4 h-4" />
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#A3172B] group-hover:translate-x-0.5 transition-all" />
            </div>
            <span className="text-xs font-bold text-slate-900 block">Medical Equipment</span>
            <p className="text-[11px] text-[#68777C] mt-0.5">
              Ultrasound, dental chairs, radiology scanners, and specialized clinic gear.
            </p>
          </button>

          <button
            onClick={() => handlePurposeClick('Clinic Expansion')}
            className="p-4 rounded-xl border border-slate-200 hover:border-[#A3172B]/40 hover:bg-red-50/20 text-left transition-all cursor-pointer group"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center">
                <Building2 className="w-4 h-4" />
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#A3172B] group-hover:translate-x-0.5 transition-all" />
            </div>
            <span className="text-xs font-bold text-slate-900 block">Clinic Expansion</span>
            <p className="text-[11px] text-[#68777C] mt-0.5">
              Interior fitouts, patient reception, extra examination rooms, and premise lease.
            </p>
          </button>

          <button
            onClick={() => handlePurposeClick('Office Setup')}
            className="p-4 rounded-xl border border-slate-200 hover:border-[#A3172B]/40 hover:bg-red-50/20 text-left transition-all cursor-pointer group"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center">
                <Briefcase className="w-4 h-4" />
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#A3172B] group-hover:translate-x-0.5 transition-all" />
            </div>
            <span className="text-xs font-bold text-slate-900 block">Office Setup</span>
            <p className="text-[11px] text-[#68777C] mt-0.5">
              High-performance IT servers, practice workstations, and accounting suites.
            </p>
          </button>

          <button
            onClick={() => handlePurposeClick('Working Capital')}
            className="p-4 rounded-xl border border-slate-200 hover:border-[#A3172B]/40 hover:bg-red-50/20 text-left transition-all cursor-pointer group"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <TrendingUp className="w-4 h-4" />
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#A3172B] group-hover:translate-x-0.5 transition-all" />
            </div>
            <span className="text-xs font-bold text-slate-900 block">Working Capital</span>
            <p className="text-[11px] text-[#68777C] mt-0.5">
              Consumables inventory, vendor settlements, and seasonal cash flow smoothing.
            </p>
          </button>

          <button
            onClick={() => handlePurposeClick('Other Professional Needs')}
            className="p-4 rounded-xl border border-slate-200 hover:border-[#A3172B]/40 hover:bg-red-50/20 text-left transition-all cursor-pointer group sm:col-span-2 lg:col-span-2"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-700 flex items-center justify-center">
                <Sparkles className="w-4 h-4" />
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#A3172B] group-hover:translate-x-0.5 transition-all" />
            </div>
            <span className="text-xs font-bold text-slate-900 block">Other Professional Needs</span>
            <p className="text-[11px] text-[#68777C] mt-0.5">
              Conference travel, professional certifications, software licenses, or customized capex.
            </p>
          </button>
        </div>
      </div>

      {/* 5. Recent Activity Section */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-2xs space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-slate-100">
          <span className="text-xs font-bold text-slate-800 uppercase tracking-wide">
            Recent Practice Activity
          </span>
          <span className="text-[11px] text-[#68777C]">
            Account Event Log
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {activities.map((act) => (
            <div key={act.id} className="py-2.5 flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-[#E6F5F1] text-[#00897B] flex items-center justify-center shrink-0 mt-0.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-800">{act.title}</span>
                  <span className="text-[10px] text-slate-400 whitespace-nowrap">{act.date}</span>
                </div>
                <p className="text-xs text-[#68777C] mt-0.5">{act.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
