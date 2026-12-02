import React, { useState } from 'react';
import {
  User,
  ShieldCheck,
  Mail,
  Phone,
  Building,
  MapPin,
  CheckCircle2,
  FileText,
  Bell,
  Save,
} from 'lucide-react';
import { CustomerProfile, LoanApplication, AppRoute } from '../types';
import { formatInr } from '../utils/loanCalculations';

interface ProfileViewProps {
  customer: CustomerProfile;
  application?: LoanApplication;
  onUpdateCustomer: (updated: Partial<CustomerProfile>) => void;
  onNavigate: (route: AppRoute) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  customer,
  application,
  onUpdateCustomer,
  onNavigate,
}) => {
  const [name, setName] = useState(customer.name);
  const [mobile, setMobile] = useState(customer.mobile);
  const [email, setEmail] = useState(customer.email);
  const [city, setCity] = useState(customer.city);
  const [practiceType, setPracticeType] = useState(customer.practiceType);

  const [emailAlerts, setEmailAlerts] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(true);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateCustomer({
      name,
      mobile,
      email,
      city,
      practiceType,
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <span className="text-xs font-bold uppercase tracking-wider text-[#A3172B]">
          Account Settings
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172B30] tracking-tight">
          Customer Profile & Preferences
        </h1>
        <p className="text-xs sm:text-sm text-[#68777C]">
          Manage your personal details, professional credentials, and communication choices.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Left Column: Profile Card */}
        <div className="md:col-span-5 space-y-4">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 text-center space-y-4 shadow-2xs">
            <div className="relative w-24 h-24 rounded-full mx-auto overflow-hidden border-2 border-slate-200 shadow-sm bg-slate-100">
              <img
                src={customer.avatarUrl}
                alt={customer.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <h2 className="text-lg font-bold text-[#172B30]">{customer.name}</h2>
              <p className="text-xs font-semibold text-[#00897B]">{customer.title}</p>
              <p className="text-xs text-[#68777C] mt-0.5">{customer.city}, India</p>
            </div>

            <div className="pt-2 border-t border-slate-100 space-y-2 text-xs text-left">
              <div className="flex justify-between">
                <span className="text-[#68777C]">Council:</span>
                <span className="font-semibold text-slate-800 text-right max-w-[60%] truncate">
                  {customer.council}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#68777C]">Registration:</span>
                <span className="font-mono font-bold text-slate-800">
                  {customer.regNumber}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#68777C]">Experience:</span>
                <span className="font-semibold text-slate-800">
                  {customer.experienceYears} Years
                </span>
              </div>
            </div>
          </div>

          {/* Active Application Card */}
          {application && (
            <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-2xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800">Saved Application</span>
                <span className="text-[10px] font-bold text-[#00897B] bg-[#E6F5F1] px-2 py-0.5 rounded">
                  Active
                </span>
              </div>
              <p className="text-xs font-mono font-bold text-[#A3172B]">{application.id}</p>
              <p className="text-xs text-[#68777C]">
                {formatInr(application.requestedAmount)} for {application.purpose}
              </p>
              <button
                onClick={() => onNavigate('track')}
                className="text-xs font-bold text-[#A3172B] hover:underline cursor-pointer block pt-1"
              >
                View in Application Tracker →
              </button>
            </div>
          )}
        </div>

        {/* Right Column: Editable Details & Communication Preferences */}
        <div className="md:col-span-7 space-y-5">
          <form onSubmit={handleSave} className="bg-white rounded-3xl border border-slate-200 p-6 shadow-2xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wide">
                Edit Contact & Practice Details
              </h3>
              {savedSuccess && (
                <span className="text-xs text-[#00897B] font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Saved
                </span>
              )}
            </div>

            <div className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-[#F7F8FA] border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#A3172B]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Mobile Number</label>
                  <input
                    type="tel"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    className="w-full px-3 py-2 text-xs font-mono bg-[#F7F8FA] border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#A3172B]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-[#F7F8FA] border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#A3172B]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Practice City</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-[#F7F8FA] border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#A3172B]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Practice Type</label>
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
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="px-5 py-2.5 bg-[#A3172B] hover:bg-[#850E20] text-white text-xs font-bold rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer shadow-2xs"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save Profile Changes</span>
              </button>
            </div>
          </form>

          {/* Communication Preferences */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-2xs space-y-3">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wide border-b border-slate-100 pb-2">
              Communication Preferences
            </h3>

            <div className="space-y-2.5">
              <label className="flex items-center justify-between text-xs text-slate-700 cursor-pointer p-2 bg-[#F7F8FA] rounded-xl border border-slate-200">
                <span>Application milestone updates via Email</span>
                <input
                  type="checkbox"
                  checked={emailAlerts}
                  onChange={(e) => setEmailAlerts(e.target.checked)}
                  className="w-4 h-4 text-[#A3172B] rounded border-slate-300 focus:ring-[#A3172B]"
                />
              </label>

              <label className="flex items-center justify-between text-xs text-slate-700 cursor-pointer p-2 bg-[#F7F8FA] rounded-xl border border-slate-200">
                <span>SMS / WhatsApp repayment alerts</span>
                <input
                  type="checkbox"
                  checked={smsAlerts}
                  onChange={(e) => setSmsAlerts(e.target.checked)}
                  className="w-4 h-4 text-[#A3172B] rounded border-slate-300 focus:ring-[#A3172B]"
                />
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
