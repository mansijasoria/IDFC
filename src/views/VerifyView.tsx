import React, { useState } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  Loader2,
  ArrowRight,
  ArrowLeft,
  AlertCircle,
  Building,
  MapPin,
  Calendar,
} from 'lucide-react';
import { CustomerProfile, ProfessionType, AppRoute } from '../types';
import { COUNCIL_BY_PROFESSION } from '../data/sampleCustomers';

interface VerifyViewProps {
  customer: CustomerProfile;
  onUpdateCustomer: (updated: Partial<CustomerProfile>) => void;
  onContinue: () => void;
  onBack: () => void;
}

const PROFESSIONS: ProfessionType[] = [
  'Doctor',
  'Dentist',
  'Chartered Accountant',
  'Company Secretary',
  'Architect',
  'Consulting Engineer',
  'Other eligible profession',
];

export const VerifyView: React.FC<VerifyViewProps> = ({
  customer,
  onUpdateCustomer,
  onContinue,
  onBack,
}) => {
  const [name, setName] = useState(customer.name);
  const [profession, setProfession] = useState<ProfessionType>(customer.profession);
  const [council, setCouncil] = useState(customer.council);
  const [regNumber, setRegNumber] = useState(customer.regNumber);
  const [experienceYears, setExperienceYears] = useState<number>(customer.experienceYears);
  const [practiceType, setPracticeType] = useState(customer.practiceType);
  const [city, setCity] = useState(customer.city);

  const [isLoading, setIsLoading] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  const currentCouncilInfo = COUNCIL_BY_PROFESSION[profession] || {
    label: 'Professional Regulatory Council',
    placeholder: 'Regulatory Board',
    regLabel: 'Registration / License Number',
  };

  const handleProfessionChange = (newProf: ProfessionType) => {
    setProfession(newProf);
    const info = COUNCIL_BY_PROFESSION[newProf];
    if (info) {
      setCouncil(info.label);
    }
    setIsVerified(false);
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    if (!name.trim()) {
      setValidationError('Please enter your full name as registered.');
      return;
    }
    if (!regNumber.trim()) {
      setValidationError('Please enter your professional registration or membership number.');
      return;
    }
    if (!city.trim()) {
      setValidationError('Please enter your practice city.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsVerified(true);
      onUpdateCustomer({
        name,
        profession,
        council,
        regNumber,
        experienceYears,
        practiceType,
        city,
      });
    }, 450);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <span className="text-xs font-bold uppercase tracking-wider text-[#A3172B]">
          Step 1 · Professional Details
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172B30] tracking-tight">
          Tell us about your profession.
        </h1>
        <p className="text-xs sm:text-sm text-[#68777C]">
          We&apos;ll use these details to guide your financing application.
        </p>
      </div>

      {!isVerified ? (
        /* Verification Form */
        <form onSubmit={handleVerify} className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-2xs space-y-5">
          {validationError && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
              <span>{validationError}</span>
            </div>
          )}

          <div className="space-y-4">
            {/* Full Name */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Full Name (as registered with council)
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setIsVerified(false);
                }}
                required
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-[#F7F8FA] border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#A3172B] focus:outline-none"
              />
            </div>

            {/* Profession Selection */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Profession
              </label>
              <select
                value={profession}
                onChange={(e) => handleProfessionChange(e.target.value as ProfessionType)}
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-[#F7F8FA] border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#A3172B] focus:outline-none cursor-pointer"
              >
                {PROFESSIONS.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            {/* Dynamic Council Field */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {currentCouncilInfo.label}
              </label>
              <input
                type="text"
                value={council}
                onChange={(e) => {
                  setCouncil(e.target.value);
                  setIsVerified(false);
                }}
                placeholder={currentCouncilInfo.placeholder}
                required
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-[#F7F8FA] border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#A3172B] focus:outline-none"
              />
            </div>

            {/* Dynamic Registration/Membership Number */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {currentCouncilInfo.regLabel}
              </label>
              <input
                type="text"
                value={regNumber}
                onChange={(e) => {
                  setRegNumber(e.target.value);
                  setIsVerified(false);
                }}
                placeholder="e.g. MCI-2016-89412"
                required
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm font-mono uppercase bg-[#F7F8FA] border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#A3172B] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Experience Years */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Years of Experience
                </label>
                <input
                  type="number"
                  min={1}
                  max={50}
                  value={experienceYears}
                  onChange={(e) => setExperienceYears(Number(e.target.value))}
                  required
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm font-mono bg-[#F7F8FA] border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#A3172B] focus:outline-none"
                />
              </div>

              {/* Practice Type */}
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Practice Type
                </label>
                <select
                  value={practiceType}
                  onChange={(e) => setPracticeType(e.target.value as any)}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-[#F7F8FA] border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#A3172B] focus:outline-none cursor-pointer"
                >
                  <option value="Independent Clinic / Firm">Independent Clinic / Firm</option>
                  <option value="Partnership Practice">Partnership Practice</option>
                  <option value="Consulting Practice">Consulting Practice</option>
                </select>
              </div>
            </div>

            {/* City */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Practice City
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g. Pune"
                required
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-[#F7F8FA] border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#A3172B] focus:outline-none"
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-[#A3172B] hover:bg-[#850E20] disabled:bg-slate-300 text-white text-xs sm:text-sm font-bold rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs active:scale-[0.99]"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                  <span>Checking details...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>Verify Details</span>
                </>
              )}
            </button>
          </div>

          <p className="text-[11px] text-slate-500 text-center">
            Details saved. Verification will be required prior to final loan sanction.
          </p>
        </form>
      ) : (
        /* Success Screen */
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-2xs text-center space-y-4">
          <div className="w-14 h-14 rounded-full bg-[#E6F5F1] text-[#00897B] flex items-center justify-center mx-auto shadow-2xs">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#172B30]">
              Your professional profile is ready.
            </h2>
            <p className="text-xs sm:text-sm text-[#68777C] mt-1">
              Let&apos;s understand your financing needs.
            </p>
          </div>

          <div className="max-w-md mx-auto p-4 bg-[#F7F8FA] rounded-xl border border-slate-200 text-xs text-left space-y-1.5">
            <div className="flex justify-between">
              <span className="text-slate-500">Name:</span>
              <span className="font-bold text-slate-800">{name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Profession:</span>
              <span className="font-semibold text-slate-800">{profession}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Registration:</span>
              <span className="font-mono text-slate-800">{regNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Experience:</span>
              <span className="font-medium text-slate-800">{experienceYears} Years</span>
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => setIsVerified(false)}
              className="w-full sm:w-auto px-4 py-2.5 text-xs font-semibold text-slate-600 hover:text-slate-900 border border-slate-300 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Edit Details
            </button>

            <button
              onClick={onContinue}
              className="w-full sm:w-auto px-6 py-2.5 bg-[#A3172B] hover:bg-[#850E20] text-white text-xs sm:text-sm font-bold rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
            >
              <span>Continue to Financial Needs</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Back button */}
      {!isVerified && (
        <button
          onClick={onBack}
          className="text-xs font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </button>
      )}
    </div>
  );
};
