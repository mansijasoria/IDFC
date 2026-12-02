import React, { useState } from 'react';
import {
  FileText,
  ShieldCheck,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  ArrowLeft,
  Loader2,
  Lock,
  AlertCircle,
  HelpCircle,
} from 'lucide-react';
import { CustomerProfile, LoanApplication } from '../types';
import { calculateAmortizingLoan, formatInr } from '../utils/loanCalculations';

interface ReviewViewProps {
  customer: CustomerProfile;
  applicationData: Partial<LoanApplication>;
  onSubmitApplication: (finalRecord: LoanApplication) => void;
  onBack: () => void;
}

export const ReviewView: React.FC<ReviewViewProps> = ({
  customer,
  applicationData,
  onSubmitApplication,
  onBack,
}) => {
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [agreeDeclaration, setAgreeDeclaration] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState(false);
  const [submittedAppId, setSubmittedAppId] = useState<string>('');

  // Expandable sections
  const [expandedSection, setExpandedSection] = useState<string | null>('conditions');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loanAmount = applicationData.requestedAmount || 1800000;
  const tenureMonths = applicationData.tenureMonths || 48;
  const annualRate = tenureMonths <= 24 ? 11.95 : 12.25;

  const loanMath = calculateAmortizingLoan(loanAmount, annualRate, tenureMonths);

  const canSubmit = agreeTerms && agreeDeclaration && !isSubmitting;

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreeTerms || !agreeDeclaration) {
      setErrorMsg('Please review and check the agreement consents before submitting.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg(null);

    setTimeout(() => {
      setIsSubmitting(false);
      const generatedId = `UDAAN-2026-${customer.profession.substring(0, 3).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
      setSubmittedAppId(generatedId);
      setSubmissionSuccess(true);

      const finalRecord: LoanApplication = {
        id: generatedId,
        customerId: customer.id,
        purpose: applicationData.purpose || 'Medical Equipment',
        equipmentCategory: applicationData.equipmentCategory,
        dealerName: applicationData.dealerName,
        quotationAmount: applicationData.quotationAmount || loanAmount,
        requestedAmount: loanAmount,
        tenureMonths,
        annualInterestRate: annualRate,
        monthlyEmi: loanMath.monthlyEmi,
        processingFee: loanMath.totalProcessingFee,
        totalRepayment: loanMath.totalRepayment,
        apr: loanMath.apr,
        stage: 'application_received',
        submittedAt: 'Today, Just Now',
        preferredRepaymentDate: applicationData.preferredRepaymentDate || 5,
        disbursementPreference: applicationData.disbursementPreference || 'vendor_direct',
        documents: applicationData.documents || [],
      };

      setTimeout(() => {
        onSubmitApplication(finalRecord);
      }, 700);
    }, 600);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <span className="text-xs font-bold uppercase tracking-wider text-[#A3172B]">
          Step 6 · Review Terms & Submit
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172B30] tracking-tight">
          Review everything before you proceed.
        </h1>
        <p className="text-xs sm:text-sm text-[#68777C]">
          Examine the complete Key Fact Statement, fee schedule, and covenants before submitting your application.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {errorMsg && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Financing Summary Card (Key Fact Statement Summary) */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="bg-slate-900 text-white px-6 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-amber-300" />
              <span className="text-xs font-bold uppercase tracking-wide">
                Key Fact Statement (KFS) Summary
              </span>
            </div>
            <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded font-mono text-white">
              Transparent Disclosure
            </span>
          </div>

          <div className="p-5 sm:p-6 divide-y divide-slate-100 text-xs">
            <div className="py-2.5 flex justify-between items-center">
              <span className="text-[#68777C] font-medium">Requested Principal:</span>
              <span className="font-extrabold text-[#172B30] text-sm tabular-nums">
                {formatInr(loanMath.principal)}
              </span>
            </div>

            <div className="py-2.5 flex justify-between items-center">
              <span className="text-[#68777C] font-medium">Monthly Installment (EMI):</span>
              <span className="font-extrabold text-[#A3172B] text-sm tabular-nums">
                {formatInr(loanMath.monthlyEmi)} / month
              </span>
            </div>

            <div className="py-2.5 flex justify-between items-center">
              <span className="text-[#68777C] font-medium">Illustrative Interest Rate:</span>
              <span className="font-bold text-slate-800 tabular-nums">
                {loanMath.annualRate}% p.a. (Monthly reducing)
              </span>
            </div>

            <div className="py-2.5 flex justify-between items-center">
              <span className="text-[#68777C] font-medium">Loan Tenure:</span>
              <span className="font-bold text-slate-800 tabular-nums">
                {loanMath.tenureMonths} Months ({loanMath.tenureMonths / 12} Years)
              </span>
            </div>

            <div className="py-2.5 flex justify-between items-center">
              <span className="text-[#68777C] font-medium">Processing Fee (1.0% + 18% GST):</span>
              <span className="font-bold text-slate-800 tabular-nums">
                {formatInr(loanMath.totalProcessingFee)}
              </span>
            </div>

            <div className="py-2.5 flex justify-between items-center bg-[#E6F5F1]/50 -mx-6 px-6">
              <span className="text-[#00897B] font-bold">Annual Percentage Rate (APR):</span>
              <span className="font-extrabold text-[#00897B] text-base tabular-nums">
                {loanMath.apr}%
              </span>
            </div>

            <div className="py-2.5 flex justify-between items-center">
              <span className="text-[#68777C] font-medium">Total Amount Repaid Over Tenure:</span>
              <span className="font-bold text-slate-900 tabular-nums">
                {formatInr(loanMath.totalRepayment)}
              </span>
            </div>
          </div>
        </div>

        {/* Expandable Sections */}
        <div className="space-y-2.5">
          {/* Section 1: Interest & Repayment */}
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <button
              type="button"
              onClick={() => toggleSection('interest')}
              className="w-full p-4 flex items-center justify-between text-left cursor-pointer hover:bg-slate-50 transition-colors"
            >
              <span className="text-xs font-bold text-slate-800">
                Interest & Repayment Terms
              </span>
              {expandedSection === 'interest' ? (
                <ChevronUp className="w-4 h-4 text-slate-500" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-500" />
              )}
            </button>
            {expandedSection === 'interest' && (
              <div className="p-4 bg-[#F7F8FA] border-t border-slate-200 text-xs text-slate-600 space-y-1.5 leading-relaxed">
                <p>Interest is computed on a monthly reducing balance method.</p>
                <p>Monthly EMIs will be automatically debited on your chosen date via National Automated Clearing House (NACH) mandate.</p>
                <p>Part-prepayment and full foreclosure are permissible after 6 completed monthly installments without prepayment penalty.</p>
              </div>
            )}
          </div>

          {/* Section 2: Fees & Charges */}
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <button
              type="button"
              onClick={() => toggleSection('fees')}
              className="w-full p-4 flex items-center justify-between text-left cursor-pointer hover:bg-slate-50 transition-colors"
            >
              <span className="text-xs font-bold text-slate-800">
                Fees & Charges Schedule
              </span>
              {expandedSection === 'fees' ? (
                <ChevronUp className="w-4 h-4 text-slate-500" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-500" />
              )}
            </button>
            {expandedSection === 'fees' && (
              <div className="p-4 bg-[#F7F8FA] border-t border-slate-200 text-xs text-slate-600 space-y-1.5 leading-relaxed">
                <p>Processing Fee: 1.00% of loan amount + 18% applicable GST ({formatInr(loanMath.totalProcessingFee)}), deducted from net disbursement.</p>
                <p>Documentation and Stamp Duty charges: At actuals as per applicable State stamp act.</p>
                <p>Late payment penalty: 2% per month on the overdue installment amount.</p>
              </div>
            )}
          </div>

          {/* Section 3: Important Conditions */}
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <button
              type="button"
              onClick={() => toggleSection('conditions')}
              className="w-full p-4 flex items-center justify-between text-left cursor-pointer hover:bg-slate-50 transition-colors"
            >
              <span className="text-xs font-bold text-slate-800">
                Important Conditions
              </span>
              {expandedSection === 'conditions' ? (
                <ChevronUp className="w-4 h-4 text-slate-500" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-500" />
              )}
            </button>
            {expandedSection === 'conditions' && (
              <div className="p-4 bg-[#F7F8FA] border-t border-slate-200 text-xs text-slate-600 space-y-1.5 leading-relaxed">
                <p>Final loan sanction remains subject to automated credit underwriting, policy checks, and clear bureau verification.</p>
                <p>For medical equipment financing, equipment hypothecation remains in favor of the bank until full repayment.</p>
                <p>Submission of this form logs a simulated application record for demonstration purposes.</p>
              </div>
            )}
          </div>

          {/* Section 4: Customer Rights & Support */}
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <button
              type="button"
              onClick={() => toggleSection('support')}
              className="w-full p-4 flex items-center justify-between text-left cursor-pointer hover:bg-slate-50 transition-colors"
            >
              <span className="text-xs font-bold text-slate-800">
                Customer Rights & Fair Practices
              </span>
              {expandedSection === 'support' ? (
                <ChevronUp className="w-4 h-4 text-slate-500" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-500" />
              )}
            </button>
            {expandedSection === 'support' && (
              <div className="p-4 bg-[#F7F8FA] border-t border-slate-200 text-xs text-slate-600 space-y-1.5 leading-relaxed">
                <p>Transparent Key Fact Statement provided prior to loan agreement signing.</p>
                <p>Cooling-off look-up period of 3 business days to cancel without penalty.</p>
                <p>Dedicated grievance redressal and customer support available through the Help Center.</p>
              </div>
            )}
          </div>
        </div>

        {/* Required Confirmation Checkboxes */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs space-y-3">
          <span className="text-xs font-bold text-slate-800 block">
            Declarations:
          </span>

          <label className="flex items-start gap-2.5 text-xs text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={agreeTerms}
              onChange={(e) => setAgreeTerms(e.target.checked)}
              className="w-4 h-4 text-[#A3172B] rounded border-slate-300 mt-0.5 focus:ring-[#A3172B]"
            />
            <span>
              I have reviewed and agree to the Key Fact Statement, estimated monthly EMI of <strong className="text-slate-900">{formatInr(loanMath.monthlyEmi)}</strong>, and loan conditions.
            </span>
          </label>

          <label className="flex items-start gap-2.5 text-xs text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={agreeDeclaration}
              onChange={(e) => setAgreeDeclaration(e.target.checked)}
              className="w-4 h-4 text-[#A3172B] rounded border-slate-300 mt-0.5 focus:ring-[#A3172B]"
            />
            <span>
              I confirm that all professional registration and practice information provided is true and accurate.
            </span>
          </label>
        </div>

        {/* Submit Application Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={!canSubmit}
            className={`w-full py-3.5 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer ${
              canSubmit
                ? 'bg-[#A3172B] hover:bg-[#850E20] text-white active:scale-[0.99]'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-white" />
                <span>Logging application...</span>
              </>
            ) : submissionSuccess ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                <span>Application Submitted! Opening Tracker...</span>
              </>
            ) : (
              <>
                <span>Submit Application</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>

        <p className="text-[11px] text-[#68777C] text-center">
          Demonstration application: This creates a simulated application record and does not transmit data to official banking servers.
        </p>
      </form>

      {/* Back button */}
      <button
        onClick={onBack}
        disabled={isSubmitting}
        className="text-xs font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Application Details</span>
      </button>
    </div>
  );
};
