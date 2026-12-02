import React, { useState } from 'react';
import {
  Building2,
  FileSpreadsheet,
  Gauge,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Loader2,
  ShieldCheck,
  Lock,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

interface ConsentViewProps {
  onContinue: () => void;
  onBack: () => void;
}

export const ConsentView: React.FC<ConsentViewProps> = ({
  onContinue,
  onBack,
}) => {
  const [bankingConsent, setBankingConsent] = useState(true);
  const [businessConsent, setBusinessConsent] = useState(true);
  const [creditConsent, setCreditConsent] = useState(true);

  const [expandedCard, setExpandedCard] = useState<string | null>('banking');
  const [isProcessing, setIsProcessing] = useState(false);

  const canProceed = bankingConsent && creditConsent;

  const handleProceed = () => {
    if (!canProceed) return;
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      onContinue();
    }, 450);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <span className="text-xs font-bold uppercase tracking-wider text-[#A3172B]">
          Step 3 · Information Consent
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172B30] tracking-tight">
          Your information stays in your control.
        </h1>
        <p className="text-xs sm:text-sm text-[#68777C]">
          Financial information helps us understand your repayment capacity and identify suitable options.
        </p>
      </div>

      {/* Three Permission Cards */}
      <div className="space-y-3.5">
        {/* Card 1: Banking Information */}
        <div
          className={`bg-white rounded-2xl border transition-all ${
            bankingConsent
              ? 'border-[#00897B]/40 ring-1 ring-[#00897B]/20 shadow-2xs'
              : 'border-slate-200 opacity-80'
          }`}
        >
          <div className="p-4 sm:p-5 flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#E6F5F1] text-[#00897B] flex items-center justify-center shrink-0 mt-0.5">
              <Building2 className="w-5 h-5" />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h2 className="text-sm sm:text-base font-bold text-[#172B30]">
                  Banking Information
                </h2>
                <input
                  type="checkbox"
                  checked={bankingConsent}
                  onChange={(e) => setBankingConsent(e.target.checked)}
                  className="w-4 h-4 text-[#A3172B] rounded border-slate-300 focus:ring-[#A3172B] cursor-pointer"
                />
              </div>
              <p className="text-xs text-[#68777C] mt-0.5">
                Understand income and cash flow.
              </p>

              {/* Explanatory Details */}
              <div className="mt-3 text-xs space-y-2 bg-[#F7F8FA] p-3 rounded-xl border border-slate-200/80">
                <div>
                  <strong className="text-slate-800">Why this information is useful:</strong> Operating account inflows reveal stable monthly patient or client collections without requiring physical paper statements.
                </div>
                <div>
                  <strong className="text-slate-800">What information would be considered:</strong> 12 months of monthly average credit balances, transaction frequency, and operating receipt consistency.
                </div>
                <div>
                  <strong className="text-slate-800">How permission would work in a real application:</strong> Handled securely via an RBI-licensed Account Aggregator with encrypted one-time consent. Netbanking passwords are never shared.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Card 2: Business Information */}
        <div
          className={`bg-white rounded-2xl border transition-all ${
            businessConsent
              ? 'border-[#00897B]/40 ring-1 ring-[#00897B]/20 shadow-2xs'
              : 'border-slate-200 opacity-80'
          }`}
        >
          <div className="p-4 sm:p-5 flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#E6F5F1] text-[#00897B] flex items-center justify-center shrink-0 mt-0.5">
              <FileSpreadsheet className="w-5 h-5" />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h2 className="text-sm sm:text-base font-bold text-[#172B30]">
                  Business Information
                </h2>
                <input
                  type="checkbox"
                  checked={businessConsent}
                  onChange={(e) => setBusinessConsent(e.target.checked)}
                  className="w-4 h-4 text-[#A3172B] rounded border-slate-300 focus:ring-[#A3172B] cursor-pointer"
                />
              </div>
              <p className="text-xs text-[#68777C] mt-0.5">
                Review practice-related income where applicable.
              </p>

              <div className="mt-3 text-xs space-y-2 bg-[#F7F8FA] p-3 rounded-xl border border-slate-200/80">
                <div>
                  <strong className="text-slate-800">Why this information is useful:</strong> Helps substantiate business turnover for clinics and firms registered under GST or professional tax.
                </div>
                <div>
                  <strong className="text-slate-800">What information would be considered:</strong> GST return filings (GSTR-1 and GSTR-3B) and clinic registration certificates.
                </div>
                <div>
                  <strong className="text-slate-800">How permission would work in a real application:</strong> Read-only fetch via official GSTN API gateway with customer OTP authorization.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Card 3: Credit Information */}
        <div
          className={`bg-white rounded-2xl border transition-all ${
            creditConsent
              ? 'border-[#00897B]/40 ring-1 ring-[#00897B]/20 shadow-2xs'
              : 'border-slate-200 opacity-80'
          }`}
        >
          <div className="p-4 sm:p-5 flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#E6F5F1] text-[#00897B] flex items-center justify-center shrink-0 mt-0.5">
              <Gauge className="w-5 h-5" />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h2 className="text-sm sm:text-base font-bold text-[#172B30]">
                  Credit Information
                </h2>
                <input
                  type="checkbox"
                  checked={creditConsent}
                  onChange={(e) => setCreditConsent(e.target.checked)}
                  className="w-4 h-4 text-[#A3172B] rounded border-slate-300 focus:ring-[#A3172B] cursor-pointer"
                />
              </div>
              <p className="text-xs text-[#68777C] mt-0.5">
                Consider existing repayment commitments.
              </p>

              <div className="mt-3 text-xs space-y-2 bg-[#F7F8FA] p-3 rounded-xl border border-slate-200/80">
                <div>
                  <strong className="text-slate-800">Why this information is useful:</strong> Ensures the proposed loan EMI leaves healthy surplus cash for clinic operational needs.
                </div>
                <div>
                  <strong className="text-slate-800">What information would be considered:</strong> Existing active loan facilities and repayment track record.
                </div>
                <div>
                  <strong className="text-slate-800">How permission would work in a real application:</strong> Soft credit assessment that will not negatively impact your consumer credit bureau score.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Action button */}
      <div className="pt-2">
        <button
          onClick={handleProceed}
          disabled={!canProceed || isProcessing}
          className={`w-full py-3 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer ${
            canProceed && !isProcessing
              ? 'bg-[#A3172B] hover:bg-[#850E20] text-white active:scale-[0.99]'
              : 'bg-slate-200 text-slate-400 cursor-not-allowed'
          }`}
        >
          {isProcessing ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-white" />
              <span>Simulating financial assessment...</span>
            </>
          ) : (
            <>
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>

        <p className="text-[11px] text-[#68777C] text-center mt-2">
          Demonstration mode: No actual credit report or bank statement is accessed.
        </p>
      </div>

      {/* Back button */}
      <button
        onClick={onBack}
        className="text-xs font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-1.5 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Questionnaire</span>
      </button>
    </div>
  );
};
