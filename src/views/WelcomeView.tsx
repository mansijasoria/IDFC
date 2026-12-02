import React, { useState } from 'react';
import {
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Stethoscope,
  Building2,
  Briefcase,
  Smartphone,
  Lock,
  CheckCircle2,
} from 'lucide-react';
import { CustomerProfile } from '../types';
import { SAMPLE_CUSTOMERS } from '../data/sampleCustomers';
import { SimulatedBanner } from '../components/common/SimulatedBanner';

interface WelcomeViewProps {
  onSignIn: (customer: CustomerProfile) => void;
  onExploreFinancing: () => void;
}

export const WelcomeView: React.FC<WelcomeViewProps> = ({
  onSignIn,
  onExploreFinancing,
}) => {
  const [mobileNumber, setMobileNumber] = useState('98765 43210');
  const [otpCode, setOtpCode] = useState('7492');
  const [showOtpInput, setShowOtpInput] = useState(false);
  const [selectedSample, setSelectedSample] = useState<CustomerProfile>(SAMPLE_CUSTOMERS[0]);

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (mobileNumber.trim().length >= 10) {
      setShowOtpInput(true);
    }
  };

  const handleVerifyAndLogin = (e: React.FormEvent) => {
    e.preventDefault();
    onSignIn(selectedSample);
  };

  const handleQuickSampleSelect = (customer: CustomerProfile) => {
    setSelectedSample(customer);
    setMobileNumber(customer.mobile);
    onSignIn(customer);
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA] flex flex-col font-sans">
      <SimulatedBanner />

      {/* Main Top Header */}
      <header className="w-full bg-white border-b border-slate-200 py-4 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#A3172B] text-white flex items-center justify-center font-extrabold text-sm shadow-2xs">
              U
            </div>
            <div>
              <span className="text-base sm:text-lg font-extrabold tracking-tight text-[#172B30] block leading-tight">
                IDFC FIRST <span className="text-[#A3172B]">UDAAN</span>
              </span>
              <span className="text-[10px] text-[#68777C] font-medium block -mt-0.5">
                Har practice ko udaan
              </span>
            </div>
          </div>

          <div className="text-xs text-[#68777C] font-semibold hidden sm:block">
            Professional Lending Platform
          </div>
        </div>
      </header>

      {/* Hero & Sign-in Split Area */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 w-full items-center">
          {/* Left Column: Brand Proposition & Value */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 border border-red-200/80 text-xs font-bold text-[#A3172B]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Financing Tailored for Doctors, Dentists & CAs</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#172B30] tracking-tight leading-[1.15]">
              Your ambitions deserve the right financial support.
            </h1>

            <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
              Financing for professionals who are building something of their own. From professional verification to a clear loan decision journey, with less paperwork.
            </p>

            {/* Three Required Benefits */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
              <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-2xs space-y-1">
                <div className="w-8 h-8 rounded-lg bg-[#E6F5F1] text-[#00897B] flex items-center justify-center mb-2">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <h2 className="text-xs font-bold text-[#172B30]">Simple applications</h2>
                <p className="text-[11px] text-[#68777C] leading-snug">
                  Apply through a guided digital journey with automated professional verification.
                </p>
              </div>

              <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-2xs space-y-1">
                <div className="w-8 h-8 rounded-lg bg-[#E6F5F1] text-[#00897B] flex items-center justify-center mb-2">
                  <Briefcase className="w-4 h-4" />
                </div>
                <h2 className="text-xs font-bold text-[#172B30]">Flexible financing</h2>
                <p className="text-[11px] text-[#68777C] leading-snug">
                  Explore options suited to equipment purchases, clinic upgrades, or working capital.
                </p>
              </div>

              <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-2xs space-y-1">
                <div className="w-8 h-8 rounded-lg bg-red-50 text-[#A3172B] flex items-center justify-center mb-2">
                  <Sparkles className="w-4 h-4" />
                </div>
                <h2 className="text-xs font-bold text-[#172B30]">Clear terms</h2>
                <p className="text-[11px] text-[#68777C] leading-snug">
                  Understand your exact repayment, EMI, and transparent APR before proceeding.
                </p>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => onSignIn(selectedSample)}
                className="px-6 py-3 bg-[#A3172B] hover:bg-[#850E20] text-white text-sm font-bold rounded-xl shadow-xs transition-all flex items-center gap-2 cursor-pointer active:scale-[0.99]"
              >
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onExploreFinancing}
                className="px-5 py-3 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold rounded-xl border border-slate-300 transition-colors flex items-center gap-2 cursor-pointer shadow-2xs"
              >
                <span>Explore Financing</span>
              </button>
            </div>
          </div>

          {/* Right Column: Customer Sign-In Card */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
              <div className="space-y-1 border-b border-slate-100 pb-4">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#A3172B] block">
                  Customer Access
                </span>
                <h2 className="text-xl font-bold text-[#172B30]">
                  Sign in to your practice account
                </h2>
                <p className="text-xs text-[#68777C]">
                  Access your existing applications or explore new professional financing.
                </p>
              </div>

              {/* Mobile OTP Form */}
              {!showOtpInput ? (
                <form onSubmit={handleSendOtp} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Registered Mobile Number
                    </label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">
                        +91
                      </span>
                      <input
                        type="tel"
                        value={mobileNumber}
                        onChange={(e) => setMobileNumber(e.target.value)}
                        placeholder="98765 43210"
                        required
                        className="w-full pl-12 pr-3.5 py-2.5 text-xs sm:text-sm font-mono bg-[#F7F8FA] border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#A3172B] focus:outline-none transition-all"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-[#A3172B] hover:bg-[#850E20] text-white text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer shadow-2xs active:scale-[0.99]"
                  >
                    Send One-Time Password
                  </button>
                </form>
              ) : (
                <form onSubmit={handleVerifyAndLogin} className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-xs font-bold text-slate-700">
                        Enter 4-Digit OTP
                      </label>
                      <button
                        type="button"
                        onClick={() => setShowOtpInput(false)}
                        className="text-[10px] text-[#A3172B] hover:underline cursor-pointer"
                      >
                        Change Number
                      </button>
                    </div>
                    <input
                      type="text"
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value)}
                      maxLength={6}
                      className="w-full py-2.5 px-3 text-center text-base font-mono font-bold tracking-widest bg-[#F7F8FA] border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#A3172B] focus:outline-none"
                    />
                    <span className="text-[10px] text-slate-500 mt-1 block text-center">
                      Pre-filled with simulated code for demonstration
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-[#A3172B] hover:bg-[#850E20] text-white text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer shadow-2xs active:scale-[0.99]"
                  >
                    Verify & Access Dashboard
                  </button>
                </form>
              )}

              {/* Sample Account Quick Selector (Required for customer exploration) */}
              <div className="pt-3 border-t border-slate-100 space-y-2.5">
                <span className="text-xs font-bold text-slate-700 block">
                  Or explore with a sample account:
                </span>

                <div className="space-y-2">
                  {SAMPLE_CUSTOMERS.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => handleQuickSampleSelect(c)}
                      className={`w-full p-2.5 rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                        c.id === selectedSample.id
                          ? 'bg-red-50/70 border-red-200 ring-1 ring-[#A3172B]'
                          : 'bg-[#F7F8FA] border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <img
                          src={c.avatarUrl}
                          alt={c.name}
                          className="w-8 h-8 rounded-full object-cover shrink-0 border border-slate-200"
                        />
                        <div className="truncate">
                          <div className="text-xs font-bold text-slate-900 truncate">
                            {c.name}
                          </div>
                          <div className="text-[11px] text-[#68777C] truncate">
                            {c.profession} · {c.city}
                          </div>
                        </div>
                      </div>

                      <span className="text-[10px] font-bold text-[#A3172B] bg-white px-2 py-0.5 rounded border border-slate-200 shrink-0">
                        Sign In
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
