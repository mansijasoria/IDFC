import React, { useState } from 'react';
import {
  FileText,
  Upload,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Building,
  Calendar,
  AlertCircle,
  FileCheck,
  Stethoscope,
  Briefcase,
} from 'lucide-react';
import { CustomerProfile, FinancingPurpose, LoanApplication } from '../types';
import { formatInr } from '../utils/loanCalculations';

interface ApplyViewProps {
  customer: CustomerProfile;
  purpose: FinancingPurpose;
  loanAmount: number;
  tenureMonths: number;
  onSaveAndProceed: (applicationData: Partial<LoanApplication>) => void;
  onBack: () => void;
}

export const ApplyView: React.FC<ApplyViewProps> = ({
  customer,
  purpose,
  loanAmount,
  tenureMonths,
  onSaveAndProceed,
  onBack,
}) => {
  const [formPurpose, setFormPurpose] = useState<FinancingPurpose>(purpose);
  const [practiceType, setPracticeType] = useState(customer.practiceType);
  const [practiceAddress, setPracticeAddress] = useState(`Suite 402, Medical Enclave, ${customer.city}`);
  const [clinicGstNumber, setClinicGstNumber] = useState('27AADCP8491M1Z5');
  const [repaymentDate, setRepaymentDate] = useState<number>(5);
  const [contactMobile, setContactMobile] = useState(customer.mobile);
  const [contactEmail, setContactEmail] = useState(customer.email);

  // Optional equipment fields
  const [equipmentCategory, setEquipmentCategory] = useState(
    purpose === 'Medical Equipment' ? 'Portable Diagnostic Ultrasound Unit' : ''
  );
  const [dealerName, setDealerName] = useState(
    purpose === 'Medical Equipment' ? 'Apex MedTech Solutions Pvt Ltd' : ''
  );
  const [quotationAmount, setQuotationAmount] = useState<number>(loanAmount);

  // Document upload checklist state (fictional simulated uploads)
  const [documents, setDocuments] = useState([
    { id: 'd1', title: 'Professional Council Licensure / COP', uploaded: true, fileName: `${customer.name.replace(/\s+/g, '_')}_Licence.pdf` },
    { id: 'd2', title: 'Clinic Address / Lease / Practice Proof', uploaded: true, fileName: 'Clinic_Establishment_Proof.pdf' },
    { id: 'd3', title: 'Equipment Pro-forma Invoice (if applicable)', uploaded: purpose === 'Medical Equipment', fileName: 'Dealer_Quotation.pdf' },
  ]);

  const [validationError, setValidationError] = useState<string | null>(null);

  const handleSimulatedUpload = (id: string) => {
    setDocuments((prev) =>
      prev.map((doc) =>
        doc.id === id ? { ...doc, uploaded: true, fileName: `Doc_${doc.id}_Simulated.pdf` } : doc
      )
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    if (!practiceAddress.trim()) {
      setValidationError('Please enter your practice address.');
      return;
    }

    onSaveAndProceed({
      purpose: formPurpose,
      equipmentCategory,
      dealerName,
      quotationAmount,
      requestedAmount: loanAmount,
      tenureMonths,
      preferredRepaymentDate: repaymentDate,
      disbursementPreference: purpose === 'Medical Equipment' ? 'vendor_direct' : 'bank_account',
      documents,
    });
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <span className="text-xs font-bold uppercase tracking-wider text-[#A3172B]">
          Step 5 · Application Details
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172B30] tracking-tight">
          A few more details and you&apos;re done.
        </h1>
        <p className="text-xs sm:text-sm text-[#68777C]">
          Provide practice location details, preferred repayment date, and sample document attachments.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {validationError && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
            <span>{validationError}</span>
          </div>
        )}

        {/* Section 1: Practice and Location Details */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-2xs space-y-4">
          <h2 className="text-xs font-bold text-slate-800 uppercase tracking-wide border-b border-slate-100 pb-2">
            Practice & Business Information
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Financing Purpose
              </label>
              <input
                type="text"
                readOnly
                value={formPurpose}
                className="w-full px-3 py-2 text-xs bg-slate-100 border border-slate-200 rounded-xl text-slate-700 font-medium"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Practice Structure
              </label>
              <select
                value={practiceType}
                onChange={(e) => setPracticeType(e.target.value as any)}
                className="w-full px-3 py-2 text-xs bg-[#F7F8FA] border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#A3172B]"
              >
                <option value="Independent Clinic / Firm">Independent Clinic / Firm</option>
                <option value="Partnership Practice">Partnership Practice</option>
                <option value="Consulting Practice">Consulting Practice</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Practice Clinic / Office Address
              </label>
              <input
                type="text"
                value={practiceAddress}
                onChange={(e) => setPracticeAddress(e.target.value)}
                required
                className="w-full px-3 py-2 text-xs bg-[#F7F8FA] border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#A3172B]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                GSTIN / Practice Tax ID (Optional)
              </label>
              <input
                type="text"
                value={clinicGstNumber}
                onChange={(e) => setClinicGstNumber(e.target.value)}
                className="w-full px-3 py-2 text-xs font-mono uppercase bg-[#F7F8FA] border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#A3172B]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Preferred Monthly EMI Debit Date
              </label>
              <select
                value={repaymentDate}
                onChange={(e) => setRepaymentDate(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs bg-[#F7F8FA] border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#A3172B]"
              >
                <option value={5}>5th of every month</option>
                <option value={10}>10th of every month</option>
                <option value={15}>15th of every month</option>
              </select>
            </div>
          </div>
        </div>

        {/* Section 2: Equipment Information (If Applicable) */}
        {formPurpose === 'Medical Equipment' && (
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-2xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <h2 className="text-xs font-bold text-slate-800 uppercase tracking-wide">
                Equipment Details
              </h2>
              <span className="text-[10px] text-[#00897B] font-bold bg-[#E6F5F1] px-2 py-0.5 rounded">
                Direct Vendor Link Available
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Equipment Category & Model
                </label>
                <input
                  type="text"
                  value={equipmentCategory}
                  onChange={(e) => setEquipmentCategory(e.target.value)}
                  placeholder="e.g. Color Doppler Ultrasound"
                  className="w-full px-3 py-2 text-xs bg-[#F7F8FA] border border-slate-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Equipment Dealer / Manufacturer
                </label>
                <input
                  type="text"
                  value={dealerName}
                  onChange={(e) => setDealerName(e.target.value)}
                  placeholder="e.g. Apex MedTech Solutions"
                  className="w-full px-3 py-2 text-xs bg-[#F7F8FA] border border-slate-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Pro-forma Quotation Value
                </label>
                <input
                  type="number"
                  value={quotationAmount}
                  onChange={(e) => setQuotationAmount(Number(e.target.value))}
                  className="w-full px-3 py-2 text-xs font-mono font-bold bg-[#F7F8FA] border border-slate-300 rounded-xl"
                />
                <span className="text-[10px] text-[#68777C] mt-0.5 block font-mono">
                  {formatInr(quotationAmount)}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Section 3: Document Checklist (Simulated Uploads) */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-2xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <h2 className="text-xs font-bold text-slate-800 uppercase tracking-wide">
              Document Checklist
            </h2>
            <span className="text-[10px] text-[#68777C]">
              Demo attachments
            </span>
          </div>

          <div className="space-y-2.5">
            {documents.map((doc) => (
              <div
                key={doc.id}
                className="p-3 bg-[#F7F8FA] rounded-xl border border-slate-200 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                      doc.uploaded
                        ? 'bg-[#E6F5F1] text-[#00897B]'
                        : 'bg-slate-200 text-slate-500'
                    }`}
                  >
                    {doc.uploaded ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      <Upload className="w-4 h-4" />
                    )}
                  </div>
                  <div className="truncate">
                    <span className="text-xs font-bold text-slate-800 block truncate">
                      {doc.title}
                    </span>
                    <span className="text-[10px] text-[#68777C] block truncate">
                      {doc.uploaded ? doc.fileName : 'Pending attachment'}
                    </span>
                  </div>
                </div>

                {doc.uploaded ? (
                  <span className="text-[10px] font-bold text-[#00897B] bg-[#E6F5F1] px-2 py-0.5 rounded shrink-0">
                    Attached
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleSimulatedUpload(doc.id)}
                    className="text-xs font-bold text-[#A3172B] hover:underline cursor-pointer shrink-0"
                  >
                    Attach Sample
                  </button>
                )}
              </div>
            ))}
          </div>

          <p className="text-[11px] text-[#68777C]">
            Note: All documents in this demonstration are simulated placeholders. Do not upload actual sensitive or government identification files.
          </p>
        </div>

        {/* Action Button */}
        <div className="pt-2">
          <button
            type="submit"
            className="w-full py-3.5 bg-[#A3172B] hover:bg-[#850E20] text-white text-xs sm:text-sm font-bold rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs active:scale-[0.99]"
          >
            <span>Save & Review Financing Terms</span>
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
        <span>Back to Loan Customization</span>
      </button>
    </div>
  );
};
